import FadeIn from "../components/FadeIn";
import SocialLink from "../components/SocialLink";
import ContactButton from "../components/ContactButton";

const ContactSection = () => (
  <section
    id="contact"
    className="section-anchor relative z-10 -mt-8 flex w-full flex-col items-center gap-8 rounded-t-[32px] bg-background px-5 pb-16 pt-16 text-center sm:-mt-12 sm:gap-10 sm:rounded-t-[50px] sm:px-8 sm:pb-20 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
  >
    <FadeIn delay={0} y={40}>
      <h2
        className="hero-heading font-black uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
      >
        Contact me
      </h2>
    </FadeIn>
    <FadeIn delay={0.1} y={30}>
      <a
        href="mailto:vedu9622@gmail.com"
        className="text-foreground font-medium break-words hover:opacity-70 transition-opacity"
        style={{ fontSize: "clamp(1.1rem, 3vw, 2.2rem)" }}
      >
        vedu9622@gmail.com
      </a>
    </FadeIn>
    <FadeIn delay={0.2} y={30}>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <SocialLink platform="github" href="https://github.com/vedanshnagar" label="GitHub" />
        <SocialLink
          platform="linkedin"
          href="https://linkedin.com/in/nagar-vedansh-a4b612377"
          label="LinkedIn"
        />
      </div>
    </FadeIn>
    <FadeIn delay={0.3} y={30}>
      <ContactButton />
    </FadeIn>
  </section>
);
export default ContactSection;
