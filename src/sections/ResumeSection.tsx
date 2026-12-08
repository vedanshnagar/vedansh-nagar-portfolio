import FadeIn from "../components/FadeIn";

const RESUME_URL = "/Vedansh_Nagar_Resume.pdf";

const btn =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-center text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-105 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base";

const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  const res = await fetch(RESUME_URL);
  const blob = await res.blob();
  const url = URL.createObjectURL(new Blob([blob], { type: "application/octet-stream" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "Vedansh_Nagar_Resume.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

const ResumeSection = () => (
  <section
    id="resume"
    className="section-anchor relative flex w-full flex-col items-center justify-center gap-7 px-4 pb-12 pt-24 text-center sm:gap-10 sm:px-8 sm:pb-16 sm:pt-32 md:gap-14 md:px-10 md:pt-40"
  >
    <FadeIn delay={0} y={40}>
      <h2
        className="hero-heading font-black uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(2.65rem, 11vw, 160px)" }}
      >
        Resume
      </h2>
    </FadeIn>
    <FadeIn delay={0.1} y={30}>
      <p
        className="w-full max-w-[620px] px-1 text-foreground font-medium leading-relaxed"
        style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
      >
        Education, experience, projects, skills and certifications, all in one page.
      </p>
    </FadeIn>
    <FadeIn delay={0.2} y={30}>
      <div className="flex w-full max-w-xl flex-col flex-wrap items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4 md:gap-6">
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} w-full text-center sm:w-auto`}
          style={{
            background:
              "linear-gradient(123deg, var(--color-gradient-start) 7%, var(--color-accent) 37%, var(--color-gradient-mid) 72%, var(--color-gradient-end) 100%)",
            boxShadow: "0px 4px 4px var(--shadow-accent), 4px 4px 12px var(--color-gradient-shadow) inset",
            outline: "2px solid var(--color-white)",
            outlineOffset: "-3px",
          }}
        >
          View Resume
        </a>
        <a
          href={RESUME_URL}
          download="Vedansh_Nagar_Resume.pdf"
          onClick={handleDownload}
          className={`${btn} w-full border-2 border-foreground text-center !text-foreground hover:bg-foreground/10 sm:w-auto`}
        >
          Download Resume
        </a>
      </div>
    </FadeIn>
  </section>
);

export default ResumeSection;
