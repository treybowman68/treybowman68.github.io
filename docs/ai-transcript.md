# AI Transcript

**Task:** Create and deploy my personal website: [https://treybowman68.github.io](https://treybowman68.github.io/)

_Throughout this assignment I used many prompts in many AI tools. Here are prompts related to each of the Agent Mangement techniques._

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

AI spun up workers to work on different parts of the website and kept them going till the initial design finished. I had to provide approval for some commands and provide content for the site as it worked. It presented a prototype of the site after all agents finished and combined code together.

## Redirect

The CI/CD agent configured pages.yml but it needed imrovements. It had two concurrent jobs that didn't communicate with each other correctly. I gave the agent the below prompt.

### Prompt

Revise the CI workflow. 
- Update all "uses" fields to use the latest version of the released workflow. Look up versions to confirm you added the latest version.
- The deploy steps should handoff the artifact correctly between the two jobs
- Be sure "uses" action workflows exist. VS Code is giving diagnostics that they don't. These versions were likely deprecated.

### Response

Updated [pages.yml](C:/Users/kentt/.codex/worktrees/7c11/personal-website/.github/workflows/pages.yml). All uses references now point to released action versions: checkout v6, setup-node v7, configure-pages v6, upload-pages-artifact v4, and deploy-pages v4. Fixed issue with separate build, artifact upload, and deployment jobs; deployment runs only on the default branch.

## Delegate

### Prompt

Complete the list of tasks in [website-tasks-2.md](./website-tasks-2.md) one at a time. After completing each task, report back progress and ask if the task is fully complete. If a task requires information to more information for content to proceed, ask questions in advance as needed. I will give you the ok to move on to the next task after verifying it is complete.

### Response

_The AI gave a series of responses. Here are a few._

```text
Updated the goal card with all three goals shown in your GitHub profile: seek a 2027 internship, finish your degree, and improve your skills in SQL, C#, and web servers. I kept the existing long-term goal of becoming a C# software engineer.

Does this task look complete? I’ll wait for your feedback before moving on.
```

```text
The contrast check found the scroll cue’s muted text was at 4.44:1 against the hero background. I lightened it from #777d71 to #92978b, which raises contrast to 6.29:1. The other muted text colors I checked were above 5:1.

Does this task look complete? (answered yes)

Yes—thanks for confirming. I’ll move on to the first code-quality task: put the static page markup in index.html, leaving TypeScript for the changing marriage duration, copyright year, and navigation behavior.
```

Final response:

```text
`src/counter.ts` was unused starter code with no references elsewhere in the site, so I removed it. Does this task look complete? (answered yes)

Great. All tasks from website-tasks-2.md are complete.
```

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

### Prompt

`Accessibility Checker WCAG` Check my website https://treybowman68.github.io/ for WCAG 2.2 accessibility issues

_I used this ChatGPT Codex [skill plugin](https://chatgpt.com/plugins/plugin_asdk_app_6ac3c07576c48191a8e6013257a624cf?open_in_app) for the prompt_

### Response

The WCAG 2.2 A/AA scan found **2 serious issues** on the homepage:

- **WCAG 2.5.3, Label in Name:** The wordmark link’s accessible name is “Trey Bowman home,” which doesn’t include the visible text “Trey Bowman.” Update its accessible name to include the visible label.
- **WCAG 1.4.3, Contrast:** “SCROLL TO EXPLORE” has a 4.44:1 contrast ratio against its background; the minimum is 4.5:1. The checker suggests changing the text color from `#777D71` to `#787E71`.

The scan also flagged **six other color-contrast cases for manual review**. Keyboard access, meaningful alt text, form feedback, zoom/reflow, and screen-reader reading order also need human checks; automation can’t establish full WCAG conformance.

The scan checked one page and found no linked accessibility statement. [View the checker’s WCAG 2.2 criteria](https://www.w3.org/TR/WCAG22/).

### Result

I had AI fix the issues it found with the tool. Small improvements to the site like these make it more readable and professional.
