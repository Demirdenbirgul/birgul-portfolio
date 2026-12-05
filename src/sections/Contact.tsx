
import {
  FiArrowUpRight,
  FiMail,
  FiMapPin,
  FiSend,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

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
  {
    name: "E-posta",
    href: "mailto:birgulozhan9@gmail.com",
    icon: FiMail,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0c0b13] px-4 py-16 text-white sm:px-6 sm:py-20 md:py-24 lg:px-10"
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[100px] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[100px] sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#191329] via-[#14101f] to-[#100e17] p-6 sm:rounded-3xl sm:p-10 md:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-purple-400/10 sm:h-80 sm:w-80" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-purple-400/10 sm:h-60 sm:w-60" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            {/* Left content */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-purple-400" />
                <span className="text-sm font-medium tracking-wide text-purple-300">
                  İletişim
                </span>
              </div>

              <h2 className="max-w-2xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Birlikte{" "}
                <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  harika işler
                </span>{" "}
                yapalım!
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base">
                Yeni projelere, iş birliklerine ve yazılım geliştirme
                fırsatlarına açığım. Bir fikrin veya teklifin varsa benimle
                iletişime geçebilirsin.
              </p>

              <a
                href="mailto:birgulozhan9@gmail.com"
                className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-purple-500 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-400 hover:shadow-lg hover:shadow-purple-500/20 sm:mt-8 sm:w-fit sm:px-7"
              >
                <FiSend size={17} />
                Benimle İletişime Geç
                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right contact details */}
            <div className="flex flex-col gap-5 border-t border-white/10 pt-7 lg:border-l lg:border-t-0 lg:py-4 lg:pl-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400">
                  <FiMail size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">E-posta</p>
                  <a
                    href="mailto:birgulozhan9@gmail.com"
                    className="break-all text-sm font-medium text-white transition-colors hover:text-purple-300 sm:text-base"
                  >
                    birgulozhan9@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400">
                  <FiMapPin size={21} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Konum</p>
                  <p className="text-sm font-medium text-white sm:text-base">
                    Samsun, Türkiye
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Uzaktan çalışma fırsatlarına açığım.
                  </p>
                </div>
              </div>

              <div className="mt-2 border-t border-white/10 pt-5">
                <p className="mb-4 text-xs font-medium text-gray-500">
                  SOSYAL MEDYA
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
                      >
                        <Icon size={19} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
