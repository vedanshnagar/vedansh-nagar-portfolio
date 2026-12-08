import FadeIn from "../components/FadeIn";
import SocialLink from "../components/SocialLink";
import ContactButton from "../components/ContactButton";

const ContactSection = () => (
  <section
    id="contact"
    className="section-anchor relative z-10 -mt-8 flex w-full flex-col items-center gap-7 rounded-t-[28px] bg-background px-4 pb-14 pt-14 text-center sm:-mt-12 sm:gap-10 sm:rounded-t-[50px] sm:px-8 sm:pb-20 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
  >
    <FadeIn delay={0} y={40}>
      <h2
        className="hero-heading font-black uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(2.65rem, 11vw, 160px)" }}
      >
        Contact me
      </h2>
    </FadeIn>
    <FadeIn delay={0.1} y={30}>
      <a
        href="mailto:vedu9622@gmail.com"
        className="max-w-full font-medium text-foreground transition-opacity hover:opacity-70 [overflow-wrap:anywhere]"
        style={{ fontSize: "clamp(1.1rem, 3vw, 2.2rem)" }}
      >
        vedu9622@gmail.com
      </a>
    </FadeIn>
    <FadeIn delay={0.2} y={30}>
      <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:gap-4">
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
