
import Image from "next/image";
import aboutImage from "../assets/images/about-image.png";
import {
  FiArrowRight,
  FiBookOpen,
  FiCode,
  FiMapPin,
} from "react-icons/fi";

const aboutInfo = [
  {
    icon: FiBookOpen,
    title: "Matematik Mezunu",
    description: "Sakarya Üniversitesi",
  },
  {
    icon: FiBookOpen,
    title: "Bilgisayar Mühendisliği",
    description: "Selçuk Üniversitesi · Yüksek Lisans",
  },
  {
    icon: FiCode,
    title: "Full Stack Developer",
    description: "React, Next.js, TypeScript",
  },
  {
    icon: FiMapPin,
    title: "Samsun, Türkiye",
    description: "Uzaktan çalışma fırsatlarına açık",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0c0b13] px-4 py-16 text-white sm:px-6 sm:py-20 md:py-24 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 sm:gap-14 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-x-10 md:gap-y-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,0.9fr)] lg:gap-10 xl:gap-14">

        {/* Sol: Asimetrik görsel */}
        <div className="group relative mx-auto w-full max-w-[300px] sm:max-w-[340px] md:max-w-none">
          {/* Arkadaki dekoratif çerçeve */}
          <div className="absolute inset-2 rotate-[5deg] rounded-[2.5rem_1rem_2.5rem_1rem] border border-purple-400/30 transition-transform duration-700 group-hover:rotate-[8deg]" />

          {/* Mor ışık */}
          <div className="absolute -inset-5 rounded-full bg-purple-600/20 opacity-70 blur-[45px] transition-opacity duration-700 group-hover:opacity-100 sm:-inset-6 sm:blur-[55px]" />

          {/* Görsel çerçevesi */}
          <div className="relative aspect-[4/5] -rotate-[3deg] overflow-hidden rounded-[5rem_1rem_3rem_0.5rem] border border-white/10 bg-[#171222] shadow-[0_20px_70px_rgba(0,0,0,0.4)] transition-all duration-700 group-hover:rotate-0 group-hover:scale-[1.02]">
            <Image
              src={aboutImage}
              alt="Bir yazılımcının çalışma alanı"
              fill
              priority
              sizes="(max-width: 639px) 85vw, (max-width: 767px) 340px, (max-width: 1023px) 40vw, 30vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-tr from-[#160d29]/50 via-transparent to-purple-400/10" />

            <div className="absolute inset-3 rounded-[4rem_0.5rem_2.5rem_0.2rem] border border-white/10 sm:inset-4" />
          </div>

          {/* Dekoratif detaylar */}
          <div className="absolute -right-3 top-8 h-12 w-12 rounded-full border border-purple-400/20 bg-purple-500/5 transition-transform duration-700 group-hover:translate-x-2 group-hover:-translate-y-2 sm:-right-5 sm:top-10 sm:h-16 sm:w-16" />

          <div className="absolute -bottom-5 -left-4 h-16 w-16 rounded-full bg-fuchsia-500/10 blur-2xl sm:h-20 sm:w-20" />
        </div>

        {/* Orta: Tanıtım */}
        <div className="flex min-w-0 flex-col">
          <div className="mb-4 flex items-center gap-3 sm:mb-5">
            <span className="h-[2px] w-8 bg-purple-400" />
            <span className="text-sm font-medium tracking-wide text-white/80">
              Hakkımda
            </span>
          </div>

          <h2 className="text-[2rem] leading-[1.15] font-bold tracking-tight sm:text-4xl lg:text-[2.4rem] xl:text-[2.65rem]">
            Fikirleri{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              etkileyici
            </span>{" "}
            web deneyimlerine dönüştürüyorum.
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base">
            Matematik altyapımı yazılım geliştirme alanındaki analitik düşünme
            becerimle birleştiriyorum. React ve Next.js kullanarak modern,
            kullanıcı odaklı web uygulamaları geliştiriyorum. Farklı projelerde
            edindiğim deneyimlerle kendimi sürekli geliştirmeye ve yeni
            teknolojiler öğrenmeye devam ediyorum.
          </p>

          <a
            href="#projects"
            className="group/link mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-purple-400 transition-colors hover:text-purple-300"
          >
            Projelerimi keşfet
            <FiArrowRight className="transition-transform duration-300 group-hover/link:translate-x-1" />
          </a>
        </div>

        {/* Sağ: Kişisel bilgiler */}
        <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-7 md:col-span-2 lg:col-span-1 lg:grid-cols-1 lg:gap-7 lg:border-l lg:border-t-0 lg:py-2 lg:pl-7 xl:gap-8 xl:pl-9">
          {aboutInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 items-center gap-3 sm:gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/15 bg-purple-500/10 text-purple-400 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Icon size={21} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-5 text-white sm:text-[15px]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-400 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
