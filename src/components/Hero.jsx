import { personalInfo } from "../data/portfolio";
import { images } from "../data/images";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Mail, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #4A0E0E 0%, #300707 40%, #1A0404 80%, #0f0202 100%)",
      }}
    >
      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative ambient glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-burgundy-600/8 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-burgundy-500/6 blur-[100px]" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-28 lg:py-16">
        {/* Top tagline */}
        <div className="hero-fade-up hero-fade-up-1 mb-12 lg:mb-16">
          <p className="text-[10px] sm:text-xs font-medium tracking-[0.35em] uppercase text-cream-400/60">
            Creating solutions that
          </p>
          <p className="text-[10px] sm:text-xs font-medium tracking-[0.35em] uppercase">
            <span className="text-cream-200">Connect, Scale</span>
            <br className="sm:hidden" />
            <span className="text-cream-200"> & Innovate.</span>
          </p>
        </div>

        {/* Three-column hero layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 items-end">
          {/* LEFT column */}
          <div className="flex flex-col justify-end order-2 lg:order-1">
            {/* Big serif first name */}
            <h1 className="hero-fade-up hero-fade-up-2 font-serif text-[4.5rem] sm:text-[6rem] lg:text-[7rem] xl:text-[8.5rem] font-bold text-cream-50 leading-[0.85] tracking-tight">
              {personalInfo.firstName.split("").slice(0, 4).join("")}
              <span className="text-burgundy-300">
                {personalInfo.firstName.split("").slice(4).join("")}
              </span>
            </h1>

            {/* Roles */}
            <div className="hero-fade-up hero-fade-up-3 mt-6 mb-8">
              <p className="text-[10px] sm:text-xs font-medium tracking-[0.25em] uppercase text-cream-300/70 leading-relaxed">
                Software Engineer
                <br />
                Full-Stack Developer
                <br />
                AI/ML Enthusiast
              </p>
            </div>

            {/* CTA button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hero-fade-up hero-fade-up-4 group inline-flex items-center gap-3 px-7 py-3.5 border border-cream-300/40 text-cream-100 font-medium text-xs uppercase tracking-[0.25em] rounded-sm hover:bg-cream-100 hover:text-burgundy-900 transition-all duration-500 w-fit"
            >
              Work With Me
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </a>
          </div>

          {/* CENTER column — arch-framed portrait */}
          <div className="order-1 lg:order-2 flex justify-center hero-image-reveal">
            <div className="relative">
              {/* Arch border */}
              <div
                className="absolute -inset-3 sm:-inset-4 border border-cream-300/15 pointer-events-none"
                style={{
                  borderRadius: "50% 50% 4px 4px / 35% 35% 4px 4px",
                }}
              />
              {/* Inner glow line */}
              <div
                className="absolute -inset-1.5 sm:-inset-2 pointer-events-none"
                style={{
                  borderRadius: "50% 50% 4px 4px / 35% 35% 4px 4px",
                  border: "1px solid rgba(237, 229, 219, 0.06)",
                }}
              />
              {/* Image container */}
              <div
                className="relative w-64 sm:w-72 lg:w-[300px] xl:w-[340px] aspect-[3/4] overflow-hidden"
                style={{
                  borderRadius: "50% 50% 4px 4px / 35% 35% 4px 4px",
                }}
              >
                <img
                  src={images.hero}
                  alt={`${personalInfo.name} — ${personalInfo.title}`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0404] via-transparent to-transparent opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1A0404]/30 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* RIGHT column */}
          <div className="flex flex-col justify-between order-3 lg:min-h-[400px]">
            {/* Quote block */}
            <div className="hero-fade-up hero-fade-up-2 mb-auto">
              {/* Decorative quote mark */}
              <span
                className="font-serif text-5xl text-cream-300/20 leading-none block mb-2"
                aria-hidden="true"
              >
                &ldquo;&ldquo;
              </span>
              <p className="text-[10px] sm:text-xs font-medium tracking-[0.3em] uppercase text-cream-400/60 leading-relaxed">
                Clean Code.
                <br />
                Real Impact.
                <br />
                <span className="text-cream-200">Scalable Systems.</span>
              </p>
            </div>

            {/* Big serif last name */}
            <div className="hero-fade-up hero-fade-up-3">
              <h2 className="font-serif text-[4.5rem] sm:text-[6rem] lg:text-[7rem] xl:text-[8.5rem] font-bold text-cream-50 leading-[0.85] tracking-tight text-right lg:text-right">
                {personalInfo.lastName.split("").slice(0, 2).join("")}
                <span className="text-burgundy-300">
                  {personalInfo.lastName.split("").slice(2).join("")}
                </span>
              </h2>

              {/* Script-style subtitle */}
              <p
                className="hero-fade-up hero-fade-up-4 text-right mt-2 text-cream-300/50 italic text-lg sm:text-xl tracking-wide"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                by {personalInfo.firstName}
              </p>
            </div>

            {/* Social icons */}
            <div className="hero-fade-up hero-fade-up-5 flex items-center gap-4 mt-8 justify-end">
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.3em] uppercase text-cream-400/50 mr-2">
                Let&apos;s Connect
              </span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-cream-300/20 text-cream-400 flex items-center justify-center hover:bg-cream-100 hover:text-burgundy-900 hover:border-cream-100 transition-all duration-400"
              >
                <GithubIcon size={15} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-cream-300/20 text-cream-400 flex items-center justify-center hover:bg-cream-100 hover:text-burgundy-900 hover:border-cream-100 transition-all duration-400"
              >
                <LinkedinIcon size={15} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-full border border-cream-300/20 text-cream-400 flex items-center justify-center hover:bg-cream-100 hover:text-burgundy-900 hover:border-cream-100 transition-all duration-400"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Availability badge — bottom center */}
        <div className="hero-fade-up hero-fade-up-5 flex justify-center mt-14 lg:mt-16">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-burgundy-500/30 bg-burgundy-900/30 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-cream-300/80">
              {personalInfo.availability}
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hero-fade-up hero-fade-up-5">
        <div className="w-5 h-9 rounded-full border border-cream-400/20 flex justify-center pt-2">
          <div className="w-0.5 h-2 rounded-full bg-cream-300/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
