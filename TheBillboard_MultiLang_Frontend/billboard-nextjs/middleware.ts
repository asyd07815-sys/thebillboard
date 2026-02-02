import createMiddleware from "next-intl/middleware"

export default createMiddleware({
  locales: ["en", "ar", "es", "tr", "ur", "fr", "de"],
  defaultLocale: "en"
})

export const config = {
  matcher: ["/((?!api|_next|.*\..*).*)"]
}
