"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

export default function LoginPage() {
  const t = useTranslations()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-gray-900 p-8 rounded-lg w-96">
        <h2 className="text-2xl mb-4">{t("auth.loginTitle")}</h2>
        <input className="input" placeholder={t("auth.email")} value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder={t("auth.password")} value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn-primary w-full mt-2">{t("auth.submitLogin")}</button>
      </div>
    </div>
  )
}
