import './style.css'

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

const marriageDuration = document.querySelector<HTMLElement>(
  '[data-marriage-duration]',
)
const currentYear = document.querySelector<HTMLElement>('[data-current-year]')

if (marriageDuration) marriageDuration.textContent = formatMarriageDuration()
if (currentYear) currentYear.textContent = String(new Date().getFullYear())

const navToggle = document.querySelector<HTMLButtonElement>('.nav-toggle')
const mainNavigation = document.querySelector<HTMLElement>('#main-navigation')

function closeNavigation() {
  navToggle?.setAttribute('aria-expanded', 'false')
  mainNavigation?.classList.remove('is-open')
}

navToggle?.addEventListener('click', () => {
  const isExpanded = navToggle.getAttribute('aria-expanded') === 'true'
  navToggle.setAttribute('aria-expanded', String(!isExpanded))
  mainNavigation?.classList.toggle('is-open', !isExpanded)
})

mainNavigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') {
    closeNavigation()
    navToggle.focus()
  }
})
