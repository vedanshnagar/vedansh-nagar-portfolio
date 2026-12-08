import FadeIn from "../components/FadeIn";

const SKILL_GROUPS = [
  {
    number: "01",
    title: "Languages",
    subtitle: "The building blocks",
    skills: ["C", "C#", "C++", "HTML5", "CSS3", "Java", "JavaScript", "Kotlin", "Python", "Rust", "TypeScript"],
  },
  {
    number: "02",
    title: "Web development",
    subtitle: "Frameworks & runtime",
    skills: ["React", "Next.js", "Node.js", "Tailwind CSS", "Three.js", "Vite"],
  },
  {
    number: "03",
    title: "Cloud & platforms",
    subtitle: "Deploy and build",
    skills: ["AWS", "Azure", "Cloudflare", "Firebase", "Google Cloud", "Vercel", "Netlify", "Oracle Cloud"],
  },
  {
    number: "04",
    title: "Databases",
    subtitle: "Data & backend services",
    skills: ["MongoDB", "MySQL", "Supabase", "Firebase"],
  },
  {
    number: "05",
    title: "Creative tools",
    subtitle: "Design & production",
    skills: ["Adobe Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Lightroom", "Adobe Fonts", "Canva", "Figma", "GIMP", "Krita", "Dribbble"],
  },
  {
    number: "06",
    title: "Developer tools",
    subtitle: "Workflow & utilities",
    skills: ["Git", "GitHub", "Gradle", "Swagger", "Raspberry Pi"],
  },
  {
    number: "07",
    title: "Other interests",
    subtitle: "Games, engines & ecosystems",
    skills: ["Minecraft Java", "Fabric", "Unity", "Unreal Engine", "Epic Games", "Steam", "Riot Games", "Ubisoft", "PlayStation", "Xbox", "AMD", "NVIDIA", "Meta", "Uber"],
  },
];

const ServicesSection = () => (
  <section
    id="skills"
    className="relative bg-[#F4F4F1] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 overflow-hidden"
  >
    <div className="max-w-6xl mx-auto relative z-10">
      <FadeIn delay={0} y={35}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12 sm:mb-16">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs sm:text-sm text-[#777] mb-4">Tools I use & explore</p>
            <h2
              className="font-black uppercase leading-[0.88] tracking-tight"
              style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}
            >
              Tech stack<span className="text-[#B600A8]">.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm sm:text-base leading-relaxed text-[#686868] md:pb-2">
            A growing toolkit for building, creating and experimenting across code and design.
          </p>
        </div>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {SKILL_GROUPS.map((group, index) => (
          <FadeIn key={group.number} delay={index * 0.055} y={24}>
            <article className="group h-full min-h-[220px] rounded-2xl border border-black/10 bg-white/80 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B600A8]/40 hover:shadow-[0_16px_45px_rgba(12,12,12,0.08)]">
              <div className="flex items-start justify-between gap-4 mb-7">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#999]">{group.subtitle}</p>
                  <h3 className="text-xl sm:text-2xl font-semibold mt-2">{group.title}</h3>
                </div>
                <span className="text-xs font-semibold tracking-widest text-[#B600A8] border border-[#B600A8]/25 rounded-full px-2.5 py-1">
                  {group.number}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-black/10 bg-[#F4F4F1] px-3 py-1.5 text-xs sm:text-[13px] text-[#414141] transition-colors duration-200 group-hover:border-black/15 group-hover:bg-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
      <p className="text-[11px] sm:text-xs text-[#858585] mt-7 text-center">
        Technologies and creative platforms listed from my GitHub profile.
      </p>
    </div>
  </section>
);

export default ServicesSection;
