# Personal Website To-Do

## Content Questions Agent (start first; can run in parallel with Logo Assets Agent)
- [x] Ask me for the name, intro, photo, job details, hobbies, marriage duration and paragraph, goals, and social links for the site.
- [x] Put my answers in a short content brief in `docs/site-content.md` for the Website Agent.

## Logo Assets Agent (can run in parallel with Content Questions Agent)
- [x] Find or make SVG logos for MySQL, .NET, Blazor, ASP.NET, C#, HTML, CSS, and JavaScript.
- [x] Save the SVG files in `public/icons/` and list each source and reuse license in `docs/logo-sources.md`.

## Website Agent (start after the content brief and logos are ready)
- [x] Build a landing hero using my name, intro, photo, and section links.
- [x] Add an About Me section with my hobbies, football and wrestling, and current job.
- [x] Add a paragraph about being happily married for the duration I provide.
- [x] Add my goals from the content brief and the technology logos from `public/icons/`.
- [x] Add a footer with copyright and my LinkedIn, Facebook, Instagram, and GitHub links.
- [x] Make the site work well on phones and desktop.
- [x] Set the page title, description, and favicon.

## CI/CD Agent (set up in parallel)
- [x] Set up GitHub Actions to build the site on pushes.
- [x] Set up GitHub Pages to publish the default branch after a successful build.
- [x] Check the Pages URL and fix any repository path setting if needed.
- [x] Deploy and verify the live site.
