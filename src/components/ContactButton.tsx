interface ContactButtonProps {
  className?: string;
}

const ContactButton = ({ className = "" }: ContactButtonProps) => {
  return (
    <a
      href="mailto:vedu9622@gmail.com"
      className={`inline-block rounded-full text-white font-medium uppercase tracking-widest px-6 py-3 text-center text-[11px] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base transition-transform duration-200 hover:scale-105 ${className}`}
      style={{
        background:
          "linear-gradient(123deg, var(--color-gradient-start) 7%, var(--color-accent) 37%, var(--color-gradient-mid) 72%, var(--color-gradient-end) 100%)",
        boxShadow:
          "0px 4px 4px var(--shadow-accent), 4px 4px 12px var(--color-gradient-shadow) inset",
        outline: "2px solid var(--color-white)",
        outlineOffset: "-3px",
      }}
    >
      Contact Me
    </a>
  );
};

export default ContactButton;
