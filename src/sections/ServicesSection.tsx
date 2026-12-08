import FadeIn from "../components/FadeIn";
import { skillGroups } from "../data/skills";

const ServicesSection = () => (
  <section id="skills" className="section-anchor relative overflow-hidden rounded-t-[40px] bg-surface px-5 py-20 text-ink sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
    <div className="relative z-10 mx-auto max-w-6xl">
      <FadeIn delay={0} y={35}>
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted sm:text-xs">My toolkit</p>
            </div>
            <h2 className="font-black uppercase leading-[0.88] tracking-tight" style={{ fontSize: "clamp(3.5rem, 10vw, 8.5rem)" }}>
              Tech stack<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="max-w-sm md:pb-2">
            <p className="text-sm leading-relaxed text-muted sm:text-base">A growing collection of technologies, tools and platforms I use and explore.</p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{String(skillGroups.length).padStart(2, "0")} categories <span className="mx-2 text-accent">/</span> Always learning</p>
          </div>
        </div>
      </FadeIn>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
        {skillGroups.map((group, index) => (
          <FadeIn key={group.id} delay={index * 0.04} y={24}>
            <article className="group relative h-full min-h-[210px] overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
              <div className="mb-7 flex items-start justify-between gap-3">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{group.description}</p>
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{group.title}</h3>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/30 text-[10px] font-bold text-accent" aria-hidden="true">↗</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-lg border border-ink/10 bg-surface px-3 py-2 text-[11px] font-medium text-ink sm:text-xs">{skill}</span>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent transition-all duration-300 group-hover:w-full motion-reduce:transition-none" />
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
