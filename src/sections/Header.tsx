
"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { label: "Hakkımda", href: "#about" },
  { label: "Projeler", href: "#projects" },
  { label: "Yetenekler", href: "#skills" },
  { label: "İletişim", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="relative z-50 w-full border-b border-white/5 bg-[#0a0a0f]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <span className="text-3xl font-bold text-purple-400">B.</span>

          <span className="border-l border-white/20 pl-3 text-sm text-gray-200">
            Birgül Demirden
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-purple-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="#contact"
          className="hidden rounded-full border border-purple-400/50 px-5 py-2 text-sm text-purple-300 transition hover:bg-purple-500 hover:text-white md:inline-flex"
        >
          Birlikte Çalışalım →
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-200 transition hover:border-purple-400/50 hover:text-purple-400 md:hidden"
        >
          {isOpen ? <FiX size={23} /> : <FiMenu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/5 bg-[#0a0a0f] transition-all duration-300 ease-in-out md:hidden ${
          isOpen
            ? "max-h-96 border-opacity-100 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4 sm:px-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={closeMenu}
            className="mt-3 rounded-full bg-purple-500 px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-purple-600"
          >
            Birlikte Çalışalım →
          </Link>
        </div>
      </div>
    </header>
  );
}
