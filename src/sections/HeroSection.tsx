import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import avatar from "../assets/avatar.png";
import FadeIn from "../components/FadeIn";
import Magnet from "../components/Magnet";
import ContactButton from "../components/ContactButton";

const NAV_LINKS = [
  { label: "Home", id: "top" },
  { label: "Resume", id: "resume" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const HeroSection = () => {
  const [activeSection, setActiveSection] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = [...new Set(NAV_LINKS.map((link) => link.id))]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuContainerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const linkClass = (id: string) =>
    `rounded-full px-3 py-2 text-[10px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 sm:px-3 sm:text-xs xl:px-4 xl:text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${
      activeSection === id
        ? "bg-foreground/10 text-foreground"
        : "text-muted-light hover:bg-foreground/10 hover:text-foreground"
    }`;

  return (
    <section id="top" className="section-anchor relative flex min-h-[100svh] flex-col overflow-x-clip pb-2">
      <FadeIn delay={0} y={-20} as="nav" className="fixed inset-x-0 top-0 z-50 px-2 sm:px-3 md:px-5 xl:px-8" style={{ paddingTop: "calc(1rem + env(safe-area-inset-top))", paddingLeft: "calc(1rem + env(safe-area-inset-left))", paddingRight: "calc(1rem + env(safe-area-inset-right))" }}>
        <div ref={menuContainerRef} className="mx-auto w-full max-w-none">
        <div className="flex w-full items-center justify-between gap-2 rounded-full border border-foreground/10 bg-background/90 px-3 py-2.5 shadow-nav backdrop-blur-xl sm:px-5 sm:py-3 md:px-7">
          <a href="#top" onClick={closeMenu} aria-label="Vedansh Nagar home" aria-current={activeSection === "top" ? "page" : undefined} className={`group flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${activeSection === "top" ? "text-foreground" : ""}`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/20 text-xs font-bold text-foreground transition-colors group-hover:border-accent">VN</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.12em] text-foreground sm:block sm:text-sm">Vedansh Nagar</span>
          </a>
          <div className="hidden min-w-0 flex-1 items-center justify-end gap-1 lg:flex lg:gap-1.5 xl:gap-2">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className={linkClass(link.id)} aria-current={activeSection === link.id ? "location" : undefined}>{link.label}</a>
            ))}
          </div>
          <button ref={toggleRef} type="button" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
        <div id="mobile-navigation" className={`mx-auto mt-2 w-full overflow-hidden rounded-2xl border border-foreground/10 bg-background/95 p-2 shadow-nav backdrop-blur-md transition-all duration-200 motion-reduce:transition-none lg:hidden ${menuOpen ? "pointer-events-auto visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"}`} aria-hidden={!menuOpen}>
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu} className={`block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.08em] ${activeSection === link.id ? "bg-foreground/10 text-foreground" : "text-muted-light hover:bg-foreground/10 hover:text-foreground"}`}>{link.label}</a>
          ))}
        </div>
        </div>
      </FadeIn>

      <div className="w-full overflow-hidden px-3 pt-24 sm:px-5 sm:pt-28">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading mx-auto mt-4 w-full max-w-full break-words px-1 text-center text-[clamp(1.65rem,8.2vw,8rem)] font-black uppercase leading-[0.98] tracking-[-0.055em] sm:mt-4 sm:px-2 md:-mt-5">Hi, i&apos;m vedansh</h1>
        </FadeIn>
      </div>

      <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out" className="absolute left-1/2 top-[57%] z-10 h-[clamp(260px,48svh,380px)] w-[clamp(210px,68vw,280px)] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:h-auto sm:max-h-none sm:w-[min(34vw,300px)] sm:translate-y-0 lg:w-[340px]">
        <FadeIn delay={0.6} y={30} className="flex h-full w-full items-end justify-center">
          <img src={avatar} alt="Vedansh portrait" className="pointer-events-none h-full w-full select-none object-contain object-bottom sm:h-auto" draggable={false} />
        </FadeIn>
      </Magnet>

      <div className="relative z-20 mt-auto flex flex-col items-center gap-3 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-center sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-8 sm:pb-[calc(2rem+env(safe-area-inset-bottom))] sm:text-left md:px-10 md:pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[250px] text-xs font-light uppercase leading-snug tracking-wide text-foreground sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}>a developer, game modder and designer crafting clean, creative projects</p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
