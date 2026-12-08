import avatar from "../assets/avatar.png";
import FadeIn from "../components/FadeIn";
import Magnet from "../components/Magnet";
import ContactButton from "../components/ContactButton";

const NAV_LINKS = ["Resume", "About", "Skills", "Contact"];

const HeroSection = () => {
  return (
    <section
      className="h-screen flex flex-col relative"
      style={{ overflowX: "clip" }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav">
        <div className="w-full px-4 sm:px-6 md:px-10 pt-5 sm:pt-7">
          <div className="mx-auto max-w-6xl flex items-center justify-between gap-4 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.045] backdrop-blur-md px-4 sm:px-6 py-3 sm:py-3.5 shadow-[0_8px_35px_rgba(0,0,0,0.12)]">
            <a
              href="#top"
              aria-label="Vedansh Nagar home"
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs font-bold text-[#D7E2EA] group-hover:border-[#B600A8] group-hover:text-white transition-colors">
                VN
              </span>
              <span className="hidden sm:block text-[#D7E2EA] text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase">
                Vedansh Nagar
              </span>
            </a>
            <div className="flex items-center justify-end gap-1 sm:gap-2 md:gap-3">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="relative rounded-full px-2.5 sm:px-3.5 py-2 text-[10px] sm:text-xs md:text-sm text-[#B9C4CC] font-medium uppercase tracking-[0.08em] hover:text-white hover:bg-white/10 transition-all duration-200 whitespace-nowrap"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Hero Heading */}
      <div className="overflow-hidden w-full" id="top">
        <FadeIn delay={0.15} y={40} as="div" className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[11vw] sm:text-[12vw] md:text-[11.5vw] lg:text-[12vw] mt-6 sm:mt-4 md:-mt-5">
            Hi, i&apos;m vedansh
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait */}
      <Magnet
        padding={150}
        strength={3}
        activeTransition="transform 0.3s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px]"
      >
        <FadeIn delay={0.6} y={30}>
          <img
            src={avatar}
            alt="Vedansh portrait"
            className="w-full h-auto select-none pointer-events-none"
            draggable={false}
          />
        </FadeIn>
      </Magnet>

      {/* Bottom bar */}
      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 mt-auto relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            a developer, game modder and designer crafting clean, creative projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
