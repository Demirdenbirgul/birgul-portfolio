"use client";

import Link from "next/link";
import { FiArrowUp, FiHeart } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navLinks = [
  { name: "Hakkımda", href: "#about" },
  { name: "Projeler", href: "#projects" },
  { name: "Yetenekler", href: "#skills" },
  { name: "İletişim", href: "#contact" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/birgul-demirden/",
    icon: FaLinkedinIn,
  },
  {
    name: "GitHub",
    href: "https://github.com/Demirdenbirgul",
    icon: FaGithub,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#0c0b13] px-4 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Main footer */}
        <div className="flex flex-col gap-8 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          {/* Logo */}
          <Link href="#home" className="group flex w-fit items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-lg font-bold text-purple-400 transition-all duration-300 group-hover:bg-purple-500/20">
              B.
            </span>

            <span>
              <span className="block text-sm font-semibold text-white">
                Birgül Demirden
              </span>
              <span className="mt-1 block text-xs text-gray-500">
                Full Stack Developer
              </span>
            </span>
          </Link>

          {/* Navigation */}
          <nav
            aria-label="Footer navigasyonu"
            className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-gray-400 transition-colors hover:text-purple-400 sm:text-sm"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] py-5 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-500">
            © 2026 Birgül Demirden. Tüm hakları saklıdır.
          </p>

          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <span>Özenle</span>
            <FiHeart className="text-purple-400" size={13} />
            <span>tasarlandı ve geliştirildi.</span>
          </div>

          <button
            type="button"
            aria-label="Sayfanın başına dön"
            title="Yukarı çık"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:bg-purple-500/20"
          >
            <FiArrowUp
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
