import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { images } from "../data/images";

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

export default function ProjectCard({ project, variant = "default" }) {
  const img = images.projects[project.imageKey];

  if (variant === "featured") {
    return (
      <div
        className="group grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1"
        style={{
          background:
            "linear-gradient(160deg, rgba(139,26,26,0.3) 0%, rgba(74,14,14,0.45) 40%, rgba(26,4,4,0.65) 100%)",
          border: "1px solid rgba(197, 80, 80, 0.18)",
        }}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
          <img
            src={img}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A0404]/60 via-[#1A0404]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0404]/50 to-transparent" />

          {/* Status badge */}
          {project.status === "In Progress" && (
            <div
              className="absolute top-5 left-5 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] uppercase rounded-full backdrop-blur-sm"
              style={{
                background: "rgba(139,26,26,0.7)",
                border: "1px solid rgba(197,80,80,0.3)",
                color: "var(--color-cream-100)",
              }}
            >
              {project.status}
            </div>
          )}

          {/* Number overlay */}
          <span className="absolute bottom-5 left-6 font-serif text-7xl lg:text-8xl font-bold text-cream-50/[0.08] group-hover:text-cream-50/[0.15] transition-colors duration-500 leading-none">
            {project.number}
          </span>
        </div>

        {/* Content */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          {/* Number + sparkle */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-medium tracking-[0.2em] text-gold-400/50">
              PROJECT {project.number}
            </span>
            <Sparkle size={8} className="text-gold-400/40" />
          </div>

          <h3 className="font-serif text-2xl lg:text-3xl font-bold text-cream-50 mb-4 group-hover:text-gold-400 transition-colors duration-300 leading-tight">
            {project.title}
          </h3>

          <p className="text-sm sm:text-[15px] text-cream-300/60 leading-[1.8] mb-6">
            {project.shortDescription}
          </p>

          {/* Features list */}
          <div className="flex flex-col gap-2 mb-6">
            {project.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <Sparkle size={6} className="text-gold-400/40 shrink-0" />
                <span className="text-xs text-cream-300/50 tracking-wide">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[11px] font-medium rounded-full transition-all duration-300 cursor-default"
                style={{
                  border: "1px solid rgba(224, 144, 144, 0.18)",
                  color: "rgba(237, 229, 219, 0.65)",
                  background: "rgba(255,255,255,0.03)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(139,26,26,0.35)";
                  e.target.style.borderColor = "rgba(224, 144, 144, 0.35)";
                  e.target.style.color = "rgba(255,253,249,0.9)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255,255,255,0.03)";
                  e.target.style.borderColor = "rgba(224, 144, 144, 0.18)";
                  e.target.style.color = "rgba(237, 229, 219, 0.65)";
                }}
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 6 && (
              <span
                className="px-3 py-1.5 text-[11px] font-medium rounded-full"
                style={{
                  border: "1px solid rgba(201,169,110,0.25)",
                  color: "var(--color-gold-400)",
                  background: "rgba(201,169,110,0.06)",
                }}
              >
                +{project.technologies.length - 6}
              </span>
            )}
          </div>

          {/* Links */}
          <div className="flex gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] rounded-full transition-all duration-400"
                style={{
                  background: "rgba(255,253,249,0.08)",
                  border: "1px solid rgba(237,229,219,0.15)",
                  color: "var(--color-cream-100)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-cream-50)";
                  e.currentTarget.style.color = "var(--color-burgundy-900)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,253,249,0.08)";
                  e.currentTarget.style.color = "var(--color-cream-100)";
                }}
              >
                <GithubIcon size={14} />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] rounded-full transition-all duration-400"
                style={{
                  background: "rgba(201,169,110,0.12)",
                  border: "1px solid rgba(201,169,110,0.25)",
                  color: "var(--color-gold-400)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-gold-400)";
                  e.currentTarget.style.color = "var(--color-burgundy-900)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(201,169,110,0.12)";
                  e.currentTarget.style.color = "var(--color-gold-400)";
                }}
              >
                <ExternalLink size={14} />
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Default card variant ──
  return (
    <div
      className="group rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-500 hover:-translate-y-1"
      style={{
        background:
          "linear-gradient(160deg, rgba(139,26,26,0.25) 0%, rgba(74,14,14,0.4) 40%, rgba(26,4,4,0.6) 100%)",
        border: "1px solid rgba(197, 80, 80, 0.15)",
      }}
    >
      {/* Hover inner glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(139,26,26,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={img}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0404]/70 via-[#1A0404]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0404]/30 to-transparent" />

        {/* Status badge */}
        {project.status === "In Progress" && (
          <div
            className="absolute top-4 left-4 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase rounded-full backdrop-blur-sm"
            style={{
              background: "rgba(139,26,26,0.7)",
              border: "1px solid rgba(197,80,80,0.3)",
              color: "var(--color-cream-100)",
            }}
          >
            {project.status}
          </div>
        )}

        {/* Number overlay */}
        <span className="absolute bottom-4 right-5 font-serif text-5xl font-bold text-cream-50/[0.08] group-hover:text-cream-50/[0.15] transition-colors duration-500 leading-none">
          {project.number}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8 flex flex-col flex-1">
        {/* Number + sparkle */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-medium tracking-[0.2em] text-gold-400/50">
            PROJECT {project.number}
          </span>
          <Sparkle size={6} className="text-gold-400/35" />
        </div>

        <h3 className="font-serif text-xl lg:text-2xl font-bold text-cream-50 mb-3 group-hover:text-gold-400 transition-colors duration-300 leading-tight">
          {project.title}
        </h3>

        <p className="text-[13px] text-cream-300/50 leading-[1.8] mb-5 flex-1">
          {project.shortDescription}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-[10px] font-medium rounded-full"
              style={{
                border: "1px solid rgba(224, 144, 144, 0.15)",
                color: "rgba(237, 229, 219, 0.55)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span
              className="px-3 py-1 text-[10px] font-medium rounded-full"
              style={{
                border: "1px solid rgba(201,169,110,0.2)",
                color: "var(--color-gold-400)",
                background: "rgba(201,169,110,0.05)",
              }}
            >
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] rounded-full transition-all duration-400"
              style={{
                background: "rgba(255,253,249,0.07)",
                border: "1px solid rgba(237,229,219,0.12)",
                color: "var(--color-cream-200)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-cream-50)";
                e.currentTarget.style.color = "var(--color-burgundy-900)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,253,249,0.07)";
                e.currentTarget.style.color = "var(--color-cream-200)";
              }}
            >
              <GithubIcon size={13} />
              Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] rounded-full transition-all duration-400"
              style={{
                background: "rgba(201,169,110,0.1)",
                border: "1px solid rgba(201,169,110,0.2)",
                color: "var(--color-gold-400)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-gold-400)";
                e.currentTarget.style.color = "var(--color-burgundy-900)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(201,169,110,0.1)";
                e.currentTarget.style.color = "var(--color-gold-400)";
              }}
            >
              <ExternalLink size={13} />
              Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
