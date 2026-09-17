---
name: portfolio-writeup
description: Turn a technical report, paper, notebook, repo, or rough notes into a portfolio-ready project write-up with Overview / Objective / Data & Approach / Results sections, written to sell the author's skills to recruiters and hiring managers. Use this whenever the user wants to showcase a project on a personal website, portfolio, GitHub README, LinkedIn, or job application, including phrasings like "write a project overview", "turn my report into a case study", "make this look good for recruiters", "summarise my project for my portfolio", or when they paste a report and ask for a summary that helps them get hired. Also use it to rewrite or improve an existing project page that reads too academic, too vague, too modest, or too obviously AI-written.
---

# Portfolio Write-up

Turn technical work into a project page that makes a hiring manager stop scrolling.

The reader is a recruiter, hiring manager, or future collaborator. They spend 20 to 40 seconds on the page. They are not the author's thesis supervisor. They want to know: what problem, what did this person actually do, and did it work.

## Core rule: never invent

Everything must come from the source material. Never invent numbers, dataset sizes, model names, or results. If a section needs a fact that isn't in the source, write a visible placeholder like `[NEED: how many images in the dataset?]` and list every placeholder at the end of the output so the user can fill them in.

A recruiter may ask about any sentence on the page in an interview. If the page says something the user can't defend, the page has hurt them. Accuracy is what makes the page persuasive.

## Step 1: Read the source and find the story

Read whatever the user gives you: report, paper, README, notebook, notes, or a previous chat. Before writing, pull out:

- **The problem**: what was hard or slow or impossible before this work
- **Why it matters**: who cares, what it unlocks (science, money, time, safety)
- **The contribution**: what the user built or decided, not what the field already knew
- **The stack**: languages, frameworks, models, tools, infrastructure
- **The numbers**: metrics, dataset size, speedups, comparisons, baselines
- **The hard part**: the constraint or obstacle that makes this non-trivial (this is the most under-used material in most reports and the most convincing thing on the page)

## Step 2: Ask before writing, but only if it matters

Ask at most 2 or 3 short questions, and only when the answer changes the writing. Good reasons to ask:

- The target role is unclear and the source could be framed multiple ways (ML engineer vs. research scientist vs. data scientist read the same project very differently)
- The user's own contribution is unclear (solo project vs. team, always credit the team, always be specific about the user's part)
- Key results are missing from the source

Don't ask about tone, length, or formatting. Use the defaults below.

## Step 3: Write it

Do not use a fixed set of section names. Write one continuous piece with a few headings that belong to this project and no other.

Whatever the headings end up being, the writing has to answer four questions, in this order:

1. **What did I do?**
2. **Why did I do it?**
3. **How did I do it?**
4. **What tools and skills did I use?**
5. **What results did I get?** Optional. Some projects have no result worth stating.

The reader should be able to answer the first four after one pass. They should never see any of these as headings. Answering them is the job; the headings are how you carry the reader through.

Question 5 is not always there, and forcing it is worse than leaving it out. A field campaign, a database model, an internship, a tool built for one person's workflow: these are judged on the work, not on a metric. Where there are real numbers, lead with them and compare them to a baseline. Where there are none, say what the thing does now, or what it would take to know if it worked, and stop. Never dress up "it ran" as a result.

### Shape of the page

```markdown
# [Project title: plain, descriptive, no puns]

[Opening: 2 short paragraphs, no heading. What it is, and why it needed doing.]

## [Heading that names the real work of this project]
## [Heading that names what came out of it]
```

Two to four headings is right. One heading is a wall of text. Five is a form to fill in.

**The opening** carries questions 1 and 2. First paragraph: the problem as a person outside the field would feel it. Second paragraph: what was built, in one or two sentences. This decides whether the rest gets read, so nothing vague and no throat-clearing.

**The headings** carry questions 3, 4 and 5. Name them after what actually happened in this project, not after report furniture. The test is whether a heading could be copied onto another project's page without changing. If it could, it is too generic.

- Weak, because they fit anything: Objective. Methodology. Approach. Results. Conclusion.
- Strong, because they only fit this project: From Map to Geometry. Training on 1,200 Plates. Why Sentinel-1 and Not Optical. What It Answers. Where It Broke.

**Tools (question 4)** are named inside the sentences that describe the work, in bold, the first time each appears: "redrew the venue in **QGIS**", "processed the stack with **GeoPandas**". Never a separate tools section and never a bare list. A tool is worth naming when the reader learns what it was used for.

**Results (question 5)** go under the last heading, when there are any. Numbers beat description, and a number against a baseline beats a number alone. If a result was partial or negative, say so and say what it taught. That reads as maturity, not weakness. If the project genuinely has no result, end on what it does or what it would carry into real use, and do not invent a metric to fill the space.

### Keep it tight

- The whole page stays under 400 words.
- Cut anything a reader would not ask about. Table names, column lists, folder structures, restore instructions, library versions: all of it belongs in the repo, not on the page.
- One level of detail only. If a sentence starts explaining the sentence before it, delete the second one.
- Bullets are for genuinely parallel items, three or four at most. Everything else is prose.

