import { ArrowUpRight, Code2, Github, Instagram, Linkedin, Mail, MessageCircle, Palette, Radio } from "lucide-react";
import FadeIn from "../components/FadeIn";

const LINKS = [
  { label: "GitHub", handle: "@vedanshnagar", href: "https://github.com/vedanshnagar", Icon: Github },
  { label: "Instagram", handle: "@nagarvedansh.07", href: "https://www.instagram.com/nagarvedansh.07/", Icon: Instagram },
  { label: "LinkedIn", handle: "Vedansh Nagar", href: "https://www.linkedin.com/in/nagar-vedansh-a4b612377/", Icon: Linkedin },
  { label: "Reddit", handle: "u/Vedansh_Nagar07", href: "https://www.reddit.com/user/Vedansh_Nagar07/", Icon: MessageCircle },
  { label: "CodePen", handle: "vedanshnagar", href: "https://codepen.io/vedanshnagar", Icon: Code2 },
  { label: "Discord", handle: "Blaze's Den", href: "https://dc.gg/blazeden", Icon: Radio },
  { label: "CurseForge", handle: "Blaze", href: "https://www.curseforge.com/members/blaze_og/projects", Icon: Palette },
];

const ContactSection = () => (
  <section id="contact" className="relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-24 sm:pt-32 pb-20">
    <div className="max-w-6xl mx-auto">
      <FadeIn delay={0} y={35}>
        <p className="text-[#A8B5C0] uppercase tracking-[0.28em] text-xs sm:text-sm mb-5 text-center">Have an idea or want to connect?</p>
        <h2 className="hero-heading font-black uppercase leading-[0.9] tracking-tight text-center mb-8" style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}>
          Let's talk<span className="text-[#B600A8]">.</span>
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={25}>
        <a href="mailto:vedu9622@gmail.com" className="flex items-center justify-center gap-3 text-[#F2F5F7] text-lg sm:text-2xl md:text-3xl font-medium hover:text-[#D7E2EA]/70 transition-colors">
          <Mail size={22} /> vedu9622@gmail.com <ArrowUpRight size={20} />
        </a>
      </FadeIn>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-14">
        {LINKS.map(({ label, handle, href, Icon }, i) => (
          <FadeIn key={label} delay={i * 0.04} y={18}>
            <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-white/15 p-4 sm:p-5 text-[#D7E2EA] hover:bg-white/[0.06] hover:border-white/30 transition-all">
              <Icon size={21} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{label}</span>
                <span className="block text-xs text-[#9AA6B2] truncate">{handle}</span>
              </span>
              <ArrowUpRight size={16} className="text-[#9AA6B2]" />
            </a>
          </FadeIn>
        ))}
      </div>
      <FadeIn delay={0.2} y={20}>
        <div className="flex justify-center mt-10">
          <a href="https://vedansh-nagar-portfolio.vercel.app" target="_blank" rel="noreferrer" className="text-sm text-[#9AA6B2] hover:text-white transition-colors">vedansh-nagar-portfolio.vercel.app</a>
        </div>
      </FadeIn>
    </div>
  </section>
);

export default ContactSection;
