import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import LOCALES from './locale/index.js'

// 문서 소스 디렉터리(srcDir)의 절대 경로. 
// 이 파일은 docs/.vitepress/config.js 이고 마크다운은 docs/pages/ 아래에 있다.
// buildSidebar 가 이 경로로 파일 존재를 확인한다.
const DOCS_ROOT = fileURLToPath(new URL('../pages/', import.meta.url))

// ─────────────────────────────────────────────────────────────────────────────
// 사이드바 구조 (정본): 카테고리 디렉터리 + 그 안의 모듈 나열 순서.
// 여기 적은 순서 그대로 모든 언어의 사이드바에 반영된다.
// 문서를 새로 추가할 때는 해당 카테고리 items 에 확장자 없는 파일명을 넣으면 된다.
// 파일명은 대소문자까지 실제 파일과 정확히 일치해야 한다.
// ─────────────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    dir: 'guide',
    items: [
      'CodingGuide', 
      'CodingRules', 
    ]
  },
  {
    dir: 'program',
    items: [
      'Menu', 
      'Editor', 
      'Preview', 
    ],
  },
  {
    dir: 'common',
    items: [
      'Logic', 
      'Loops', 
      'Math', 
      'Text', 
      'Lists', 
      'Color', 
      'Audio', 
      'Control', 
      'Variables', 
      'Functions', 
      'Others',
    ],
  },
  {
    dir: 'roboids',
    items: [
      'HamsterS', 
      'Hamster', 
      'Pio', 
      'Turtle', 
      'Beagle', 
      'Raccoon4', 
      'CheeseStick',
    ],
  },
  {
    dir: 'AI',
    items: [
      'ASR', 
      'FaceDetection', 
      'DetailedFaceDetection', 
      'FaceExpression', 
      'HandDetection',
      'BodyDetection', 
      'ObjectDetection', 
      'ColorDetection', 
      'ArucoMarker',
      'SelfDriving',
    ],
  },
  {
    dir: 'CheeseStick',
    items: [
      'CSD01', 
      'CSD02', 
      'CSD03', 
      'CSD07', 
      'CSD09', 
      'CSD10',
      'HAT010', 
      'HAT022', 
      'PID13', 
      'PID26', 
      'NeoPixel',
    ],
  },
]

function categoryLabel(dir, locale) {
  return LOCALES[locale]?.categories?.[dir]
    ?? LOCALES.en.categories[dir]
    ?? dir
}

// 디렉터리 목록 캐시. macOS 는 파일시스템이 대소문자를 구분하지 않아
// fs.existsSync 만으로는 대소문자 오타를 잡지 못하고 Linux 빌드에서 깨진다.
// 실제 디렉터리 목록과 정확히 대조한다.
const dirCache = new Map()
function entriesOf(dir) {
  if (!dirCache.has(dir)) {
    let names
    try {
      names = fs.readdirSync(dir)
    } catch {
      names = []
    }
    dirCache.set(dir, new Set(names))
  }
  return dirCache.get(dir)
}

