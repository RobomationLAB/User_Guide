---
# 루트(/) 페이지.
# 브라우저 언어에 맞는 /<언어>/ 로 곧바로 이동시킨다 (아래 script).
layout: page
prev: false
next: false
---

<script setup>
import { onMounted } from 'vue'

const KEYS = [
  'ko','en','es','fr','de','it','pt','ja','zh-hans','zh-hant',
  'nl','ru','sv','pl','tr','id','vi','th','da','fi','no'
]
const ALIAS = { 
  zh: 'zh-hans', 'zh-cn': 'zh-hans', 'zh-tw': 'zh-hant', 'zh-hk': 'zh-hant',
  nb: 'no', nn: 'no', 
  in: 'id' 
}

function pick() {
  // 1순위: 브라우저 언어
  for (const tag of navigator.languages || []) {
    const t = tag.toLowerCase()
    for (const c of [t, t.split('-').slice(0,2).join('-'), t.split('-')[0]]) {
      if (ALIAS[c]) return ALIAS[c]
      if (KEYS.includes(c)) return c
    }
  }

  // 2순위: 기본 언어 'ko'
  return 'ko'
}

onMounted(() => { location.replace(`/${pick()}/`) })
</script>

<div style="padding:4rem;text-align:center">이동 중…</div>
