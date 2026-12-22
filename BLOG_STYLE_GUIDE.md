# Blog writing style guide

For drafting technical articles and build notes for Joshua Brenneman's portfolio. Use this guide alongside the project code, actual test results, Joshua's notes, and the most relevant existing post. The goal is a first draft that sounds like an engineer explaining something he explored, not a product announcement or a generated README.

## 1. Voice

**Curious, practical and candid.** Joshua writes as a practitioner learning in public. He has experience, but he doesn't pretend that every topic is familiar or that his first design was right. The reader should come away understanding both how something works and how he thought through it.

| Pattern | Instruction for a draft |
|---|---|
| First-person experience | Use "I" for decisions, experiments and observations Joshua actually made; use "you" for instructions the reader can follow. "We" only when the work really was collaborative. |
| Conversational precision | Contractions and plain language are natural. Explain a technical term when it first matters, then use its real name. Don't talk down to an engineering audience. |
| Reasoning before technology | Start with the workload, goal or curiosity. Explain constraints, then why a particular design satisfies them. |
| Candid limits | Say what was surprisingly difficult, what didn't work and what the author hasn't tried. Give an honest, bounded takeaway rather than a universal recommendation. |
| Personal warmth | An opening anecdote, light self-deprecating observation or occasional emoji can make a post feel human. Humor should be specific to the experience, not inserted by quota. |
| Concrete evidence | Prefer a reproducible example, diagram, terminal command, measured result or small table over broad claims. |

The AI Practitioner post's "inner linguistics nerd" and the Data Engineer Associate post's "+1 for analog 👍🏻" are good examples: a small, authentic personal detail tied to the topic. The C++ harness post admits the author had to think about ownership again after years of Python. Borrow this candor, not the anecdotes themselves.

## 2. Patterns across the published posts

Four useful reference articles, listed chronologically:

| Article | Pattern to borrow |
|---|---|
| [Serverless ETL](src/pages/blog/posts/serverless-etl/serverless-etl.mdx) (Aug 2026) | Problem → constraints → storage/orchestration/compute → demo → measured vs estimated cost → tradeoffs. Layer diagrams and execution screenshots support each part. |
| [AWS Data Engineer Associate](src/pages/blog/posts/aws-data-engineer-associate/aws-data-engineer-associate.mdx) (Oct 2026) | Personal context → instructional study workflow → honest surprises → practical architecture → requirement-to-service table. |
| [AWS AI Practitioner](src/pages/blog/posts/aws-ai-practitioner/aws-ai-practitioner.mdx) (Nov 2026) | Personal anecdote → approachable scenario → categorized questions → study steps → what changed in the author's understanding → recommendations for distinct readers. |
| [C++ agent harness](src/pages/blog/posts/agents-sdk-cpp/agents-sdk-cpp.mdx) (Dec 2026) | Curiosity-driven intro → running example → concept-by-concept explanations, diagrams, commands, screenshots and measurements → what the implementation taught the author. |

The older ETL article is already visual and well structured. The evolution is toward a more personal introduction and more tightly integrated instructional elements: a diagram when a concept is first explained, a command when the reader needs it, observable output immediately afterward, and a tradeoff where a decision actually occurs. Aim for that integration rather than simply adding more pictures or headings.

For AI walkthroughs, start with the C++ harness as a reference; for cloud architecture and experiments, start with ETL.

## 3. Article structure

Adapt the structure to the purpose; don't force every article into the same template.

### Technical project or experiment

1. **Introduction:** one to three short paragraphs. What prompted the project? What did the author want to understand? State the actual example and scope early. Link to the repo near the beginning.
2. **The problem:** describe a realistic workload or question. Use bullets for requirements and constraints. Explain what would make a solution better.
3. **The design:** use an overview diagram, then explain the important components or stages in dependency order. For each, describe what goes in, what happens, what comes out, and why the choice makes sense.
4. **Follow along:** use a small reproducible scenario. Show the command or focused snippet, then the meaningful output. Screenshots and diagrams should answer a specific question. Keep the same example throughout where possible.
5. **Results and tradeoffs:** contrast expectations with what happened. Label measured results and estimates separately. Explain limitations, failures, overhead and alternatives relevant to the workload.
6. **Conclusion:** what did the experiment teach Joshua? What would he change next? End when the takeaway is clear. A brief invitation to try the code or share feedback is fine.

For a conceptual walkthrough, alternate concept → example → observation instead of waiting until the end for every test. For a reflection, replace the demo with the learning sequence, surprises, application and who might benefit.

### Opening and titles

Open on the reason for the article, not a textbook definition or a generic AI trend. An anecdote should be real, brief and clearly connected to the problem. If there is no verified personal story, begin with the concrete technical question instead.

Titles can be descriptive ("Building an agent harness in C++ with an embedded large language model") or reflective ("AWS AI Practitioner: A first milestone in the AI world"). Prefer the actual project, question or constraint to a vague hook. The description should tell a reader what they'll see or learn; a genuine question works when the post answers it.

Example opening (illustrative project motivation; not a claim about testing):

> I wanted to understand retrieval-augmented generation (RAG) by building the retrieval pipeline myself. Music production gives me a use case I can relate to: asking a model about a plugin and checking its answer against the official manual. I started with a local MCP server so I could focus on what happens between the question and the retrieved evidence.

Confirm this with Joshua before publication.

## 4. Instructional writing and visuals

