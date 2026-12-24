/**
 * Thai / English switch. The choice is remembered in localStorage;
 * first visit follows the browser language.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'th'
const KEY = 'studio-lang'

const strings = {
  en: {
    backTo: 'Back to',
    caseStudy: 'Case study',
    client: 'Client',
    myRole: 'My role',
    timeline: 'Timeline',
    tools: 'Tools',
    seeMore: 'See more projects',
    liveSite: '🌐 Live site',
    figma: '🎨 Figma',
    source: '💻 Source code',
    explore: 'Explore',
    the: 'the',
    goodAt: "Things I'm good at",
    resume: '📄 Download my resume',
    empty: 'Nothing here yet — something lovely is growing 🌱',
    reply: 'I usually reply within a day or two ♡',
    close: 'Close',
    switchLang: 'ภาษาไทย',
    techStack: 'Tech stack',
    languages: 'Languages',
    langNote: 'Share of my own source code, measured from the project files (libraries and generated code excluded).',
  },
  th: {
    backTo: 'กลับไปที่',
    caseStudy: 'กรณีศึกษา',
    client: 'ลูกค้า / องค์กร',
    myRole: 'บทบาทของฉัน',
    timeline: 'ช่วงเวลา',
    tools: 'เครื่องมือ',
    seeMore: 'ดูโปรเจกต์อื่น',
    liveSite: '🌐 ดูเว็บจริง',
    figma: '🎨 Figma',
    source: '💻 ซอร์สโค้ด',
    explore: 'สำรวจห้อง',
    the: '',
    goodAt: 'สิ่งที่ฉันถนัด',
    resume: '📄 ดาวน์โหลดเรซูเม่',
    empty: 'ยังไม่มีงานตรงนี้ — กำลังค่อย ๆ เติบโต 🌱',
    reply: 'ปกติจะตอบกลับภายใน 1–2 วันนะ ♡',
    close: 'ปิด',
    switchLang: 'English',
    techStack: 'เทคโนโลยีที่ใช้',
    languages: 'ภาษาที่ใช้เขียน',
    langNote: 'สัดส่วนจากซอร์สโค้ดที่เขียนเองในโปรเจกต์ (ไม่นับไลบรารีและโค้ดที่ระบบสร้างให้)',
  },
} as const

export type StringKey = keyof (typeof strings)['en']

interface LangState {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
  t: (k: StringKey) => string
}

const LangContext = createContext<LangState | null>(null)

// The site is English only for now (Thai drafts live in content/_drafts-th). To bring Thai back,
// return the saved / browser language here and re-add the TH/EN buttons.
function initialLang(): Lang {
  localStorage.removeItem(KEY)
  return 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const setLang = useCallback((l: Lang) => {
    localStorage.setItem(KEY, l)
    setLangState(l)
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const value = useMemo<LangState>(
    () => ({ lang, setLang, toggle: () => setLang(lang === 'th' ? 'en' : 'th'), t: (k) => strings[lang][k] }),
    [lang, setLang],
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
