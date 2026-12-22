import { h } from 'vue'
import { useData, type Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import RecentChanges from './RecentChanges.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    const { page } = useData()
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => (page.value.relativePath === 'index.md' ? h(RecentChanges) : null)
    })
  }
} satisfies Theme
