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
