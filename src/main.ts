import './style.css'

const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/kent-bowman-a79a33280/'],
  ['Facebook', 'https://www.facebook.com/kent.bowman.856714'],
  ['Instagram', 'https://www.instagram.com/thebowmaster68'],
  ['GitHub', 'https://github.com/treybowman68'],
] as const

const technologies = [
  ['C#', 'csharp.svg'], ['.NET', 'dotnet.svg'], ['ASP.NET', 'aspnet.svg'],
  ['Blazor', 'blazor.svg'], ['MySQL', 'mysql.svg'], ['HTML', 'html.svg'],
  ['CSS', 'css.svg'], ['JavaScript', 'javascript.svg'],
] as const

const appBase = import.meta.env.BASE_URL
const icon = (file: string) => `${appBase}icons/${file}`

const weddingDate = { year: 2026, month: 4, day: 11 } as const

function formatMarriageDuration(now = new Date()): string {
  let months =
    (now.getFullYear() - weddingDate.year) * 12 +
    (now.getMonth() + 1 - weddingDate.month)
  if (now.getDate() < weddingDate.day) months -= 1
  months = Math.max(0, months)

  const years = Math.floor(months / 12)
  const remainingMonths = months % 12
  const monthLabel = (count: number) =>
    `${count} ${count === 1 ? 'month' : 'months'}`

  return years > 0
    ? `${years} ${years === 1 ? 'year' : 'years'} and ${monthLabel(remainingMonths)}`
    : monthLabel(months)
}

const marriageDuration = formatMarriageDuration()
const currentYear = new Date().getFullYear()

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="topbar wrap">
    <a class="wordmark" href="#home" aria-label="Trey Bowman home"><span class="mark">TB</span><span>Trey Bowman</span></a>
    <nav aria-label="Main navigation"><a href="#about">About</a><a href="#journey">My journey</a><a href="#skills">Skills</a><a class="nav-contact" href="#contact">Let’s connect <span aria-hidden="true">↗</span></a></nav>
  </header>
  <main id="home">
    <section class="hero wrap">
      <div class="hero-copy"><p class="eyebrow"><span class="status-dot"></span> STUDENT · BUILDER · BRONCOS FAN</p>
        <h1>Hey, I’m Trey.<br><span class="muted">I’m building</span><br>what’s next.</h1>
        <p class="intro">Computer Software Engineering student at BYU-Idaho, hardworking husband, and Broncos fan. I’m learning, making things, and working toward a future in software.</p>
        <div class="hero-actions"><a class="button primary" href="#about">Get to know me <span aria-hidden="true">↓</span></a><a class="text-link" href="https://github.com/treybowman68" target="_blank" rel="noreferrer">View my GitHub <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="portrait-card"><div class="portrait-glow"></div><img class="portrait-photo" src="${appBase}images/trey.jpg" alt="Trey Bowman" fetchpriority="high"><div class="portrait-caption"><span class="caption-icon">✳</span><span><strong>Idaho Falls, Idaho</strong><small>Rooted in Idaho. Looking ahead.</small></span><span class="caption-arrow">↗</span></div><span class="orbit orbit-one"></span><span class="orbit orbit-two"></span></div>
      <a class="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i></i></a>
    </section>
    <section class="about section" id="about"><div class="wrap"><div class="section-head"><p class="eyebrow">01 / A LITTLE ABOUT ME</p><h2>Curious by nature.<br><span class="muted">Driven by what’s possible.</span></h2></div><div class="about-grid"><p class="about-lede">I’m a Computer Software Engineering student at BYU-Idaho, balancing classes with work at Lowe’s in Idaho Falls. I like figuring out how things work and turning what I learn into something useful.</p><div class="interests"><p class="eyebrow">OFF THE CLOCK</p><div class="interest-list"><span>🏈 <b>Football</b></span><span>🤼 <b>Wrestling</b></span><span>🤖 <b>Transformers</b></span></div><p class="note">Always cheering for the Denver Broncos.</p></div></div><div class="married-card"><span class="heart">♥</span><div><p class="eyebrow">MY FAVORITE TEAMMATE</p><p class="married-copy">I’m happily married and grateful to share life with my spouse. We've been married for <strong>${marriageDuration}</strong>.</p></div></div></div></section>
    <section class="journey section" id="journey"><div class="wrap journey-inner"><div><p class="eyebrow">02 / WHERE I’M HEADED</p><h2>Learning today.<br><span class="muted">Building for tomorrow.</span></h2></div><div class="goal-card"><span class="goal-index">THE GOAL</span><div class="goal-icon">C#</div><div><h3>Software engineer</h3><p>My goal is to become a C# software engineer. I’m building a strong foundation in programming and the tools that bring ideas to life.</p></div><span class="goal-spark">✳</span></div></div></section>
    <section class="skills section" id="skills"><div class="wrap"><div class="skills-heading"><div><p class="eyebrow">03 / TOOLS I’M EXPLORING</p><h2>My learning toolkit</h2></div><p>Growing one project, one problem, and one new idea at a time.</p></div><div class="tech-grid">${technologies.map(([name, file]) => `<div class="tech-item"><img src="${icon(file)}" alt="" loading="lazy"><span>${name}</span></div>`).join('')}</div></div></section>
  </main>
  <footer id="contact"><div class="wrap footer-inner"><div><p class="eyebrow">HAVE A PROJECT OR JUST WANT TO SAY HI?</p><h2>Let’s connect<span class="accent">.</span></h2><p class="email-link">Find me around the web</p></div><div class="footer-right"><nav aria-label="Social links">${socials.map(([name, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${name}<span aria-hidden="true">↗</span></a>`).join('')}</nav><p class="copyright">© ${currentYear} Trey Bowman <span>Made with care in Idaho ✳</span></p></div></div></footer>
`