Optional at the end, only if the material supports it: what is next for ongoing work, and links to a paper, repo or demo.

## Writing rules

- Short sentences. Plain words. Aim for a level a non-native speaker reads easily.
- Active voice, past tense, first person or implied first person: "I fine-tuned…" or "Fine-tuned…". Not "It was found that…".
- Verbs that show ownership: built, designed, benchmarked, trained, shipped, cut, doubled. Not "was involved in", "worked on", "helped with".
- Every claim of quality needs a number or a comparison behind it.
- No academic hedging stacked up ("may potentially suggest that"). One honest hedge is fine; three is invisible.
- Honest, not modest. Both matter. Don't inflate a coursework project into a product; don't hide a real result behind "just a small experiment".
- No AI-flavoured filler: "delves into", "leverages", "cutting-edge", "showcases the power of", "in today's fast-paced world". Cut them.

### Do not write like an LLM

A page that reads as machine-written costs the author credibility before a word of it is judged on content. These are the tells, in the order readers notice them.

**Punctuation**

- **No em dashes (—) and no en dashes (–) in prose.** This is the single loudest tell. Rewrite with a full stop, a comma, a colon, or brackets. If a sentence only works with a dash, it is two sentences.
- Hyphens are fine in compound words (real-time, well-documented, one-click).
- In prose, ranges get a word: "3 to 5 sentences", "roughly 40 to 60 images". A date range in a CV line or a metadata field ("Sep 2024 - Present") is typography, not prose, so leave those alone.
- No "..." for effect. No ";" holding two loosely related clauses together.
- Straight quotes and apostrophes only. No curly quotes.

**Sentence shapes to avoid**

- "It's not just X, it's Y." Also "not only X but Y", and "X isn't about Y. It's about Z."
- Rule-of-three lists everywhere: "faster, cleaner, and more reliable". Use two items, or four, or just say the one that matters.
- Opening with a one-word fragment for drama: "The result? ..." "The problem: ..."
- Closing a section with a lofty summary line that adds no fact. Stop at the last real thing you had to say.
- Starting sentences with "Importantly", "Notably", "Crucially", "Ultimately", "Overall".

**Words to cut on sight**

realm, landscape, tapestry, journey, dive into, delve, unlock, unleash, harness, elevate, streamline, robust, seamless, comprehensive, meticulous, pivotal, testament, underscore, spearheaded, navigate the complexities, at the intersection of, plays a key role in, serves as, it's worth noting that, in the realm of.

**Formatting**

- No emoji.
- No bold scattered mid-sentence for emphasis. Bold has exactly one job: marking tool and technology names the first time each appears, so a skimming recruiter finds the stack without reading the paragraph. **PostGIS**, **Python**, **Sentinel-1**. Not **significantly faster**, not **the key insight**.
- Vary sentence length. Machine prose runs every sentence to the same medium length; real writing mixes a four-word sentence against a twenty-word one.

Read the draft once looking only for these. Fixing them is not cosmetic: plain, uneven, specific prose is what reads as a human who did the work.

## Before/after examples

**Opening line**
- Weak: "This project explores the application of deep learning techniques to marine imagery datasets."
- Strong: "Marine biologists spend weeks hand-tracing organisms in reef monitoring photos. I built a model that does the tracing in seconds from a single click."

**Method line**
- Weak: "Various models were tested and the best one was selected."
- Strong: "I benchmarked SAM against a fine-tuned baseline. SAM generalised better to unseen species, so I fine-tuned it on 1,200 annotated plates rather than training from scratch. The labelled set was too small for that."

**Result line**
- Weak: "The model achieved good performance on the test set."
- Strong: "mIoU of 0.82 on held-out plates, up from 0.61 for the baseline, enough to make one-click annotation faster than manual tracing for 9 of 11 taxa."

## Step 4: Self-check before delivering

Read the draft back and fix anything that fails:

1. Search the draft for em dashes and en dashes. There should be zero. Then re-read for the other tells in "Do not write like an LLM".
2. Can the reader answer what, why, how and with what after one pass? Results too, if this project has any.
3. Would a hiring manager understand the opening without domain knowledge?
4. Could any heading be pasted onto a different project unchanged? Then it is too generic.
5. Is every number traceable to the source? Any invented fact is a failure.
6. Is the user's own contribution unmistakable?
7. Are the tools named in bold, inside the sentences that describe the work?
8. Any sentence that could appear in any other project's page? Cut or make it specific.
9. Under 400 words?

Then list the placeholders that still need the user's input.

## Output

Deliver as a markdown file the user can paste straight into their site or README. If the user names their site's format (MDX, HTML, a specific frontmatter shape), match it. If they have earlier project pages, match their voice and rhythm.

Across a portfolio, what stays consistent is the voice, the length and the level of detail. The headings do not: each project earns its own. A site where every page reads "Objective, Approach, Results" looks like a form. A site where every page reads differently but sounds like the same person looks like a portfolio.
