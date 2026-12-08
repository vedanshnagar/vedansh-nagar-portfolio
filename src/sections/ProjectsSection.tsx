import { ArrowUpRight, Blocks, Gamepad2, Github, Palette } from "lucide-react";
import FadeIn from "../components/FadeIn";

const PROJECTS = [
  {
    number: "01",
    category: "Minecraft · Texture pack",
    title: "Blaze Bedwars Pack",
    description: "A lightweight competitive texture pack made with Bedwars gameplay in mind.",
    href: "https://www.curseforge.com/minecraft/texture-packs/blaze-bedwars-pack",
    label: "View on CurseForge",
    Icon: Gamepad2,
  },
  {
    number: "02",
    category: "Minecraft · PvP",
    title: "Blaze PvP Texture Pack",
    description: "A PvP-focused pack built around a clean look and practical in-game visuals.",
    href: "https://www.curseforge.com/minecraft/texture-packs/blaze-pvp-texture-pack",
    label: "View on CurseForge",
    Icon: Palette,
  },
  {
    number: "03",
    category: "Web development",
    title: "Personal Portfolio",
    description: "My corner of the web: projects, creative work, skills and ways to connect.",
    href: "https://vedansh-nagar-portfolio.vercel.app",
    label: "Visit website",
    Icon: Github,
  },
  {
    number: "04",
    category: "Minecraft · Creator projects",
    title: "Blaze on CurseForge",
    description: "A collection of Minecraft projects, packs and experiments published under Blaze.",
    href: "https://www.curseforge.com/members/blaze_og/projects",
    label: "Explore projects",
    Icon: Blocks,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-32">
    <div className="max-w-6xl mx-auto">
      <FadeIn delay={0} y={35}>
        <p className="text-[#A8B5C0] uppercase tracking-[0.28em] text-xs sm:text-sm mb-5">Selected work</p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <h2 className="hero-heading font-black uppercase leading-[0.9] tracking-tight" style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}>
            Projects<span className="text-[#B600A8]">.</span>
          </h2>
          <a href="https://github.com/vedanshnagar" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#D7E2EA] border-b border-white/30 pb-2 w-fit hover:text-white">
            More on GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </FadeIn>
      <div className="grid sm:grid-cols-2 gap-4">
        {PROJECTS.map(({ number, category, title, description, href, label, Icon }, i) => (
          <FadeIn key={number} delay={i * 0.07} y={24}>
            <a href={href} target="_blank" rel="noreferrer" className="group block h-full rounded-2xl border border-white/15 p-6 sm:p-8 bg-white/[0.035] hover:bg-white/[0.075] hover:border-white/30 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[#B600A8] text-xs tracking-[0.2em]">{number}</span>
                <Icon size={21} className="text-[#D7E2EA]" />
              </div>
              <p className="text-[#9AA6B2] text-xs uppercase tracking-[0.16em] mt-10">{category}</p>
              <h3 className="text-[#F2F5F7] text-2xl sm:text-3xl font-semibold mt-2">{title}</h3>
              <p className="text-[#9AA6B2] leading-relaxed mt-3 max-w-md">{description}</p>
              <span className="inline-flex items-center gap-2 text-[#D7E2EA] text-sm mt-7">{label}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
