"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"

const LANGS = [
  { code: "en", label: "EN" },
  { code: "ar", label: "AR" },
  { code: "es", label: "ES" },
  { code: "tr", label: "TR" },
  { code: "ur", label: "UR" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" }
]

export default function LanguageSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname() || "/"
  // pathname is like /en/..., replace first segment
  const parts = pathname.split("/")
  // parts[0] is "", parts[1] is locale
  const rest = parts.slice(2).join("/")
  return (
    <div className="flex items-center gap-2">
      {LANGS.map((l) => (
        <Link
          key={l.code}
          href={`/${l.code}/${rest}`}
          className={`text-sm border border-white/30 rounded px-2 py-1 ${l.code === locale ? "bg-white/10" : ""}`}
        >
          {l.label}
        </Link>
      ))}
    </div>
  )
}
