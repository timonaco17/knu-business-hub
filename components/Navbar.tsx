import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-[#003876] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/knu-logo.png"
            alt="Kongju National University Logo"
            className="h-9 w-auto bg-white px-2 py-1 rounded-md object-contain"
          />
          <span className="text-xl font-bold tracking-tight">
            KNU <span className="text-amber-400">Business</span> Hub
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <Link href="/information" className="hover:text-amber-300 transition">
            Information
          </Link>
          <Link href="/major" className="hover:text-amber-300 transition">
            Major
          </Link>
          <Link href="/news" className="hover:text-amber-300 transition">
            News
          </Link>
          <Link href="/resources" className="hover:text-amber-300 transition">
            Resources
          </Link>
          <Link href="/professors" className="hover:text-amber-300 transition">
            Professors
          </Link>
          <Link href="/partners" className="hover:text-amber-300 transition">
            Partners
          </Link>
        </div>
      </div>
    </nav>
  );
}