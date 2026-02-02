"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { mockBillboards } from "../../lib/mock"
import { useParams } from "next/navigation"

export default function BillboardsPage() {
  const t = useTranslations()
  const params = useParams() as { locale: string }
  const locale = params.locale

  const [city, setCity] = useState("")
  const [maxPrice, setMaxPrice] = useState<number | "">("")

  const filtered = useMemo(() => {
    return mockBillboards.filter((b) => {
      const matchCity = city ? b.city.toLowerCase().includes(city.toLowerCase()) : true
      const matchPrice = maxPrice !== "" ? b.price_per_day <= Number(maxPrice) : true
      return matchCity && matchPrice
    })
  }, [city, maxPrice])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">{t("billboards.title")}</h1>

        <div className="mb-6 grid md:grid-cols-3 gap-3">
          <input
            placeholder={t("billboards.filterCity")}
            className="border p-2 rounded"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <input
            placeholder={t("billboards.filterMaxPrice")}
            className="border p-2 rounded"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))}
          />
          <button
            onClick={() => {
              setCity("")
              setMaxPrice("")
            }}
            className="bg-black text-white px-4 py-2 rounded"
          >
            {t("billboards.clear")}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((b) => (
            <Link href={`/${locale}/billboards/${b.id}`} key={b.id}>
              <div className="bg-white rounded shadow hover:shadow-lg transition cursor-pointer overflow-hidden">
                <img src={b.image_url} className="h-48 w-full object-cover" alt={b.title} />
                <div className="p-4">
                  <h2 className="font-bold text-lg">{b.title}</h2>
                  <p className="text-gray-600">{b.city}</p>
                  <p className="mt-2 font-semibold">
                    {b.price_per_day}$ {t("billboards.perDay")}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {t("billboards.impressions")}: {b.impressions.toLocaleString()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && <p className="text-gray-600 mt-8">{t("billboards.empty")}</p>}
      </div>
    </div>
  )
}
