
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiMongodb,
  SiPrisma,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

import { FiCode, FiDatabase, FiTool } from "react-icons/fi";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Modern ve kullanıcı odaklı arayüzler geliştiriyorum.",
    icon: FiCode,
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
      { name: "CSS3", icon: SiCss, color: "text-blue-400" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
      { name: "React", icon: SiReact, color: "text-cyan-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
      { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-400" },
    ],
  },
  {
    title: "Backend & Database",
    description: "Veri yönetimi ve uygulama altyapıları üzerinde çalışıyorum.",
    icon: FiDatabase,
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
      { name: "Prisma", icon: SiPrisma, color: "text-white" },
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Geliştirme süreçlerinde kullandığım araçlar.",
    icon: FiTool,
    skills: [
      { name: "Git", icon: SiGit, color: "text-orange-500" },
      { name: "GitHub", icon: SiGithub, color: "text-white" },
      { name: "Figma", icon: SiFigma, color: "text-purple-400" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0c0b13] px-4 py-16 text-white sm:px-6 sm:py-20 md:py-24 lg:px-10"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14 lg:mb-16">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-6 bg-purple-400 sm:w-8" />
            <span className="text-xs font-medium tracking-wide text-white/80 sm:text-sm">
              Teknik Yetkinlikler
            </span>
            <span className="h-[2px] w-6 bg-purple-400 sm:w-8" />
          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Kullandığım{" "}
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              Teknolojiler
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:mt-5 sm:text-base sm:leading-7">
            Projelerimde kullandığım teknolojiler ve geliştirme araçları.
            Öğrenmeye ve kendimi geliştirmeye devam ediyorum.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <div
                key={group.title}
                className="group min-w-0 rounded-2xl border border-white/[0.08] bg-[#12101b] p-4 transition-all duration-300 hover:border-purple-400/30 hover:bg-[#171322] sm:p-5 lg:p-6 lg:hover:-translate-y-1"
              >
                <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400 sm:h-11 sm:w-11">
                    <GroupIcon size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-5 text-white sm:text-base lg:text-lg">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-2 transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-500/10 sm:gap-2 sm:px-3"
                      >
                        <SkillIcon
                          className={`${skill.color} shrink-0`}
                          size={16}
                        />
                        <span className="text-[11px] font-medium text-gray-300 sm:text-xs lg:text-sm">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
