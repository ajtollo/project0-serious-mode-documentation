import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { label } from '../sidebar'

const root = fileURLToPath(new URL('../..', import.meta.url))
const LIMIT = 10

export interface Change {
  hash: string
  date: string
  message: string
  pages: { text: string; link: string }[]
}

export interface Changes {
  branch: string
  items: Change[]
}

declare const data: Changes
export { data }

const git = (...args: string[]) =>
  execFileSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: root, encoding: 'utf8' }).trim()

export default {
  load(): Changes {
    // Only commits that changed a page, newest first.
    const log = git(
      'log', '--no-merges', `-${LIMIT}`, '--name-only',
      '--format=%x1e%h%x1f%cs%x1f%s%x1f', '--', '*.md'
    )
    const items = log.split('\x1e').filter(Boolean).map((entry) => {
      const [hash, date, message, files] = entry.split('\x1f')
      const pages = files.split('\n').map((f) => f.trim())
        .filter((f) => f && existsSync(join(root, f)))
        .map((f) => f === 'README.md'
          ? { text: 'Home', link: '/' }
          : { text: label(f.split('/').pop()!), link: `/${f.replace(/\.md$/, '')}` })
      return { hash, date, message, pages }
    })
    return {
      branch: process.env.VERCEL_GIT_COMMIT_REF || git('rev-parse', '--abbrev-ref', 'HEAD'),
      items
    }
  }
}
