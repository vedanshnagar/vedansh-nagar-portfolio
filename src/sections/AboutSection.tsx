import FadeIn from "../components/FadeIn";
import AnimatedText from "../components/AnimatedText";
import ContactButton from "../components/ContactButton";

const IMG_BASE =
  "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7";

const ABOUT_TEXT =
  "I'm Vedansh, a developer and designer from Ahmedabad, India. I build Minecraft mods with Fabric, write Python and JavaScript, and design with the Adobe Creative Suite. I love web development, API integration and open-source. Let's build something great together!";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="section-anchor relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      {/* Decorative corner images */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute left-[2%] top-[5%] z-0 hidden w-[120px] lg:block lg:w-[180px] xl:left-[4%] xl:w-[210px]"
      >
        <img src={`${IMG_BASE}/moon_icon.11395d36.png`} alt="" className="w-full h-auto" />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute right-[2%] top-[5%] z-0 hidden w-[120px] lg:block lg:w-[180px] xl:right-[4%] xl:w-[210px]"
      >
        <img src={`${IMG_BASE}/lego_icon-1.703bb594.png`} alt="" className="w-full h-auto" />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] z-0 hidden w-[100px] lg:block lg:w-[150px] xl:left-[10%] xl:w-[180px]"
      >
        <img src={`${IMG_BASE}/p59_1.4659672e.png`} alt="" className="w-full h-auto" />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] z-0 hidden w-[130px] lg:block lg:w-[180px] xl:right-[10%] xl:w-[220px]"
      >
        <img src={`${IMG_BASE}/Group_134-1.2e04f3ce.png`} alt="" className="w-full h-auto" />
      </FadeIn>

      {/* Central content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl min-w-0 flex-col items-center gap-8 px-1 text-center sm:gap-10 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.65rem, 11vw, 160px)" }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-20">
          <AnimatedText
            text={ABOUT_TEXT}
            className="w-full max-w-[560px] px-1 text-center font-medium leading-relaxed text-foreground [overflow-wrap:normal] [word-break:normal]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
          />
          <ContactButton />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
