import { skills } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";

/* ── decorative sparkle SVG ── */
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

/* ── diamond shape for bottom-left decoration ── */
function Diamond({ className = "", size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0L24 12L12 24L0 12L12 0Z" />
    </svg>
  );
}

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 40% 30%, #4A0E0E 0%, #300707 35%, #1A0404 70%, #0f0202 100%)",
      }}
    >
      {/* Giant faint background initials */}
      <div
        className="absolute -right-6 top-8 font-serif text-[16rem] sm:text-[20rem] lg:text-[26rem] font-bold leading-none text-cream-50/[0.015] pointer-events-none select-none hidden md:block"
        aria-hidden="true"
        style={{ fontStyle: "italic" }}
      >
        Gy
      </div>

      {/* Scattered sparkles */}
      <Sparkle
        size={8}
        className="absolute top-[12%] left-[18%] text-gold-400/25 animate-pulse"
      />
      <Sparkle
        size={6}
        className="absolute top-[8%] right-[40%] text-gold-400/20 animate-pulse"
      />
      <Sparkle
        size={10}
        className="absolute top-[45%] left-[8%] text-gold-400/20 animate-pulse"
      />
      <Sparkle
        size={7}
        className="absolute bottom-[15%] right-[20%] text-gold-400/25 animate-pulse"
      />

      {/* Bottom-left diamond */}
      <Diamond
        size={14}
        className="absolute bottom-[12%] left-[6%] text-gold-400/20"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        {/* ── Header row ── */}
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-16 mb-16 lg:mb-20">
          {/* Left: label + heading */}
          <div className="reveal">
            <span className="text-[10px] sm:text-xs font-medium tracking-[0.4em] uppercase text-gold-400/70 block mb-4">
              Expertise
            </span>
            <div className="flex items-start gap-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.8rem] xl:text-[4.5rem] font-bold text-cream-50 leading-[1.05]">
                Skills &amp;
                <br />
                Technologies
              </h2>
              {/* Decorative sparkles next to heading */}
              <div className="flex flex-col gap-2 mt-2">
                <Sparkle size={18} className="text-gold-400/50" />
                <Sparkle size={10} className="text-gold-400/30 ml-3" />
              </div>
            </div>
          </div>

          {/* Right: description */}
          <div className="reveal stagger-1 flex items-end">
            <p className="text-sm sm:text-[15px] text-cream-300/60 leading-[1.8] max-w-md">
              A curated set of technologies I use to build scalable, performant
              applications — from frontend interfaces to AI-driven backends.
            </p>
          </div>
        </div>

        {/* ── Skill cards grid ── */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {skills.map((group, gi) => (
            <div
              key={group.category}
              className={`reveal stagger-${gi + 2} group relative rounded-2xl overflow-hidden transition-transform duration-500 hover:-translate-y-1`}
              style={{
                background:
                  gi < 2
                    ? "linear-gradient(160deg, rgba(139,26,26,0.35) 0%, rgba(74,14,14,0.5) 40%, rgba(26,4,4,0.7) 100%)"
                    : "linear-gradient(160deg, rgba(23,20,20,0.9) 0%, rgba(42,37,37,0.8) 50%, rgba(23,20,20,0.95) 100%)",
                border: "1px solid",
                borderColor:
                  gi < 2
                    ? "rgba(197, 80, 80, 0.2)"
                    : "rgba(138, 126, 118, 0.15)",
              }}
            >
              {/* Inner glow effect on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    gi < 2
                      ? "radial-gradient(ellipse at 30% 20%, rgba(139,26,26,0.15) 0%, transparent 70%)"
                      : "radial-gradient(ellipse at 30% 20%, rgba(138,126,118,0.08) 0%, transparent 70%)",
                }}
              />

              <div className="relative p-7 sm:p-8">
                {/* Number + sparkle */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium tracking-[0.2em] text-gold-400/50">
                    0{gi + 1}
                  </span>
                  <Sparkle size={8} className="text-gold-400/40" />
                </div>

                {/* Category name */}
                <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-cream-50 mb-6 leading-tight">
                  {group.category}
                </h3>

                {/* Sparkle divider */}
                <Sparkle size={8} className="text-gold-400/25 mb-6" />

                {/* Skill pills */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition-all duration-300 cursor-default"
                      style={{
                        borderColor:
                          gi < 2
                            ? "rgba(224, 144, 144, 0.2)"
                            : "rgba(138, 126, 118, 0.25)",
                        color:
                          gi < 2
                            ? "rgba(237, 229, 219, 0.75)"
                            : "rgba(237, 229, 219, 0.7)",
                        background: "rgba(255,255,255,0.03)",
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background =
                          gi < 2
                            ? "rgba(139,26,26,0.4)"
                            : "rgba(138,126,118,0.15)";
                        e.target.style.borderColor =
                          gi < 2
                            ? "rgba(224, 144, 144, 0.4)"
                            : "rgba(138, 126, 118, 0.4)";
                        e.target.style.color = "rgba(255,253,249,0.95)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = "rgba(255,255,255,0.03)";
                        e.target.style.borderColor =
                          gi < 2
                            ? "rgba(224, 144, 144, 0.2)"
                            : "rgba(138, 126, 118, 0.25)";
                        e.target.style.color =
                          gi < 2
                            ? "rgba(237, 229, 219, 0.75)"
                            : "rgba(237, 229, 219, 0.7)";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
