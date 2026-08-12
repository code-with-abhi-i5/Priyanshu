import { personalInfo, stats } from "../data/portfolio";
import { images } from "../data/images";
import { useScrollReveal, useCounter } from "../hooks/useScrollReveal";
import { ArrowUpRight, Code2, Video, Users, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";

/* ── tiny sparkle SVG ── */
function Sparkle({ className = "", size = 12 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  );
}

/* ── rotating circular text badge ── */
function CircularBadge() {
  const rotateRef = useRef(null);

  useEffect(() => {
    let frame;
    let angle = 0;
    const spin = () => {
      angle += 0.3;
      if (rotateRef.current) {
        rotateRef.current.style.transform = `rotate(${angle}deg)`;
      }
      frame = requestAnimationFrame(spin);
    };
    frame = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32">
      {/* Rotating text */}
      <svg
        ref={rotateRef}
        viewBox="0 0 200 200"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id="aboutCirclePath"
            d="M 100,100 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
          />
        </defs>
        <text
          fill="var(--color-gold-400)"
          fontSize="14"
          fontWeight="500"
          letterSpacing="5"
          fontFamily="Inter, system-ui, sans-serif"
          textTransform="uppercase"
        >
          <textPath href="#aboutCirclePath">
            INNOVATIVE CODE • REAL IMPACT •{" "}
          </textPath>
        </text>
      </svg>
      {/* Center star */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Sparkle size={20} className="text-gold-400" />
      </div>
    </div>
  );
}

/* ── stat counter card ── */
function StatCard({ icon, value, suffix, label, delay }) {
  const counterRef = useCounter(value);
  return (
    <div
      className={`reveal stagger-${delay} flex flex-col items-center text-center px-3 py-5 border-r border-gold-400/15 last:border-r-0`}
    >
      <div className="text-gold-400 mb-2">{icon}</div>
      <div className="flex items-baseline gap-0.5">
        <span
          ref={counterRef}
          className="font-serif text-2xl sm:text-3xl font-bold text-cream-50"
        >
          0
        </span>
        {suffix && (
          <span className="font-serif text-xl sm:text-2xl font-bold text-cream-50">
            {suffix}
          </span>
        )}
      </div>
      <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.2em] uppercase text-cream-400/60 mt-1.5 leading-tight">
        {label}
      </span>
    </div>
  );
}

export default function About() {
  const ref = useScrollReveal();

  const statIcons = [
    <Sparkle key="s" size={16} className="text-gold-400" />,
    <Code2 key="c" size={16} />,
    <Users key="u" size={16} />,
    <TrendingUp key="t" size={16} />,
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 60% 40%, #4A0E0E 0%, #300707 35%, #1A0404 70%, #0f0202 100%)",
      }}
    >
      {/* Giant faint background initials */}
      <div
        className="absolute -right-10 top-1/2 -translate-y-1/2 font-serif text-[22rem] sm:text-[28rem] lg:text-[34rem] font-bold leading-none text-cream-50/[0.018] pointer-events-none select-none hidden md:block"
        aria-hidden="true"
      >
        PG
      </div>

      {/* Decorative sparkles scattered around */}
      <Sparkle
        size={8}
        className="absolute top-[15%] right-[25%] text-gold-400/30 animate-pulse"
      />
      <Sparkle
        size={6}
        className="absolute top-[60%] right-[35%] text-gold-400/20 animate-pulse"
      />
      <Sparkle
        size={10}
        className="absolute bottom-[20%] left-[45%] text-gold-400/25 animate-pulse"
      />
      <Sparkle
        size={5}
        className="absolute top-[30%] left-[52%] text-gold-400/20 animate-pulse"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-14 lg:gap-20 items-center">
          {/* ── LEFT: Portrait with gold frame ── */}
          <div className="reveal-left relative flex justify-center">
            {/* Circular rotating badge — top right of image */}
            <div className="absolute -top-8 right-0 sm:-top-6 sm:right-4 lg:-top-8 lg:-right-4 z-20">
              <CircularBadge />
            </div>

            <div className="relative w-full max-w-[420px]">
              {/* Gold border frame */}
              <div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                  border: "1px solid var(--color-gold-400)",
                  opacity: 0.35,
                  transform: "translate(12px, 12px)",
                  borderRadius: "0.75rem",
                }}
              />

              {/* Main image */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <img
                  src={images.about}
                  alt={`${personalInfo.name}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Dark gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0404] via-[#1A0404]/20 to-transparent opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1A0404]/30" />
              </div>

              {/* Floating role badge at bottom */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-10">
                <div
                  className="px-6 py-3 rounded-full border border-cream-300/20 backdrop-blur-md text-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(26,4,4,0.85), rgba(74,14,14,0.75))",
                  }}
                >
                  <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-cream-100 whitespace-nowrap">
                    SDE &amp; Full-Stack
                    <br />
                    Developer
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Content ── */}
          <div className="flex flex-col">
            {/* Section label */}
            <span className="reveal text-[10px] sm:text-xs font-medium tracking-[0.4em] uppercase text-gold-400/70 mb-4">
              About Me
            </span>

            {/* Large serif heading */}
            <h2 className="reveal stagger-1 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-cream-50 leading-[1.05] mb-5">
              Hi, I&apos;m
              <br />
              <span className="text-gold-400">{personalInfo.name}</span>
            </h2>

            {/* Tagline */}
            <p className="reveal stagger-2 text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-cream-300/60 mb-6 leading-relaxed">
              Building Solutions That Connect,
              <br />
              Scale &amp; Innovate.
            </p>

            {/* Description paragraphs */}
            <p className="reveal stagger-2 text-sm sm:text-[15px] text-cream-300/80 leading-[1.8] mb-4 max-w-xl">
              I&apos;m a Computer Science undergraduate and software engineer
              passionate about crafting clean, scalable, and intelligent
              applications that solve real-world problems and deliver measurable
              impact.
            </p>
            <p className="reveal stagger-3 text-sm sm:text-[15px] text-cream-300/60 leading-[1.8] mb-10 max-w-xl">
              From full-stack web apps to AI-powered multi-agent systems, I
              build end-to-end solutions that push boundaries and create
              genuine value.
            </p>

            {/* Stats row */}
            <div className="reveal stagger-4 grid grid-cols-2 sm:grid-cols-4 rounded-xl border border-gold-400/15 bg-burgundy-900/40 backdrop-blur-sm mb-10 overflow-hidden">
              {stats.map((s, i) => (
                <StatCard
                  key={s.label}
                  icon={statIcons[i] || statIcons[0]}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  delay={5 + i}
                />
              ))}
            </div>

            {/* Bottom row: signature + CTA */}
            <div className="reveal stagger-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              {/* Script-style signature */}
              <div className="flex items-center gap-3">
                <span
                  className="text-2xl sm:text-3xl text-gold-400/80 italic"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {personalInfo.firstName} {personalInfo.lastName}
                </span>
                <Sparkle size={8} className="text-gold-400/40" />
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
                className="group inline-flex items-center gap-3 px-7 py-3.5 border border-cream-300/30 text-cream-100 font-medium text-xs uppercase tracking-[0.25em] rounded-sm hover:bg-cream-100 hover:text-burgundy-900 transition-all duration-500"
              >
                Let&apos;s Work Together
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
