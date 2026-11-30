import Link from "next/link";

export default function Navbar() {
  const navItems = [
    { name: "Information", href: "/information" },
    { name: "Major", href: "/major" },
    { name: "News", href: "/news" },
    { name: "Resources", href: "/resources" },
    { name: "Professors", href: "/professors" },
    { name: "Partners", href: "/partners" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#003876] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight">
          KNU <span className="text-amber-400">Business</span> Hub
        </Link>

        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="hover:text-amber-400 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}