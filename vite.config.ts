import { defineConfig } from 'vite'

const repository = process.env.GITHUB_REPOSITORY
const [owner, repositoryName] = repository?.split('/') ?? []
const isUserSite = owner && repositoryName?.toLowerCase() === `${owner}.github.io`.toLowerCase()
const base = process.env.NODE_ENV === 'production' && repositoryName
  ? (isUserSite ? '/' : `/${repositoryName}/`)
  : '/'

export default defineConfig({ base, devtools: { apply: 'serve' } })
