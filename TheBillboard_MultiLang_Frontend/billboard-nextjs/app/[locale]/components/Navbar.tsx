import Link from "next/link"
import { useTranslations } from "next-intl"
import LanguageSwitcher from "./LanguageSwitcher"

export default function Navbar({ locale }: { locale: string }) {
  const t = useTranslations()
  return (
    <header className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href={`/${locale}`} className="font-bold text-xl">TheBillboard</Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href={`/${locale}/billboards`} className="hover:underline">{t("nav.browse")}</Link>
          <Link href={`/${locale}/login`} className="hover:underline">{t("nav.login")}</Link>
          <Link href={`/${locale}/register`} className="hover:underline">{t("nav.register")}</Link>
          <LanguageSwitcher locale={locale} />
        </nav>
      </div>
    </header>
  )
}
