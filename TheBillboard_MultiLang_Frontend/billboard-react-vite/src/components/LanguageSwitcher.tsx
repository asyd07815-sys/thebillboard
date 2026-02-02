import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { RTL_LANGS } from "../i18n"

const LANGS = [
  { code: "en", label: "EN" },
  { code: "ar", label: "AR" },
  { code: "es", label: "ES" },
  { code: "tr", label: "TR" },
  { code: "ur", label: "UR" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" }
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const lang = (i18n.language || "en").split("-")[0]
    document.documentElement.lang = lang
    document.documentElement.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr"
  }, [i18n.language])

  return (
    <select
      className="bg-transparent border border-white/30 rounded px-2 py-1 text-sm text-white"
      value={(i18n.language || "en").split("-")[0]}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
    >
      {LANGS.map((l) => (
        <option key={l.code} value={l.code} className="text-black">
          {l.label}
        </option>
      ))}
    </select>
  )
}
