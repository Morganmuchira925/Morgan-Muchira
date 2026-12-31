import { ArrowDown } from "lucide-react";
import HeroPic from "/HeroPic.jpg"; // Ensure this path is correct

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-20"
    >
      <div className="container max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 z-10">
        {/* Text Content */}
        <div className="text-center md:text-left space-y-6 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              Morgan
            </span>
            <span className="text-gradient opacity-0 animate-fade-in-delay-2">
              {" "}
              Muchira
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground opacity-0 animate-fade-in-delay-3">
            I create stunning websites with modern technologies.
            Specializing in full-stack development, I build interfaces that are
            both beautiful and functional.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4 flex flex-wrap justify-center md:justify-start gap-4">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-2 rounded-full border border-border bg-card/50 text-foreground font-medium hover:border-primary hover:text-primary transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Profile Picture */}
        <div className="relative order-first md:order-last w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 shrink-0 rounded-full overflow-hidden border-4 border-primary/25 ring-8 ring-primary/10 shadow-xl opacity-0 animate-fade-in-delay-2">
          <img
            src={HeroPic}
            alt="Morgan Muchira"
            width={320}
            height={320}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <span className="text-xs uppercase tracking-widest mb-1.5">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </a>
    </section>
  );
};