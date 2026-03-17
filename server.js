require("dotenv").config();
const express = require("express");
const Anthropic = require("@anthropic-ai/sdk");
const axios = require("axios");
const PDFDocument = require("pdfkit");
const standards = require("./standards");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.get("/api/standards", (req, res) => {
  res.json(standards);
});

app.post("/api/generate", async (req, res) => {
  const { standardCode } = req.body;
  if (!standardCode) return res.status(400).json({ error: "standardCode is required" });

  const standard = standards.find((s) => s.code === standardCode);
  if (!standard) return res.status(404).json({ error: "Standard not found" });

  try {
    const searchResults = await searchForTexts(standard);
    const passage = await selectAndExtractPassage(standard, searchResults);
    const pdfBuffer = await generatePDF(standard, passage);

    const safeTitle = passage.title.replace(/[^a-zA-Z0-9\s]/g, "").replace(/\s+/g, "_").slice(0, 50);
    const filename = `${safeTitle}_${standard.code.replace(/\./g, "_")}.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Generation failed" });
  }
});

async function searchForTexts(standard) {
  const apiKey = process.env.BRAVE_SEARCH_API_KEY;
  if (!apiKey) throw new Error("BRAVE_SEARCH_API_KEY is not set in .env");

  const query = buildSearchQuery(standard);

  const response = await axios.get("https://api.search.brave.com/res/v1/web/search", {
    headers: {
      Accept: "application/json",
      "Accept-Encoding": "gzip",
      "X-Subscription-Token": apiKey,
    },
    params: { q: query, count: 5, text_decorations: false },
  });

  const results = response.data.web?.results || [];
  return results.map((r) => ({
    title: r.title,
    url: r.url,
    description: r.description || "",
  }));
}

function buildSearchQuery(standard) {
  const code = standard.code;
  const strand = standard.strand;

  if (code.includes("CC.1.2")) {
    return `10th grade informational text reading passage nonfiction article "${strand}" site:readworks.org OR site:commonlit.org OR site:newsela.com OR site:loc.gov`;
  } else if (code.includes("CC.1.3")) {
    return `10th grade literary fiction short story reading passage public domain site:americanliterature.com OR site:commonlit.org OR site:shortstoryproject.com OR site:gutenberg.org`;
  } else {
    return `10th grade ELA reading passage "${standard.description.slice(0, 60)}" grade level`;
  }
}

async function selectAndExtractPassage(standard, searchResults) {
  const searchSummary = searchResults
    .map((r, i) => `${i + 1}. ${r.title}\n   URL: ${r.url}\n   Preview: ${r.description}`)
    .join("\n\n");

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2000,
    messages: [
      {
        role: "user",
        content: `You are helping a 10th grade English teacher in Pennsylvania create a reading handout.

The Pennsylvania Core Standard is:
Code: ${standard.code}
Strand: ${standard.strand}
Description: ${standard.description}

Here are some web search results for relevant texts:

${searchSummary}

Based on these results, write a complete reading passage that would be ideal for practicing this standard.
The passage should:
- Be appropriate for 10th grade reading level (Lexile 970-1120)
- Be 300-500 words long
- Clearly practice the skill described in the standard
- Be engaging and relevant to 10th graders
- If it's a literature standard, write a short literary excerpt or complete short prose piece
- If it's an informational standard, write a nonfiction passage on an interesting topic
- Include a title for the passage
- Include a brief source attribution (author name and approximate year, real or representative)

Return ONLY the passage in this exact JSON format:
{
  "title": "Title of the Passage",
  "author": "Author Name",
  "year": "Year or approximate period",
  "source_type": "Short Story" or "Essay" or "News Article" or "Historical Document" etc.,
  "text": "The full text of the passage here..."
}`,
      },
    ],
  });

  const content = message.content[0].text;
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Claude did not return valid JSON passage data");
  return JSON.parse(jsonMatch[0]);
}

async function generatePDF(standard, passage) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "LETTER",
      margins: { top: 72, bottom: 72, left: 72, right: 72 },
      info: { Title: passage.title, Author: passage.author },
    });

    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const W = 612 - 144;

    // Header Bar
    doc.rect(72, 72, W, 56).fill("#1a3a5c");
    doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(13)
      .text("Pennsylvania Core Standards", 82, 82, { width: W - 20 });
    doc.font("Helvetica").fontSize(10)
      .text(`10th Grade English Language Arts  ·  ${standard.strand}`, 82, 99, { width: W - 20 });

    // Standard Box
    const stdY = 145;
    doc.rect(72, stdY, W, 2).fill("#1a3a5c");
    doc.fillColor("#1a3a5c").font("Helvetica-Bold").fontSize(9)
      .text(`STANDARD ${standard.code}`, 72, stdY + 10, { width: W });
    const stdDescH = doc.heightOfString(standard.description, { width: W, fontSize: 10 });
    doc.fillColor("#333333").font("Helvetica-Oblique").fontSize(10)
      .text(standard.description, 72, stdY + 24, { width: W });
    const afterStd = stdY + 24 + stdDescH + 16;
    doc.rect(72, afterStd, W, 1).fill("#cccccc");

    // Passage Title & Byline
    const titleY = afterStd + 20;
    doc.fillColor("#1a3a5c").font("Helvetica-Bold").fontSize(16)
      .text(passage.title, 72, titleY, { width: W, align: "center" });
    const bylineY = titleY + doc.heightOfString(passage.title, { width: W, fontSize: 16 }) + 6;
    doc.fillColor("#666666").font("Helvetica-Oblique").fontSize(9)
      .text(`${passage.source_type}  ·  ${passage.author}, ${passage.year}`, 72, bylineY, { width: W, align: "center" });

    // Passage Text
    const textY = bylineY + 24;
    doc.fillColor("#111111").font("Helvetica").fontSize(11.5).lineGap(3)
      .text(passage.text, 72, textY, { width: W, align: "justify" });

    // Footer
    const footerY = 720;
    doc.rect(72, footerY, W, 1).fill("#cccccc");
    doc.fillColor("#999999").font("Helvetica").fontSize(8)
      .text(`Generated for classroom use  ·  PA Core Standard ${standard.code}  ·  10th Grade ELA`, 72, footerY + 8, { width: W, align: "center" });

    doc.end();
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`PA Standards Generator (v1) running at http://localhost:${PORT}`);
});
