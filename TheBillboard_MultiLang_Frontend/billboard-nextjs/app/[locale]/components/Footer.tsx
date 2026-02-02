export default function Footer() {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-300">
        © {new Date().getFullYear()} TheBillboard — All rights reserved
      </div>
    </footer>
  )
}