- Headings should tell the reader what they will learn or do: a clear question, a concrete operation or a tradeoff. Avoid headings such as "Unlocking the Power of X."
- Use numbered lists for sequences and bullets for requirements, alternatives, observations, or sets of questions. Use a table only when the reader benefits from comparing rows.
- Keep paragraphs to one idea, typically two to four sentences. Use short transitions between a conceptual explanation and its demonstration.
- Use **bold** for emphasis on key constraints or actions, and ***emphasis*** for a concept being introduced when helpful. Use inline code for files, commands, parameters and identifiers. Expand unfamiliar acronyms on first use.
- Show the whole system once, then zoom in where the boundary or data flow is hard to understand. A flow, sequence, component diagram, comparison table or prompt equation should carry information that paragraphs alone would obscure.
- Put a short caption and meaningful alt text or an accessible label on each visual. Use the existing site's React diagram components and styling as a reference. Check that labels and arrows remain readable on a phone. Use adjacent prose to explain the takeaway.
- Show real screenshots or logs for actual executions. For an explanatory mockup or conceptual diagram, label it as such. Redact secrets, account IDs, proprietary information and unrelated details.
- Include only the code necessary to explain the decision or reproduce the example. Don't paste an entire CDK stack or module. Link to the source rather than duplicating it.

For RAG articles, use an architecture overview, ingestion/retrieval flows and a controlled experiment table. Show what changes between configurations, not imaginary performance.

## 5. Evidence and editorial boundaries

The repo's existing README distinguishes code from narrative. The article is not a copy of the project documentation. It is the explanation behind the code and a practical demonstration of it.

- Read the current project code, config, commit, and author's notes. Confirm what's implemented, tested, deployed or merely planned. Collect real commands, outputs, timings, screenshots and failed cases. Link primary sources for technical claims.
- Never invent a memory, opinion, work anecdote or observation. Ask Joshua or omit it.
- Keep proprietary manuals, excerpts, embeddings, private benchmark inputs and employer/client details out of public source, including PRs.
- Distinguish **measured**, **estimated**, **synthetic/mocked**, and **not yet tested** results. Give conditions, units, model/version, dataset and sample size when meaningful. Do not turn a passing unit test into evidence of retrieval quality or production performance.
- Show unexpected or negative results when they're relevant. Explain a possible reason as a hypothesis, not a proven conclusion. Avoid claiming one architecture is better without comparable evidence.
- If evidence is missing, put a specific request for it in separate review notes, for example, "Need the held-out Recall@5 comparison from the same corpus and index settings." Don't invent a value or publish a placeholder as a conclusion.
- Avoid generated-writing habits: generic scene setting, sales language, forced rhetorical questions, excessive emphasis, empty summaries, repetitive three-part contrasts, or inserting humor where the subject doesn't call for it. Preserve warmth without over-polishing every sentence.

## 6. Site format (MDX)

Posts live at `src/pages/blog/posts/<slug>/<slug>.mdx`. The Vite plugin discovers them automatically; don't update a manual post registry. Read a nearby post for the exact component imports and CSS class conventions.

- Frontmatter: unique `slug`, `title`, `description`, `keywords` separated by ` · `, `search`, and a quoted ISO `date` when the publication date is known. `featured`, `readingTime`, `outline`, `repoUrl`, `shareImage` are optional where appropriate.
- For long posts use the existing `table-of-contents` nav with React Router `Link` anchors matching stable heading IDs. Use semantic heading levels, JSX `className`, valid MDX syntax and language-tagged fenced code blocks. The site supplies the article's H1 and description.
- Export a thumbnail component if useful, following nearby posts. Place screenshots under `public/assets/media/<slug>/`; reference them as `/assets/media/<slug>/...`. Share art lives under `public/assets/media/blog-share/` (1200 × 627 px for LinkedIn). Confirm a file exists before referencing it. Use the existing site design; don't add visual dependencies for one article without a reason.
- The site's visibility values are `public`, `unlisted` and `private`. Prefer `private` for new review drafts; it excludes the MDX from the built app. This does not make source in a public Git repository confidential. An unlisted page is still deployed and accessible by URL.
- Run `npm ci` and `npm run build`. Since private drafts are excluded from the MDX module graph, specifically verify the draft renders in a local preview (temporarily set visibility to unlisted locally, then restore it before committing). Check desktop and mobile, code highlighting, rendered tables, navigation anchors, internal/external links, diagram accessibility and captions. Review frontmatter and share metadata before publication. Do not merge or publish the draft without approval.

## 7. Reusable agent brief

When asked to draft a post, give the agent this guide and the project/evidence bundle. A reusable prompt:

> Read BLOG_STYLE_GUIDE.md, the current project source and the most relevant published posts. Write a first-person technical article for an engineering audience. Start with the verified motivation and a concrete example. Show the reasoning, then guide the reader through the actual implementation and tests. Use diagrams, concise sections, bullet points and focused code/outputs wherever they genuinely help comprehension. Include the real tradeoffs and what Joshua learned, keeping any uncertain claim separate for review. Do not invent anecdotes, screenshots, measurements or production results. Follow the repo's MDX conventions. Prepare a reviewable draft and a separate short list of missing evidence/author decisions. Do not publish it.

### Review checklist

- [ ] Authentic motivation, plain conversational voice and a meaningful conclusion.
- [ ] Reader can follow the example and understand the reasoning behind choices.
- [ ] Visuals clarify the flow; code and evidence are reproducible.
- [ ] Actual observations, estimates and plans are distinct; no confidential material.
- [ ] MDX, sources, anchors and visuals verified; draft ready for Joshua's review.
