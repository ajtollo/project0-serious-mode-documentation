import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import type { DefaultTheme } from 'vitepress'

const root = fileURLToPath(new URL('..', import.meta.url))

/** "ship-leveling-upgrading.md" -> "Ship leveling upgrading" */
export function label(name: string) {
  const text = name.replace(/\.md$/, '').replace(/[-_]+/g, ' ')
  return text === text.toUpperCase() ? text : text.charAt(0).toUpperCase() + text.slice(1)
}

function pages(dir: string): DefaultTheme.SidebarItem[] {
  const entries = readdirSync(join(root, dir), { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
  const files = entries
    .filter((e) => e.isFile() && e.name.endsWith('.md'))
    .map((e) => ({ text: label(e.name), link: `/${dir}/${e.name.replace(/\.md$/, '')}` }))
  const folders = entries
    .filter((e) => e.isDirectory())
    .map((e) => ({ text: label(e.name), collapsed: false, items: pages(`${dir}/${e.name}`) }))
    .filter((group) => group.items.length > 0)
  return [...files, ...folders]
}

/** Built from the folders, so a new page shows up without editing a menu. */
export function buildSidebar(): DefaultTheme.SidebarItem[] {
  const start = [{ text: 'Home', link: '/' }]
  if (existsSync(join(root, 'CONTEXT.md'))) start.push({ text: 'Glossary', link: '/CONTEXT' })

  const sections = [
    { text: 'Design docs', dir: 'docs' },
    { text: 'Work in progress', dir: 'issues' }
  ]
    .filter(({ dir }) => existsSync(join(root, dir)))
    .map(({ text, dir }) => ({ text, items: pages(dir) }))
    .filter((section) => section.items.length > 0)

  return [{ items: start }, ...sections]
}
