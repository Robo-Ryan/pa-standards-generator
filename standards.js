// Official Pennsylvania Core Standards - 10th Grade ELA (Grades 9-10)
// Source: PA Core Standards ELA 6-12, Pennsylvania Department of Education, March 1, 2014
// https://www.pa.gov/content/dam/copapwp-pagov/en/education/documents/instruction/curriculum/ela/pa%20core%20standards%20ela%206-12.pdf

const standards = [
  // 1.2 Reading Informational Text
  {
    code: "CC.1.2.9-10.A",
    strand: "Reading Informational Text",
    description: "Determine a central idea of a text and analyze its development over the course of the text, including how it emerges and is shaped and refined by specific details; provide an objective summary of the text."
  },
  {
    code: "CC.1.2.9-10.B",
    strand: "Reading Informational Text",
    description: "Cite strong and thorough textual evidence to support analysis of what the text says explicitly, as well as inferences and conclusions based on an author's explicit assumptions and beliefs about a subject."
  },
  {
    code: "CC.1.2.9-10.C",
    strand: "Reading Informational Text",
    description: "Apply appropriate strategies to analyze, interpret, and evaluate how an author unfolds an analysis or series of ideas or events, including the order in which the points are made, how they are introduced and developed, and the connections that are drawn between them."
  },
  {
    code: "CC.1.2.9-10.D",
    strand: "Reading Informational Text",
    description: "Determine an author's particular point of view and analyze how rhetoric advances the point of view."
  },
  {
    code: "CC.1.2.9-10.E",
    strand: "Reading Informational Text",
    description: "Analyze in detail how an author's ideas or claims are developed and refined by particular sentences, paragraphs, or larger portions of a text."
  },
  {
    code: "CC.1.2.9-10.F",
    strand: "Reading Informational Text",
    description: "Analyze how words and phrases shape meaning and tone in texts."
  },
  {
    code: "CC.1.2.9-10.G",
    strand: "Reading Informational Text",
    description: "Analyze various accounts of a subject told in different mediums (e.g., a person's life story in both print and multimedia), determining which details are emphasized in each account."
  },
  {
    code: "CC.1.2.9-10.H",
    strand: "Reading Informational Text",
    description: "Delineate and evaluate the argument and specific claims in a text, assessing the validity of reasoning and relevance of evidence."
  },
  {
    code: "CC.1.2.9-10.I",
    strand: "Reading Informational Text",
    description: "Analyze seminal U.S. documents of historical and literary significance, including how they address related themes and concepts."
  },
  {
    code: "CC.1.2.9-10.J",
    strand: "Reading Informational Text",
    description: "Acquire and use accurately general academic and domain-specific words and phrases, sufficient for reading, writing, speaking, and listening at the college- and career-readiness level; demonstrate independence in gathering vocabulary knowledge when considering a word or phrase important to comprehension or expression."
  },
  {
    code: "CC.1.2.9-10.K",
    strand: "Reading Informational Text",
    description: "Determine or clarify the meaning of unknown and multiple-meaning words and phrases based on grade-level reading and content, choosing flexibly from a range of strategies and tools."
  },
  {
    code: "CC.1.2.9-10.L",
    strand: "Reading Informational Text",
    description: "Read and comprehend literary nonfiction and informational text on grade level, reading independently and proficiently."
  },

  // 1.3 Reading Literature
  {
    code: "CC.1.3.9-10.A",
    strand: "Reading Literature",
    description: "Determine a theme or central idea of a text and analyze in detail its development over the course of the text, including how it emerges and is shaped and refined by specific details; provide an objective summary of the text."
  },
  {
    code: "CC.1.3.9-10.B",
    strand: "Reading Literature",
    description: "Cite strong and thorough textual evidence to support analysis of what the text says explicitly, as well as inferences and conclusions based on an author's explicit assumptions and beliefs about a subject."
  },
  {
    code: "CC.1.3.9-10.C",
    strand: "Reading Literature",
    description: "Analyze how complex characters develop over the course of a text, interact with other characters, and advance the plot or develop the theme."
  },
  {
    code: "CC.1.3.9-10.D",
    strand: "Reading Literature",
    description: "Determine the point of view of the text and analyze the impact the point of view has on the meaning of the text."
  },
  {
    code: "CC.1.3.9-10.E",
    strand: "Reading Literature",
    description: "Analyze how an author's choices concerning how to structure a text, order events within it, and manipulate time create an effect."
  },
  {
    code: "CC.1.3.9-10.F",
    strand: "Reading Literature",
    description: "Analyze how words and phrases shape meaning and tone in texts."
  },
  {
    code: "CC.1.3.9-10.G",
    strand: "Reading Literature",
    description: "Analyze the representation of a subject or a key scene in two different artistic mediums, including what is emphasized or absent in each treatment."
  },
  {
    code: "CC.1.3.9-10.H",
    strand: "Reading Literature",
    description: "Analyze how an author draws on and transforms themes, topics, character types, and/or other text elements from source material in a specific work."
  },
  {
    code: "CC.1.3.9-10.I",
    strand: "Reading Literature",
    description: "Determine or clarify the meaning of unknown and multiple-meaning words and phrases based on grade-level reading and content, choosing flexibly from a range of strategies and tools."
  },
  {
    code: "CC.1.3.9-10.J",
    strand: "Reading Literature",
    description: "Acquire and use accurately grade-appropriate general academic and domain-specific words and phrases; gather vocabulary knowledge when considering a word or phrase important to comprehension or expression."
  },
  {
    code: "CC.1.3.9-10.K",
    strand: "Reading Literature",
    description: "Read and comprehend literary fiction on grade level, reading independently and proficiently."
  },

  // 1.4 Writing
  {
    code: "CC.1.4.9-10.A",
    strand: "Writing",
    description: "Write informative/explanatory texts to examine and convey complex ideas, concepts, and information clearly and accurately."
  },
  {
    code: "CC.1.4.9-10.B",
    strand: "Writing",
    description: "Write with a sharp, distinct focus identifying topic, task, and audience."
  },
  {
    code: "CC.1.4.9-10.C",
    strand: "Writing",
    description: "Develop and analyze the topic with relevant, well-chosen, and sufficient facts, extended definitions, concrete details, quotations, or other information and examples appropriate to the audience's knowledge of the topic; include graphics and multimedia when useful to aiding comprehension."
  },
  {
    code: "CC.1.4.9-10.D",
    strand: "Writing",
    description: "Organize ideas, concepts, and information to make important connections and distinctions; use appropriate and varied transitions to link the major sections of the text; include formatting when useful to aiding comprehension; provide a concluding statement or section."
  },
  {
    code: "CC.1.4.9-10.E",
    strand: "Writing",
    description: "Write with an awareness of the stylistic aspects of composition. Use precise language and domain-specific vocabulary to manage the complexity of the topic."
  },
  {
    code: "CC.1.4.9-10.F",
    strand: "Writing",
    description: "Demonstrate a grade-appropriate command of the conventions of standard English grammar, usage, capitalization, punctuation, and spelling."
  },
  {
    code: "CC.1.4.9-10.G",
    strand: "Writing",
    description: "Write arguments to support claims in an analysis of substantive topics."
  },
  {
    code: "CC.1.4.9-10.H",
    strand: "Writing",
    description: "Write with a sharp, distinct focus identifying topic, task, and audience. Introduce the precise claim."
  },
  {
    code: "CC.1.4.9-10.I",
    strand: "Writing",
    description: "Distinguish the claim(s) from alternate or opposing claims; develop claim(s) fairly, supplying evidence for each while pointing out the strengths and limitations of both in a manner that anticipates the audience's knowledge level and concerns."
  },
  {
    code: "CC.1.4.9-10.J",
    strand: "Writing",
    description: "Create organization that establishes clear relationships among claim(s), counterclaims, reasons, and evidence; use words, phrases, and clauses to link the major sections of the text, create cohesion, and clarify the relationships between claim(s) and reasons, between reasons and evidence, and between claim(s) and counterclaims; provide a concluding statement or section that follows from and supports the argument presented."
  },
  {
    code: "CC.1.4.9-10.K",
    strand: "Writing",
    description: "Write with an awareness of the stylistic aspects of composition. Use precise language and domain-specific vocabulary to manage the complexity of the topic."
  },
  {
    code: "CC.1.4.9-10.L",
    strand: "Writing",
    description: "Demonstrate a grade-appropriate command of the conventions of standard English grammar, usage, capitalization, punctuation, and spelling."
  },
  {
    code: "CC.1.4.9-10.M",
    strand: "Writing",
    description: "Write narratives to develop real or imagined experiences or events."
  },
  {
    code: "CC.1.4.9-10.N",
    strand: "Writing",
    description: "Engage and orient the reader by setting out a problem, situation, or observation, establishing one or multiple points of view, and introducing a narrator and/or characters."
  },
  {
    code: "CC.1.4.9-10.O",
    strand: "Writing",
    description: "Use narrative techniques such as dialogue, description, reflection, multiple plotlines, and pacing to develop experiences, events, and/or characters; use precise words and phrases, telling details, and sensory language to convey a vivid picture of the experiences, events, settings, and/or characters."
  },
  {
    code: "CC.1.4.9-10.P",
    strand: "Writing",
    description: "Create a smooth progression of experiences or events using a variety of techniques to sequence events so that they build on one another to create a coherent whole; provide a conclusion that follows from and reflects on what is experienced, observed, or resolved over the course of the narrative."
  },
  {
    code: "CC.1.4.9-10.Q",
    strand: "Writing",
    description: "Write with an awareness of the stylistic aspects of writing. Use parallel structure. Use various types of phrases and clauses to convey specific meanings and add variety and interest to writing."
  },
  {
    code: "CC.1.4.9-10.R",
    strand: "Writing",
    description: "Demonstrate a grade-appropriate command of the conventions of standard English grammar, usage, capitalization, punctuation, and spelling."
  },
  {
    code: "CC.1.4.9-10.S",
    strand: "Writing",
    description: "Draw evidence from literary or informational texts to support analysis, reflection, and research, applying grade-level reading standards for literature and literary nonfiction."
  },
  {
    code: "CC.1.4.9-10.T",
    strand: "Writing",
    description: "Develop and strengthen writing as needed by planning, revising, editing, rewriting, or trying a new approach, focusing on addressing what is most significant for a specific purpose and audience."
  },
  {
    code: "CC.1.4.9-10.U",
    strand: "Writing",
    description: "Use technology, including the Internet, to produce, publish, and update individual or shared writing products, taking advantage of technology's capacity to link to other information and to display information flexibly and dynamically."
  },
  {
    code: "CC.1.4.9-10.V",
    strand: "Writing",
    description: "Conduct short as well as more sustained research projects to answer a question (including a self-generated question) or solve a problem; narrow or broaden the inquiry when appropriate; synthesize multiple sources on the subject, demonstrating understanding of the subject under investigation."
  },
  {
    code: "CC.1.4.9-10.W",
    strand: "Writing",
    description: "Gather relevant information from multiple authoritative print and digital sources, using advanced searches effectively; assess the usefulness of each source in answering the research question; integrate information into the text selectively to maintain the flow of ideas, avoiding plagiarism and following a standard format for citation."
  },
  {
    code: "CC.1.4.9-10.X",
    strand: "Writing",
    description: "Write routinely over extended time frames (time for research, reflection, and revision) and shorter time frames (a single sitting or a day or two) for a range of discipline-specific tasks, purposes, and audiences."
  },

  // 1.5 Speaking and Listening
  {
    code: "CC.1.5.9-10.A",
    strand: "Speaking and Listening",
    description: "Initiate and participate effectively in a range of collaborative discussions on grade-level topics, texts, and issues, building on others' ideas and expressing their own clearly and persuasively."
  },
  {
    code: "CC.1.5.9-10.B",
    strand: "Speaking and Listening",
    description: "Evaluate a speaker's perspective, reasoning, and use of evidence and rhetoric, identifying any fallacious reasoning or exaggerated or distorted evidence."
  },
  {
    code: "CC.1.5.9-10.C",
    strand: "Speaking and Listening",
    description: "Integrate multiple sources of information presented in diverse media or formats (e.g., visually, quantitatively, orally) evaluating the credibility and accuracy of each source."
  },
  {
    code: "CC.1.5.9-10.D",
    strand: "Speaking and Listening",
    description: "Present information, findings, and supporting evidence clearly, concisely, and logically such that listeners can follow the line of reasoning; ensure that the presentation is appropriate to purpose, audience, and task."
  },
  {
    code: "CC.1.5.9-10.E",
    strand: "Speaking and Listening",
    description: "Adapt speech to a variety of contexts and tasks."
  },
  {
    code: "CC.1.5.9-10.F",
    strand: "Speaking and Listening",
    description: "Make strategic use of digital media in presentations to add interest and enhance understanding of findings, reasoning, and evidence."
  },
  {
    code: "CC.1.5.9-10.G",
    strand: "Speaking and Listening",
    description: "Demonstrate command of the conventions of standard English when speaking based on Grades 9-10 level and content."
  }
];

module.exports = standards;
