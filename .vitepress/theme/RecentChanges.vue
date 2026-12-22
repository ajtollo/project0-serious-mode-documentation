<script setup lang="ts">
import { withBase } from 'vitepress'
import { data } from './changes.data'

const repo = 'https://github.com/ajtollo/project0-serious-mode-documentation'
const shown = 6
</script>

<template>
  <section class="recent" aria-labelledby="recent-changes">
    <h2 id="recent-changes">Recent changes</h2>
    <p class="source">Published from <code>{{ data.branch }}</code></p>
    <ol>
      <li v-for="change in data.items" :key="change.hash">
        <time :datetime="change.date">{{ change.date }}</time>
        <div>
          <a class="message" :href="`${repo}/commit/${change.hash}`" target="_blank" rel="noreferrer">{{ change.message }}</a>
          <p v-if="change.pages.length" class="pages">
            <template v-for="(page, i) in change.pages.slice(0, shown)" :key="page.link">
              <template v-if="i">, </template><a :href="withBase(page.link)">{{ page.text }}</a>
            </template>
            <template v-if="change.pages.length > shown"> and {{ change.pages.length - shown }} more</template>
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.recent {
  margin-bottom: 40px;
  padding: 20px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
h2 { font-size: 20px; font-weight: 600; line-height: 1.4; }
.source { font-size: 13px; color: var(--vp-c-text-2); }
code { font-family: var(--vp-font-family-mono); }
ol { margin-top: 12px; }
li { display: flex; gap: 16px; padding: 8px 0; font-size: 14px; line-height: 1.5; }
time { flex: none; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.message { font-weight: 500; }
.message:hover, .pages a:hover { text-decoration: underline; }
.pages { font-size: 13px; color: var(--vp-c-text-2); }
.pages a { color: var(--vp-c-brand-1); }
@media (max-width: 480px) { li { flex-direction: column; gap: 0; } }
</style>
