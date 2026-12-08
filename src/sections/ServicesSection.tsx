import FadeIn from "../components/FadeIn";

const SKILL_GROUPS = [
  {
    number: "01",
    title: "Languages",
    description: "Programming & markup",
    featured: true,
    skills: ["C", "C#", "C++", "HTML5", "CSS3", "Java", "JavaScript", "Kotlin", "Python", "Rust", "TypeScript"],
  },
  {
    number: "02",
    title: "Frameworks & libraries",
    description: "Building for the web",
    skills: ["React", "Next.js", "Node.js", "Tailwind CSS", "Three.js", "Vite"],
  },
  {
    number: "03",
    title: "Cloud & hosting",
    description: "Infrastructure & deployment",
    skills: ["AWS", "Microsoft Azure", "Cloudflare", "Firebase", "Google Cloud", "Vercel", "Netlify", "Oracle Cloud"],
  },
  {
    number: "04",
    title: "Databases",
    description: "Storage & data services",
    skills: ["MongoDB", "MySQL", "Supabase", "Firebase"],
  },
  {
    number: "05",
    title: "Design & creative",
    description: "Visual design & production",
    featured: true,
    skills: ["Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Lightroom", "Adobe Fonts", "Canva", "Figma", "GIMP", "Krita", "Dribbble"],
  },
  {
    number: "06",
    title: "Developer tools",
    description: "Workflow & development",
    skills: ["Git", "GitHub", "Gradle", "Swagger", "Raspberry Pi"],
  },
  {
    number: "07",
    title: "Platforms & ecosystems",
    description: "Games, hardware & more",
    skills: ["Minecraft Java", "Fabric", "Unity", "Unreal Engine", "Epic Games", "Steam", "Riot Games", "Ubisoft", "PlayStation Network", "Xbox", "AMD", "NVIDIA", "Meta", "Uber"],
  },
];

const ServicesSection = () => (
  <section
    id="skills"
    className="relative overflow-hidden rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#F3F2EE] px-5 py-20 text-[#101010] sm:px-8 sm:py-24 md:px-10 md:py-32"
  >
    <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#B600A8]/[0.07] blur-3xl" />
    <div className="relative z-10 mx-auto max-w-6xl">
      <FadeIn delay={0} y={35}>
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B600A8]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#777] sm:text-xs">
                My toolkit / 2026
              </p>
            </div>
            <h2
              className="font-black uppercase leading-[0.82] tracking-[-0.07em]"
              style={{ fontSize: "clamp(3.5rem, 10vw, 8.5rem)" }}
            >
              Tech<br className="sm:hidden" /> stack<span className="text-[#B600A8]">.</span>
            </h2>
          </div>
          <div className="max-w-sm md:pb-2">
            <p className="text-sm leading-relaxed text-[#666] sm:text-base">
              The technologies, tools and platforms I work with, experiment with and keep exploring.
            </p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999]">
              07 categories <span className="mx-2 text-[#B600A8]">/</span> Always learning
            </p>
          </div>
        </div>
      </FadeIn>

      <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
        {SKILL_GROUPS.map((group, index) => (
          <FadeIn
            key={group.number}
            delay={index * 0.045}
            y={24}
            className={group.featured ? "lg:col-span-2" : ""}
          >
            <article className="group relative h-full min-h-[220px] overflow-hidden rounded-[22px] border border-black/[0.07] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B600A8]/30 hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)] sm:p-6">
              <span className="pointer-events-none absolute -right-2 -top-7 select-none text-[100px] font-black leading-none tracking-tighter text-black/[0.035] transition-colors duration-300 group-hover:text-[#B600A8]/[0.08]">
                {group.number}
              </span>
              <div className="relative mb-7 flex items-start justify-between gap-3">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                    {group.description}
                  </p>
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{group.title}</h3>
                </div>
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#B600A8]/20 text-[10px] font-bold text-[#B600A8] transition-all duration-300 group-hover:bg-[#B600A8] group-hover:text-white">
                  ↗
                </span>
              </div>
              <div className="relative flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-black/[0.07] bg-[#F6F6F4] px-3 py-2 text-[11px] font-medium text-[#454545] transition-all duration-200 hover:border-[#B600A8]/30 hover:bg-[#B600A8]/[0.06] hover:text-[#8E0084] sm:text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#B600A8] transition-all duration-300 group-hover:w-full" />
            </article>
          </FadeIn>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-2 border-t border-black/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#858585]">
          Curious by default. Building as I learn.
        </p>
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0]">
          Vedansh Nagar <span className="mx-2 text-[#B600A8]">•</span> Ahmedabad, India
        </p>
      </div>
    </div>
  </section>
);

export default ServicesSection;
