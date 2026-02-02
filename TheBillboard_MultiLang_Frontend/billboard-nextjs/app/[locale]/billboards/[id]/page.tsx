"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { mockBillboards } from "../../../lib/mock"

export default function BillboardDetailsPage() {
  const t = useTranslations()
  const params = useParams() as { id: string; locale: string }
  const id = Number(params.id)

  const board = useMemo(() => mockBillboards.find((b) => b.id === id), [id])

  if (!board) return <div className="p-8">Not found</div>

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded shadow overflow-hidden">
        <img src={board.image_url} className="w-full h-80 object-cover" alt={board.title} />
        <div className="p-6">
          <h1 className="text-3xl font-bold">{board.title}</h1>
          <p className="text-gray-600 mb-2">{board.city}</p>

          <div className="grid md:grid-cols-3 gap-4 my-6">
            <div className="p-4 rounded border">
              <div className="text-sm text-gray-500">{t("details.price")}</div>
              <div className="font-bold text-lg">{board.price_per_day}$</div>
            </div>
            <div className="p-4 rounded border">
              <div className="text-sm text-gray-500">{t("billboards.impressions")}</div>
              <div className="font-bold text-lg">{board.impressions.toLocaleString()}</div>
            </div>
            <div className="p-4 rounded border">
              <div className="text-sm text-gray-500">{t("details.location")}</div>
              <div className="font-bold text-lg">Map</div>
            </div>
          </div>

          <iframe
            src={`https://www.google.com/maps?q=${board.latitude},${board.longitude}&z=15&output=embed`}
            className="w-full h-64 rounded mb-6"
          />

          <button className="bg-yellow-500 px-6 py-3 rounded font-bold">{t("details.bookNow")}</button>
        </div>
      </div>
    </div>
  )
}
