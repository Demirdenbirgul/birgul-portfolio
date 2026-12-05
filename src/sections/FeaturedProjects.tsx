
import Image, { type StaticImageData } from "next/image";
import copyFeedbackImage from "../assets/images/copyfeedback-preview.webp";
import dashboardImage from "../assets/images/dashboard-preview.webp";
import muiBlogImage from "../assets/images/mui-blog-preview.webp";
import {
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";

const projects = [
  {
    number: "01",
    title: "CopyFeedback",
    description:
      "Kullanıcı geri bildirimlerini düzenlemek ve yönetmek için geliştirdiğim kişisel projem.",
    tags: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Router",
      "dnd-kit",
      "Lucide React",
    ],
    image: copyFeedbackImage,
    demo: "https://copyfeedback.vercel.app/",
    github: "https://github.com/Demirdenbirgul/copyfeedback",
  },
  {
    number: "02",
    title: "Dashboard Project",
    description:
      "Verileri grafikler ve özet kartlarla sunan modern dashboard arayüzü.",
    tags: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Lucide React",
    ],
    image: dashboardImage,
    demo: "https://dashboard-project-five-kappa.vercel.app/",
    github: "https://github.com/Demirdenbirgul/dashboard-project",
  },
  {
    number: "03",
    title: "MUI Blog",
    description:
      "Blog içeriklerini modern bir arayüzle sunmak için geliştirdiğim web projesi.",
    tags: [
      "React",
      "Material UI",
      "Emotion",
      "Framer Motion",
      "Zod",
      "Vite",
    ],
    image: muiBlogImage,
    demo: "http://mui-blog-gold.vercel.app/",
    github: "https://github.com/Demirdenbirgul/mui-blog",
  },
  {
    number: "04",
    title: "Job Application Tracker",
    description:
      "İş başvurularını, şirketleri ve başvuru süreçlerini takip etmek için geliştirdiğim uygulama.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
    ],
    image: null,
    demo: "",
    github: "https://github.com/Demirdenbirgul/job-application-tracker",
  },
];

function BrowserFrame({
  image,
  title,
}: {
  image: StaticImageData;
  title: string;
}) {
  return (
    <div className="group/image relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] shadow-lg shadow-black/20">
      <div className="flex h-8 items-center gap-2 border-b border-white/[0.08] bg-[#171722] px-3 sm:h-9">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>

        <div className="mx-auto flex h-5 min-w-0 w-[55%] items-center justify-center rounded-md bg-white/[0.06] px-2">
          <span className="truncate text-[9px] text-gray-500">
            {title}
          </span>
        </div>
      </div>

      <div className="relative aspect-[16/9] overflow-hidden bg-[#171722]">
        <Image
          src={image}
          alt={`${title} proje ekran görüntüsü`}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover/image:scale-[1.04]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-60" />
      </div>
    </div>
  );
}

function TrackerPreview() {
  return (
    <div className="relative flex aspect-[16/9] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111522] p-3 sm:p-4 lg:p-5">
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <div className="min-w-0">
          <div className="h-2 w-20 rounded bg-white/70" />
          <div className="mt-2 h-1.5 w-24 rounded bg-white/20 sm:w-28" />
        </div>

        <div className="shrink-0 rounded-md bg-purple-500/20 px-2 py-1 text-[8px] text-purple-300 sm:text-[9px]">
          Applications
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {[
          { label: "Applied", count: "12" },
          { label: "Interview", count: "04" },
          { label: "Pending", count: "08" },
        ].map((item, index) => (
          <div
            key={item.label}
            className="min-w-0 rounded-lg border border-white/[0.08] bg-white/[0.04] p-1.5 sm:p-2"
          >
            <div className="truncate text-[8px] text-gray-400 sm:text-[9px]">
              {item.label}
            </div>

            <div
              className={`mt-1 text-base font-semibold sm:mt-2 sm:text-lg ${
                index === 1 ? "text-purple-300" : "text-white"
              }`}
            >
              {item.count}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex-1 space-y-1.5 sm:mt-3 sm:space-y-2">
        {["Frontend Developer", "React Developer"].map((item, index) => (
          <div
            key={item}
            className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5 sm:px-3 sm:py-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <div className="h-5 w-5 shrink-0 rounded-md bg-purple-400/20" />

              <span className="truncate text-[8px] text-gray-300 sm:text-[9px]">
                {item}
              </span>
            </div>

            <span className="shrink-0 text-[7px] text-purple-300 sm:text-[8px]">
              {index === 0 ? "Interview" : "Applied"}
            </span>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-purple-600/10 blur-3xl" />
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0a0a0f] px-4 py-12 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10"
    >
      <div className="pointer-events-none absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-600/[0.08] blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-purple-400 sm:text-xs">
              <span className="h-px w-6 bg-purple-400" />
              PORTFOLYOM
            </span>

            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
              Öne Çıkan Projeler
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:mt-4 sm:text-base sm:leading-7">
              Geliştirdiğim projeler, kullandığım teknolojiler ve yazılım
              alanındaki çalışmalarım.
            </p>
          </div>

          <span className="text-xs text-gray-500 sm:text-sm">
            04 <span className="text-gray-700">/</span> Proje
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111119] transition-all duration-300 hover:border-purple-400/30 hover:shadow-xl hover:shadow-purple-950/20 sm:hover:-translate-y-1"
            >
              <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
                {project.image ? (
                  <BrowserFrame
                    image={project.image}
                    title={project.title}
                  />
                ) : (
                  <div className="relative overflow-hidden rounded-xl bg-[#0b0b12]">
                    <TrackerPreview />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="mb-2.5 flex items-center justify-between sm:mb-3">
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-purple-400 sm:text-[10px]">
                    KİŞİSEL PROJE
                  </span>

                  <span className="text-[10px] tabular-nums text-gray-600 sm:text-xs">
                    {project.number}
                  </span>
                </div>

                <h3 className="break-words text-base font-semibold text-white transition-colors duration-300 group-hover:text-purple-300 sm:text-lg">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-xs leading-6 text-gray-400 sm:text-sm">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="max-w-full break-words rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] leading-4 text-gray-300 sm:px-2.5 sm:text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/[0.07] pt-4 sm:mt-5">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-purple-300"
                    >
                      Canlı Demo
                      <FiExternalLink size={13} />
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1.5 text-xs text-gray-400 transition-colors hover:text-white"
                  >
                    GitHub
                    <FiGithub size={13} />
                  </a>

                  <FiArrowUpRight
                    size={16}
                    className="ml-auto text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
