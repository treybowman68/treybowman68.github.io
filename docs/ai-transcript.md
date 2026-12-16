# AI Transcript

Throughout this assignment I used many prompts in many AI tools. Here are prompts related to each of the Agent Mangement techniques.

## Orchestration

### Prompt

Manage the work for my personal website by coordinating separate Codex threads for content questions, SVG logo assets, website implementation, and CI/CD. Have agents work in parallel as described.

Give each thread a clear scope, output files, and handoff criteria. Track progress, resolve dependencies, avoid overlapping edits, and review the combined result before reporting what’s done and what still needs me.

Keep me in the orchestrator thread for questions. When a specialist needs information, bring its questions here in a concise batch, wait for my answers, then pass them back and update the shared brief.

Use the [website-tasks.md](./website-tasks.md) to as a guide for the site and work plan.

### Response

I’ll read the task brief and the repository guidance first, then split the work into non-overlapping specialist threads and keep questions and integration decisions here.

The brief defines four distinct workstreams. The content questions are the gating input for the site build; the logo assets and CI configuration can proceed independently. I’ll keep file ownership separate across the threads and ask you for content details here.

### Result

AI spun up workers to work on different parts of the website and kept them going till the initial design finished. I had to provide approval for some commands and provide content for the site as it worked.

## Redirect

The CI/CD agent configured pages.yml but it needed imrovements. It had two concurrent jobs, when one is simple enough for my needs and will be more stable. I gave the agent this prompt. 

### Prompt

Revise the CI workflow. 
- Update all "uses" fields to use the latest version of the released workflow. Look up versions to confirm you added the latest version.
- The deploy steps should handoff the artifact correctly between the two jobs
- Be sure "uses" action workflows exist. VS Code is giving diagnostics that they don't. These versions were likely deprecated.

### Response

Updated [pages.yml](C:/Users/kentt/.codex/worktrees/7c11/personal-website/.github/workflows/pages.yml). All uses references now point to released action versions: checkout v6, setup-node v7, configure-pages v6, upload-pages-artifact v4, and deploy-pages v4. Fixed issue with separate build, artifact upload, and deployment jobs; deployment runs only on the default branch.

## Delegate

## Evaluate

### Prompt

Review my website and evaluate its overall quality. Give me a brief report with 3-4 one-liner checkbox steps to improve design, code quality and website content. Identify areas that are confusing, incomplete, could be more concise.

Do not make any changes to the website yet; focus on evaluating it and providing clear recommendations first.

### Response

**Website Content**

- [ ] Add 2–3 project examples with short descriptions and links to code or demos.
- [ ] Clarify which technologies you’ve used in projects and which you’re still learning.
- [ ] Add a clear contact method, such as an email address or contact link.

**Design**

- [ ] Make the mobile navigation easier to discover; most links are currently hidden on small screens.
- [ ] Give project examples a prominent place on the page.
- [ ] Reduce repetition between the hero and career goal sections.
- [ ] Check that muted text remains easy to read against the dark backgrounds.

**Code quality**

- [ ] Move the mostly static page markup from the innerHTML template in `main.ts` into `index.html`; use TypeScript for genuinely dynamic content.
- [ ] Reformat `style.css` into readable, consistently organized blocks.
- [ ] Remove unused starter code, such as src/counter.ts, or connect it to the site.

## Assimulation

This technique wasn't in the PDF. I came up with this definition from my own research.

> Assimilate means taking the completed work, information, or skills from an AI agent and incorporating them into your own workflow or final project. Unlike orchestrating, delegating, evaluating, or redirecting, assimilation focuses on using what an agent has produced or learned to improve the overall result.
