"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

export default function RegisterPage() {
  const t = useTranslations()
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "advertiser" })

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-gray-900 p-8 rounded-lg w-96">
        <h2 className="text-2xl mb-4">{t("auth.registerTitle")}</h2>
        <input className="input" placeholder={t("auth.name")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder={t("auth.email")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder={t("auth.password")} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="advertiser">{t("auth.advertiser")}</option>
          <option value="owner">{t("auth.owner")}</option>
        </select>

        <button className="btn-primary w-full mt-2">{t("auth.submitRegister")}</button>
      </div>
    </div>
  )
}
