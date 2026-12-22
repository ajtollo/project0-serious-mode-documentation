import { defineConfig } from 'vitepress'
import { buildSidebar } from './sidebar'

export default defineConfig({
  title: 'Project Daemon Docs',
  description: 'Design documentation for Project Daemon (Project 0 — Serious Mode)',
  lang: 'en',
  cleanUrls: true,
  lastUpdated: true,

  // The README is the home page. Everything else keeps its path in the repo.
  rewrites: { 'README.md': 'index.md' },

  // A broken link should not stop newer docs from being published.
  // `npm run check-links` still fails on them.
  ignoreDeadLinks: process.env.npm_lifecycle_event !== 'check-links',

  markdown: {
    // The docs are plain Markdown: show things like <name> and {{ value }}
    // as text instead of running them as Vue code.
    html: false,
    config(md) {
      for (const rule of ['text', 'code_inline'] as const) {
        const render = md.renderer.rules[rule]!
        md.renderer.rules[rule] = (...args) => render(...args).replace(/\{\{/g, '&#123;&#123;')
      }
    }
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Design gaps', link: '/docs/design-gaps' }
    ],
    sidebar: buildSidebar(),
    outline: [2, 3],
    search: { provider: 'local' },
    lastUpdated: {
      text: 'Last updated',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' }
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ajtollo/project0-serious-mode-documentation' }
    ]
  }
})
