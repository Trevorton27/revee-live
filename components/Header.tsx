"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { label: "ホーム", href: "/" },
  { label: "アクセス", href: "/access" },
  {
    label: "料金",
    href: "/pricing",
    children: [
      { label: "女性料金", href: "/womens" },
      { label: "女性シェービング", href: "/bridal-shaving" },
      { label: "男性料金", href: "/mens" },
      { label: "着付け", href: "/kitsuke" },
    ],
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const itemClass = (href: string) =>
    `block px-6 py-3 text-[19px] font-semibold transition-colors ${
      isActive(href)
        ? "bg-[#ff771d] text-white"
        : "text-[#ff771d] hover:bg-[#ff771d] hover:text-white"
    }`;

  return (
    <header className="bg-white border-b border-gray-200 relative z-50">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <div className="ml-0 md:ml-[90px]">
          <Link href="/">
            <Image
              src="/logo.jpg"
              alt="Revee Logo"
              width={120}
              height={120}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-3 pr-8">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link href={item.href} className={itemClass(item.href)}>
                  {item.label} ▾
                </Link>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 bg-white border border-[#ff771d] min-w-[160px] z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-5 py-2.5 text-[14px] text-[#ff771d] hover:bg-[#ff771d] hover:text-white transition-colors whitespace-nowrap"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={itemClass(item.href)}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-[#ff771d]" />
          <span className="block w-6 h-0.5 bg-[#ff771d]" />
          <span className="block w-6 h-0.5 bg-[#ff771d]" />
        </button>
      </div>

      {/* Mobile Off-canvas */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-[#ff771d] shadow-lg z-50">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                className={`block px-6 py-3 text-[17px] font-semibold border-b border-gray-100 ${
                  isActive(item.href)
                    ? "bg-[#ff771d] text-white"
                    : "text-[#ff771d] hover:bg-[#ff771d] hover:text-white"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block px-10 py-2 text-[14px] text-[#ff771d] border-b border-gray-100 hover:bg-[#ff771d] hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
