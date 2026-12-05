
import heroIllustration from "../assets/images/hero-illustration.png";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiPrisma,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Prisma", icon: SiPrisma, color: "#5A67D8" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[760px] w-full items-center overflow-hidden py-16 sm:py-20 md:min-h-[700px] lg:min-h-[760px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-[position:68%_center] bg-no-repeat md:bg-center"
        style={{
          backgroundImage: `url(${heroIllustration.src})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a0a0f]/95 via-[#0a0a0f]/85 to-[#0a0a0f]/70 md:bg-gradient-to-r md:from-[#0a0a0f]/95 md:via-[#0a0a0f]/75 md:to-[#0a0a0f]/15" />

      {/* Content Container */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="relative z-10 max-w-2xl">
          {/* Availability Badge */}
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs text-green-400 backdrop-blur-sm sm:mb-8 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Yeni fırsatlara açığım.
          </span>

          {/* Heading */}
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Merhaba, ben Birgül.
            <span className="mt-2 block bg-gradient-to-r from-purple-400 to-violet-500 bg-clip-text text-4xl leading-tight text-transparent sm:mt-3 sm:text-5xl md:text-6xl lg:text-7xl">
              Full Stack Developer
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-300 sm:mt-6 sm:text-lg">
            React ve Next.js kullanarak modern, kullanıcı odaklı web
            uygulamaları geliştiriyorum.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-5">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-purple-500/20 transition hover:bg-purple-600 hover:shadow-purple-500/40 sm:w-auto sm:px-7 sm:text-base"
            >
              Projelerimi Görüntüle →
            </a>

            <a
              href="#contact"
              className="py-3 text-sm text-purple-300 transition hover:text-purple-200 sm:text-base"
            >
              Benimle İletişime Geç ↗
            </a>
          </div>

          {/* Technology Logos */}
          <div className="mt-10 border-t border-white/15 pt-6 sm:mt-12 sm:pt-7">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-400 sm:mb-6 sm:text-xs">
              Kullandığım Teknolojiler
            </p>

            <div className="flex flex-wrap gap-x-7 gap-y-6 sm:gap-x-10 sm:gap-y-8 md:gap-x-12">
              {technologies.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  title={name}
                  className="group flex min-w-[65px] flex-col items-center gap-2 transition duration-300 hover:-translate-y-1"
                >
                  <Icon
                    size={28}
                    color={color}
                    className="transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8"
                  />

                  <span className="text-[11px] text-gray-300 transition group-hover:text-white sm:text-xs">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
