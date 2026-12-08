import FadeIn from "../components/FadeIn";

const ABOUT_TEXT =
  "I'm Vedansh Nagar, a student, developer, Minecraft modder and texture-pack creator from Ahmedabad, India. I enjoy learning how software works, building useful web experiences, experimenting with Minecraft Java and Fabric, and turning ideas into real projects. I also work on visual design and video editing, and enjoy building and managing online communities.";

const FOCUS = [
  { title: "Build", detail: "Web projects, experiments and software ideas." },
  { title: "Create", detail: "Minecraft mods, modpacks and competitive texture packs." },
  { title: "Design", detail: "Graphics, visual assets and video edits." },
  { title: "Connect", detail: "Discord communities and collaborative projects." },
];

const AboutSection = () => (
  <section id="about" className="relative px-5 sm:px-8 md:px-10 py-24 sm:py-32 overflow-hidden">
    <div className="max-w-6xl mx-auto">
      <FadeIn delay={0} y={35}>
        <p className="text-[#A8B5C0] uppercase tracking-[0.28em] text-xs sm:text-sm mb-5">A little introduction</p>
        <h2 className="hero-heading font-black uppercase leading-[0.9] tracking-tight mb-10" style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}>
          About me<span className="text-[#B600A8]">.</span>
        </h2>
      </FadeIn>
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-start">
        <FadeIn delay={0.1} y={25}>
          <p className="text-[#D7E2EA] text-lg sm:text-xl md:text-2xl leading-relaxed">{ABOUT_TEXT}</p>
          <p className="text-[#9AA6B2] mt-6 leading-relaxed max-w-xl">
            My approach is simple: stay curious, keep experimenting, and learn by making things. I'm always exploring a new tool, improving an existing project or thinking up the next idea.
          </p>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-3">
          {FOCUS.map((item, i) => (
            <FadeIn key={item.title} delay={0.12 + i * 0.07} y={20}>
              <article className="h-full border border-white/15 rounded-2xl p-5 sm:p-6 bg-white/[0.035] hover:bg-white/[0.07] transition-colors">
                <span className="text-[#B600A8] text-xs tracking-[0.2em]">0{i + 1}</span>
                <h3 className="text-[#F2F5F7] text-xl font-semibold mt-5">{item.title}</h3>
                <p className="text-[#9AA6B2] text-sm leading-relaxed mt-2">{item.detail}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
