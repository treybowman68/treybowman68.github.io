# Personal Website To-Do

## Content Questions Agent (start first; can run in parallel with Logo Assets Agent)
- [ ] Ask me for the name, intro, photo, job details, hobbies, marriage duration and paragraph, goals, and social links for the site.
- [ ] Put my answers in a short content brief in `docs/site-content.md` for the Website Agent.

## Logo Assets Agent (can run in parallel with Content Questions Agent)
- [ ] Find or make SVG logos for MySQL, .NET, Blazor, ASP.NET, C#, HTML, CSS, and JavaScript.
- [ ] Save the SVG files in `public/icons/` and list each source and reuse license in `docs/logo-sources.md`.

## Website Agent (start after the content brief and logos are ready)
- [ ] Build a landing hero using my name, intro, photo, and section links.
- [ ] Add an About Me section with my hobbies, football and wrestling, and current job.
- [ ] Add a paragraph about being happily married for the duration I provide.
- [ ] Add my goals from the content brief and the technology logos from `public/icons/`.
- [ ] Add a footer with copyright and my LinkedIn, Facebook, Instagram, and GitHub links.
- [ ] Make the site work well on phones and desktop.
- [ ] Set the page title, description, and favicon.
- [ ] Hand off the integrated site for CI/CD deployment.

## CI/CD Agent (set up in parallel)
- [ ] Set up GitHub Actions to build the site on pushes.
- [ ] Set up GitHub Pages to publish the default branch after a successful build.
- [ ] Check the Pages URL and fix any repository path setting if needed.
- [ ] Deploy and verify the live site.