// 문서의 frontmatter title 을 읽는다. 없으면 첫 h1, 그것도 없으면 null.
function readTitle(file) {
  let src
  try {
    src = fs.readFileSync(file, 'utf-8')
  } catch {
    return null
  }
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(src)
  if (frontmatter) {
    const title = /^title:[ \t]*(.+)$/m.exec(frontmatter[1])
    if (title) return title[1].trim().replace(/^['"]|['"]$/g, '')
  }
  const heading = /^#[ \t]+(.+)$/m.exec(src)
  return heading ? heading[1].trim() : null
}

// 렌더된 페이지 HTML 에서 검색 인덱싱용 순수 텍스트를 뽑는다.
function htmlToText(html) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#x200B;|&ZeroWidthSpace;/g, ' ')
    .replace(/\u200b/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

// ─────────────────────────────────────────────────────────────────────────────
// 검색 엔진 최적화 (SEO)
// canonical · hreflang · og 태그와 사이트맵이 같은 URL 형식을 쓰도록 여기서 한 번에 정한다.
// cleanUrls 를 켜지 않았으므로 문서 URL 은 '.html' 로 끝나고, index.md 는 '/' 로 끝난다.
// ─────────────────────────────────────────────────────────────────────────────
const SITE_URL = 'https://docs.robomationlab.com'
const SITE_TITLE = 'ROBOMATION LAB'

// og:locale 은 '언어_지역' 형식이어야 해서 lang 값을 그대로 쓸 수 없다.
const OG_LOCALE = {
  ko: 'ko_KR', en: 'en_US', es: 'es_ES', fr: 'fr_FR', de: 'de_DE', it: 'it_IT',
  pt: 'pt_PT', ja: 'ja_JP', 'zh-hans': 'zh_CN', 'zh-hant': 'zh_TW', nl: 'nl_NL',
  ru: 'ru_RU', sv: 'sv_SE', pl: 'pl_PL', tr: 'tr_TR', id: 'id_ID', vi: 'vi_VN',
  th: 'th_TH', da: 'da_DK', fi: 'fi_FI', no: 'nb_NO',
}

// srcDir 기준 상대경로(ko/guide/CodingGuide.md) → 절대 URL
function pageUrl(relativePath) {
  const route = relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '.html')
  return `${SITE_URL}/${route}`
}

// 언어별 meta description: 각 언어 메인(index.md) h1 바로 아래 첫 문단을 그대로 쓴다.
// 메인 문장을 고치면 설명도 따라 바뀌므로 따로 관리할 문장이 없다.
// 마크다운 강조(**)와 줄 끝 공백을 걷어내고 줄을 이어 한 문장으로 만든다.
// '**RobomationLAB** 은' 처럼 강조 뒤에 띄운 한국어 조사는 붙인다 (RobomationLAB은).
function readLead(locale) {
  let src
  try {
    src = fs.readFileSync(path.join(DOCS_ROOT, locale, 'index.md'), 'utf-8')
  } catch {
    return undefined
  }
  const body = src.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
  const m = /^#[ \t]+.*\r?\n+((?:[^\n#].*\r?\n?)+)/m.exec(body)
  if (!m) return undefined
  return m[1]
    .replace(/\*\*\s+(?=[가-힣])/g, '')
    .replace(/\*\*/g, '')
    // 중국어·일본어는 띄어쓰기가 없으므로 한자·가나·전각 문장부호 뒤의 줄바꿈은 공백 없이 잇는다.
    .replace(/([\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}　-〿＀-￯])[ \t]*\r?\n[ \t]*/gu, '$1')
    .replace(/[ \t]*\r?\n[ \t]*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// 같은 문서의 다른 언어판(hreflang).
// 파일이 실제로 있는 언어만 넣는다. 메인(index.md)은 루트(/) 언어 선택 페이지를 x-default 로 둔다.
function alternates(relativePath) {
  const rest = relativePath.includes('/')
    ? relativePath.slice(relativePath.indexOf('/') + 1)
    : relativePath
  const links = []
  for (const [key, { lang }] of Object.entries(LOCALES)) {
    const rel = `${key}/${rest}`
    if (entriesOf(path.join(DOCS_ROOT, path.dirname(rel))).has(path.basename(rel))) {
      links.push({ lang, url: pageUrl(rel) })
    }
  }
  if (rest === 'index.md') links.push({ lang: 'x-default', url: `${SITE_URL}/` })
  return links
}

// 해당 언어에 실제로 존재하는 문서만으로 사이드바를 만든다.
// 번역이 아직 없는 언어는 빈 사이드바가 되고, md 파일을 추가하면 자동으로 나타난다.
// 문서의 ## 제목을 사이드바 하위 항목으로 쓰기 위해 읽는다.
// 명시적 {#id} 가 있는 것만 대상으로 한다. 
// 자동 생성 id 는 한글일 때 NFD(자모 분해)로 나와 손으로 만든 링크와 어긋나므로 추측하지 않는다.
// 코드펜스 안의 '#' 주석은 제목이 아니므로 건너뛴다.
function readHeadings(file) {
  let src
  try {
    src = fs.readFileSync(file, 'utf-8')
  } catch {
    return []
  }
  const out = []
  let fence = false
  for (const line of src.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence
      continue
    }
    if (fence) continue
    const m = /^##\s+(.*?)\s*\{#([^}]+)\}\s*$/.exec(line)
    if (m) out.push({ text: m[1].trim(), anchor: m[2].trim() })
  }
  return out
}

function buildSidebar(locale) {
  const groups = []
  for (const { dir, items } of CATEGORIES) {
    const absDir = path.join(DOCS_ROOT, locale, dir)
    const present = entriesOf(absDir)
    const links = []
    for (const name of items) {
      if (!present.has(`${name}.md`)) continue
      const file = path.join(absDir, `${name}.md`)
      const link = `/${locale}/${dir}/${name}`
      const headings = readHeadings(file)
      links.push({
        text: readTitle(file) ?? name,
        link,
        // 우측 'On this page' 를 없애고 그 내용을 사이드바 하위로 옮겼다.
        // collapsed: true 여야 접히는 그룹이 된다. 
        // VitePress 는 현재 보고 있는 페이지의 그룹만 자동으로 펼친다.
        ...(headings.length > 0
          ? {
              collapsed: true,
              items: headings.map((h) => ({
                text: h.text,
                link: `${link}#${h.anchor}`,
              })),
            }
          : {}),
      })
    }
    if (links.length > 0) {
      groups.push({ text: categoryLabel(dir, locale), collapsed: false, items: links })
    }
  }
  return groups
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 마크다운은 docs/pages/ 아래에 둔다.
  // 라우트는 srcDir 기준 상대경로로 만들어지므로 URL 에 'pages' 가 나타나지 않는다.
  // .vitepress 와 public 은 프로젝트 루트(docs/)에 남는다.
  srcDir: 'pages',

  // 기본 테마의 언어 메뉴를 교체한다. 
  // 기본 컴포넌트는 현재 언어를 목록에서 제외하는데, 현재 언어까지 버튼으로 보여주려면 컴포넌트를 갈아야 한다.
  vite: {
    // public/ 을 docs/ 루트에 남기기 위한 지정.
    // VitePress 는 publicDir 을 srcDir 기준으로 계산하는데(`resolve(srcDir, 'public')`)
    // srcDir 을 'pages' 로 바꾸면 docs/pages/public 을 찾아 자산이 하나도
    // 복사되지 않는다 (logo.png · 이미지 · CNAME 전부 누락).
    // publicDir 은 VitePress 의 공개 옵션이 아니라서 Vite 쪽으로 지정한다.
    publicDir: fileURLToPath(new URL('../public/', import.meta.url)),

    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarTranslations\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/LanguageMenu.vue', import.meta.url)
          ),
        },
        // 페이지를 이동하면 이전 페이지의 하위 목록이 접히도록 고친 사본.
        // 원본은 한 번 펼친 항목을 다시 접지 않는다.
        {
          find: /^.*composables\/sidebar$/,
          replacement: fileURLToPath(
            new URL('./theme/composables/sidebar.js', import.meta.url)
          ),
        },
        // 검색 결과를 페이지 단위 그룹 헤더로 묶는다. 기본 컴포넌트의 사본이다.
        {
          find: /^.*\/VPLocalSearchBox\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/SearchBox.vue', import.meta.url)
          ),
        },
      ],
    },
  },
  // favicon. base 설정이 없고 루트(docs.robomationlab.com)로 배포되므로 절대경로.
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }],
    // 검색 엔진 사이트 소유 확인 (네이버 서치어드바이저 · 구글 서치 콘솔).
    // 지우면 소유 확인이 풀리므로 그대로 둔다.
    ['meta', { name: 'naver-site-verification', content: 'fa7e65dce170ead4f108bb59892d9c8d687d46d0' }],
    ['meta', { name: 'google-site-verification', content: 'B-pOmB2ksnQyD6H_jwDT5TeVO1KipcfnSk-r6b-RF2I' }],
  ],
  title: SITE_TITLE,
  // 언어 폴더 밖의 페이지(루트 / 언어 선택 페이지)에만 쓰인다. 언어별 설명은 locales 에서 readLead 로 넣는다.
  description: "RobomationLAB은 AI 로보틱스 SW 교육에 최적화된 플랫폼으로, 초등/중학생 대상 로봇 코딩 교육을 위한 Chrome 웹 브라우저 기반의 통합 저작환경을 제공합니다.",
  locales: Object.fromEntries(
    Object.entries(LOCALES).map(([key, { label, lang, theme }]) => [
      key,
      {
        label,
        lang,
        description: readLead(key),
        themeConfig: {
          ...theme,
          sidebar: { [`/${key}/`]: buildSidebar(key) },
        },
      },
    ])
  ),

  // sitemap.xml 생성. 언어별 대응 페이지(hreflang)는 locales 의 lang 으로 VitePress 가 자동으로 묶는다.
  // 다만 루트(/) 는 어느 언어에도 속하지 않아 기본값 'en-US' 로 묶이므로 x-default 로 고친다.
  // <head> 의 hreflang(transformHead)과 같은 내용이 되도록 맞춘 것이다.
  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) =>
      items.map((item) => ({
        ...item,
        links: item.links?.map((l) =>
          l.url === '' ? { ...l, lang: 'x-default' } : l
        ),
      })),
  },

  // 페이지마다 canonical · hreflang · og 태그를 넣는다.
  // title · description 은 VitePress 가 언어별로 계산한 값을 그대로 쓴다.
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return
    const rel = pageData.relativePath
    const url = pageUrl(rel)
    const locale = rel.includes('/') ? rel.split('/')[0] : null
    const tags = [
      ['link', { rel: 'canonical', href: url }],
      ...alternates(rel).map(({ lang, url: href }) => [
        'link', { rel: 'alternate', hreflang: lang, href },
      ]),
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: SITE_TITLE }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: `${SITE_URL}/logo.png` }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
    ]
    if (OG_LOCALE[locale]) {
      tags.push(['meta', { property: 'og:locale', content: OG_LOCALE[locale] }])
    }
    return tags
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    // 헤더 좌측: 아이콘 + 사이트 제목 표시
    logo: { src: '/logo.png', alt: 'RobomationLAB' },

    // 우측 'On this page' 영역을 없앤다. 각 문서의 ## 목록은 buildSidebar 가
    // 사이드바 하위 항목으로 넣으므로 기능은 사이드바로 옮겨간 셈이다.
    aside: false,
    outline: false,
    // 로컬 검색. 빌드 시 MiniSearch 인덱스를 만들어 외부 서비스 없이 동작한다.
    search: {
      provider: 'local',
      options: {
        // 한글은 공백 단위로 끊기므로 접두사 검색을 켜야 '시작' 이 '시작하기' 를 찾는다.
        miniSearch: {
          options: {
            // MiniSearch 는 토큰의 '접두사' 까지만 매칭한다.
            // 기본 설정으로는'블록' 으로 '블록코딩' 은 찾지만 '코딩' 으로는 못 찾는다.
            // 한글·한자·가나 토큰을 문자 bigram 으로 쪼개 넣어 토큰 중간도 매칭되게 한다 (CJK 검색의 통상적인 방식).
            // 색인·질의에 같은 토크나이저가 쓰이므로 '코딩' → ['코딩'] 이 '블록코딩' → ['블록코딩','블록','록코','코딩'] 과 맞는다.
            // 한 글자 질의는 prefix: true 가 bigram 의 앞글자를 잡아 처리된다.
            //
            // \p{M}(결합 기호)을 문자 클래스에 넣는 이유:
            //   타이어 'ตั้งค่า' 는 성조·모음 기호가 \p{M} 이라 \p{L} 만으로는 ['ต','งค','า'] 로 조각난다.
            //   터키어 'İşlev' 도 toLowerCase() 가 i + U+0307 로 바꿔 ['i','şlev'] 로 쪼개진다.
            // U+0307 을 지우는 이유:
            //   위를 고쳐도 색인은 'i̇şlev'(i+U+0307), 사용자 질의는 'işlev'(맨 i) 라 서로 안 맞는다.
            //   결합 점을 양쪽에서 지워 같은 형태로 만든다. 21개 언어 중 이 기호를 쓰는 건 터키어뿐이다.
            // 타이 문자(\u0E00-\u0E7F)를 bigram 대상에 넣는 이유:
            //   타이어는 단어 사이에 공백이 없어 구절 하나가 토큰 하나가 된다. CJK 와 같은 처리가 필요하다.
            tokenize: (text) =>
              (String(text).toLowerCase().replace(/\u0307/g, '')
                 .match(/[\p{L}\p{N}\p{M}]+/gu) ?? []).flatMap((tok) =>
                /[\u3131-\uD79D\u4E00-\u9FFF\u3040-\u30FF\u0E00-\u0E7F]/.test(tok)
                  ? [tok, ...Array.from({ length: Math.max(tok.length - 1, 0) },
                                        (_, i) => tok.slice(i, i + 2))]
                  : [tok]
              ),
          },

          searchOptions: {
            prefix: true,
            fuzzy: 0.2,
            boost: { title: 4, titles: 2, text: 1 },
          },

          // 검색 결과 제목을 ## 단위로만 만든다. 
          // ### 이하는 별도 결과로 나오지 않고 상위 ## 섹션의 본문에 포함되므로,
          // ### 안의 텍스트로 검색해도 그 ## 결과가 나온다.
          _splitIntoSections(file, html) {
            const pageTitle = readTitle(file) ?? path.basename(file, '.md')
            const sections = []
            const re = /<h2[^>]*\bid="([^"]*)"[^>]*>([\s\S]*?)<\/h2>/g
            let last = 0
            let prev = null
            let m
            while ((m = re.exec(html)) !== null) {
              if (prev) {
                prev.text = htmlToText(html.slice(last, m.index))
              } else {
                // 첫 ## 앞의 도입부(h1 + 리드 문단)는 페이지 자체를 가리키는 결과로 하나 만든다.
                const intro = htmlToText(html.slice(0, m.index))
                if (intro) sections.push({ titles: [pageTitle], text: intro })
              }
              prev = { anchor: m[1], titles: [pageTitle, htmlToText(m[2])], text: '' }
              sections.push(prev)
              last = re.lastIndex
            }
            if (prev) prev.text = htmlToText(html.slice(last))
            else sections.push({ titles: [pageTitle], text: htmlToText(html) })
            return sections
          },
        },
        locales: {
          ko: {
            translations: {
              button: { buttonText: '검색', buttonAriaLabel: '검색' },
              modal: {
                displayDetails: '상세 보기',
                resetButtonTitle: '검색어 지우기',
                backButtonTitle: '닫기',
                noResultsText: '검색 결과가 없습니다',
                footer: {
                  selectText: '선택',
                  selectKeyAriaLabel: '엔터',
                  navigateText: '이동',
                  navigateUpKeyAriaLabel: '위쪽 화살표',
                  navigateDownKeyAriaLabel: '아래쪽 화살표',
                  closeText: '닫기',
                  closeKeyAriaLabel: 'esc',
                },
              },
            },
          },
        },
      },
    },

    // 사이드바가 있는 페이지에서도 보이게 하는 CSS 는 custom.css §8 참고.
    footer: {
      copyright: '© 2026 Robomation. All rights reserved.',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/RobomationLAB/User_Guide' }
    ],
  }
})
