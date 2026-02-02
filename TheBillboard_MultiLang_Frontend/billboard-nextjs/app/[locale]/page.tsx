import Link from "next/link"
import { useTranslations } from "next-intl"

export default function Home({ params }: { params: { locale: string } }) {
  const t = useTranslations()
  const locale = params.locale

  return (
    <main className="bg-black text-white">
      <section className="py-24 text-center max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-6">{t("home.title")}</h1>
        <p className="text-lg text-gray-300 mb-8">{t("home.subtitle")}</p>

        <div className="flex justify-center gap-4 flex-wrap">
          <Link href={`/${locale}/billboards`} className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold">
            {t("home.ctaBrowse")}
          </Link>
          <Link href={`/${locale}/register`} className="border border-white px-6 py-3 rounded-lg">
            {t("home.ctaRegister")}
          </Link>
        </div>
      </section>

      <section className="bg-white text-black py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">{t("home.howTitle")}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border">
              <h3 className="font-bold text-lg mb-2">{t("home.step1Title")}</h3>
              <p className="text-gray-700">{t("home.step1Desc")}</p>
            </div>
            <div className="p-6 rounded-xl border">
              <h3 className="font-bold text-lg mb-2">{t("home.step2Title")}</h3>
              <p className="text-gray-700">{t("home.step2Desc")}</p>
            </div>
            <div className="p-6 rounded-xl border">
              <h3 className="font-bold text-lg mb-2">{t("home.step3Title")}</h3>
              <p className="text-gray-700">{t("home.step3Desc")}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
