import FadeIn from "../components/FadeIn";

const GROUPS = [
  { title: "Programming languages", items: ["C", "C#", "C++", "Java", "JavaScript", "TypeScript", "Python", "Kotlin", "Rust", "HTML5", "CSS3"] },
  { title: "Web & frameworks", items: ["React", "Next.js", "Node.js", "Vite", "Tailwind CSS", "Three.js"] },
  { title: "Cloud & platforms", items: ["AWS", "Microsoft Azure", "Google Cloud", "Cloudflare", "Vercel", "Netlify", "Oracle Cloud", "Firebase"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "Supabase", "Firebase"] },
  { title: "Creative tools", items: ["Adobe Photoshop", "Adobe Illustrator", "After Effects", "Premiere Pro", "Lightroom", "Adobe Fonts", "Canva", "Figma", "GIMP", "Krita"] },
  { title: "Development & other tools", items: ["Git", "GitHub", "Gradle", "Swagger", "Raspberry Pi"] },
  { title: "Creative platforms & ecosystem", items: ["Dribbble", "Meta", "Adobe", "Minecraft Java", "Fabric", "Epic Games", "Steam", "PlayStation Network", "Xbox", "Riot Games", "Ubisoft", "Unreal Engine", "Unity", "AMD", "NVIDIA", "Uber"] },
];

const SkillsSection = () => (
  <section id="skills" className="bg-[#F1F2F0] text-[#101113] rounded-t-[36px] sm:rounded-t-[52px] px-5 sm:px-8 md:px-10 py-20 sm:py-28">
    <div className="max-w-6xl mx-auto">
      <FadeIn delay={0} y={35}>
        <p className="text-[#62666B] uppercase tracking-[0.28em] text-xs sm:text-sm mb-5 text-center">Tools I work with and explore</p>
        <h2 className="font-black uppercase text-center leading-[0.9] tracking-tight mb-14 sm:mb-20" style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}>
          Tech stack<span className="text-[#B600A8]">.</span>
        </h2>
      </FadeIn>
      <div className="grid md:grid-cols-2 gap-x-12">
        {GROUPS.map((group, i) => (
          <FadeIn key={group.title} delay={i * 0.05} y={22}>
            <div className="py-7 border-t border-black/15">
              <h3 className="text-sm sm:text-base font-semibold uppercase tracking-[0.13em] mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="px-3 py-2 rounded-full border border-black/15 text-sm text-[#34383D] bg-white/70">{item}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
      <p className="text-center text-xs text-[#74787D] mt-8">A broad snapshot of technologies and creative tools I've used, tried or explored.</p>
    </div>
  </section>
);

export default SkillsSection;
