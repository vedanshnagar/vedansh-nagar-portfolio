import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import FadeIn from "../components/FadeIn";
import { techStack } from "../data/techStack";

const ServicesSection = () => {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const totalTechnologies = useMemo(
    () => techStack.reduce((total, category) => total + category.technologies.length, 0),
    [],
  );
  const matchingTechnologies = useMemo(
    () => techStack.reduce(
      (total, category) => total + category.technologies.filter((technology) => technology.toLowerCase().includes(normalizedQuery)).length,
      0,
    ),
    [normalizedQuery],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && query) setQuery("");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [query]);

  return (
    <section id="skills" className="section-anchor relative overflow-hidden rounded-t-[28px] bg-background px-4 py-16 text-foreground sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <div className="relative z-10 mx-auto w-full max-w-6xl min-w-0">
        <FadeIn delay={0} y={35}>
          <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-light sm:text-xs">My toolkit</p>
              </div>
              <h2 className="hero-heading font-black uppercase leading-[0.88] tracking-tight" style={{ fontSize: "clamp(2.75rem, 9.5vw, 8.5rem)" }}>
                Tech stack<span className="text-accent">.</span>
              </h2>
            </div>
            <div className="max-w-sm md:pb-2">
              <p className="text-sm leading-relaxed text-muted-light sm:text-base">A growing collection of technologies, tools and platforms I use and explore.</p>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-light">07 categories <span className="mx-2 text-accent">/</span> Always learning</p>
            </div>
          </div>
        </FadeIn>

        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-md">
            <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-light" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search technologies..."
              aria-label="Search technologies"
              className="h-12 w-full rounded-xl border border-foreground/20 bg-background py-3 pl-11 pr-11 text-sm text-foreground outline-none transition-colors placeholder:text-muted-light focus:border-accent focus:ring-1 focus:ring-accent"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-light transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent">
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </label>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-light" aria-live="polite">
            {matchingTechnologies} of {totalTechnologies} technologies
          </p>
        </div>

        {matchingTechnologies === 0 ? (
          <div className="rounded-2xl border border-foreground/15 bg-background px-6 py-12 text-center">
            <p className="text-base font-semibold text-foreground">No matching technologies</p>
            <p className="mt-2 text-sm text-muted-light">Try another name or press Esc to clear your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {techStack.map((category, index) => (
              <FadeIn key={category.id} delay={index * 0.04} y={24}>
                <article className="group relative h-full min-h-[190px] overflow-hidden rounded-2xl border border-foreground/15 bg-foreground/5 p-5 transition-colors duration-300 hover:border-foreground/30 sm:p-6">
                  <div className="mb-7">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-light">{category.description}</p>
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.technologies.map((technology) => {
                      const matches = !normalizedQuery || technology.toLowerCase().includes(normalizedQuery);
                      return (
                        <span key={technology} className={`rounded-lg border px-3 py-2 text-[11px] font-medium transition-colors sm:text-xs ${matches ? normalizedQuery ? "border-accent bg-accent/15 text-foreground" : "border-foreground/15 bg-foreground/10 text-foreground" : "border-foreground/10 bg-background text-muted-light opacity-35"}`}>
                          {technology}
                        </span>
                      );
                    })}
                  </div>
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-300 group-hover:w-full motion-reduce:transition-none" />
                </article>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
