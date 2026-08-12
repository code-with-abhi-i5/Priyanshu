import { projects } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProjectCard from "./ProjectCard";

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

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 20%, #4A0E0E 0%, #300707 35%, #1A0404 70%, #0f0202 100%)",
      }}
    >
      {/* Faint background text */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-6 font-serif text-[10rem] sm:text-[14rem] lg:text-[18rem] font-bold leading-none text-cream-50/[0.015] pointer-events-none select-none whitespace-nowrap hidden md:block"
        aria-hidden="true"
      >
        PROJECTS
      </div>

      {/* Scattered sparkles */}
      <Sparkle
        size={8}
        className="absolute top-[10%] left-[12%] text-gold-400/25 animate-pulse"
      />
      <Sparkle
        size={6}
        className="absolute top-[25%] right-[8%] text-gold-400/20 animate-pulse"
      />
      <Sparkle
        size={10}
        className="absolute bottom-[30%] left-[5%] text-gold-400/20 animate-pulse"
      />
      <Sparkle
        size={5}
        className="absolute bottom-[10%] right-[15%] text-gold-400/25 animate-pulse"
      />
      <Sparkle
        size={7}
        className="absolute top-[55%] right-[25%] text-gold-400/15 animate-pulse"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        {/* ── Header ── */}
        <div className="reveal text-center mb-16 lg:mb-20">
          <span className="text-[10px] sm:text-xs font-medium tracking-[0.4em] uppercase text-gold-400/70 block mb-4">
            Selected Work
          </span>
          <div className="flex items-center justify-center gap-4 mb-5">
            <Sparkle size={14} className="text-gold-400/40" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.5rem] font-bold text-cream-50 leading-[1.05]">
              My <span className="text-gold-400">Projects</span>
            </h2>
            <Sparkle size={14} className="text-gold-400/40" />
          </div>
          <p className="text-sm sm:text-[15px] text-cream-300/50 max-w-lg mx-auto leading-relaxed">
            A showcase of full-stack and AI-powered applications I&apos;ve built
            — each solving a unique engineering challenge.
          </p>
        </div>

        {/* ── Featured project — first project large ── */}
        <div className="reveal stagger-1 mb-10">
          <ProjectCard project={projects[0]} variant="featured" />
        </div>

        {/* ── Remaining projects — grid ── */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.slice(1).map((project, i) => (
            <div key={project.id} className={`reveal stagger-${i + 2}`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
