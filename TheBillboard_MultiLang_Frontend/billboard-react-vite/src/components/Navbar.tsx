import { Link, NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"
import LanguageSwitcher from "./LanguageSwitcher"

export default function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">TheBillboard</Link>

        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/billboards" className="hover:underline">{t("nav.browse")}</NavLink>
          <NavLink to="/login" className="hover:underline">{t("nav.login")}</NavLink>
          <NavLink to="/register" className="hover:underline">{t("nav.register")}</NavLink>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}
