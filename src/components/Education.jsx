import { education } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { GraduationCap, MapPin } from "lucide-react";

export default function Education() {
  const ref = useScrollReveal();

  return (
    <section
      id="education"
      className="py-24 lg:py-32 bg-cream-100"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal mb-16">
          <span className="text-xs font-medium tracking-[0.4em] uppercase text-warm-gray">
            Education
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal mt-3 leading-tight">
            Academic <span className="text-burgundy-600">Journey</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-burgundy-200 hidden md:block" />

          <div className="space-y-10">
            {education.map((edu, i) => (
              <div
                key={i}
                className={`reveal stagger-${i + 1} flex gap-8 items-start`}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex w-12 h-12 rounded-full bg-burgundy-700 text-cream-100 items-center justify-center shrink-0 z-10 ring-4 ring-cream-100">
                  <GraduationCap size={20} />
                </div>

                {/* Card */}
                <div className="flex-1 p-8 bg-cream-50 rounded-2xl border border-burgundy-100/40 hover:border-burgundy-300 hover:shadow-lg transition-all duration-400 group">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="md:hidden w-8 h-8 rounded-full bg-burgundy-700 text-cream-100 flex items-center justify-center shrink-0">
                      <GraduationCap size={16} />
                    </span>
                    <span className="text-xs font-medium tracking-[0.3em] uppercase text-burgundy-500">
                      {edu.degree}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl lg:text-2xl font-bold text-charcoal mb-2 group-hover:text-burgundy-700 transition-colors duration-300">
                    {edu.field}
                  </h3>

                  <p className="text-warm-gray font-medium mb-2">
                    {edu.institution}
                  </p>

                  <div className="flex items-center gap-1.5 text-sm text-warm-gray/70">
                    <MapPin size={14} />
                    {edu.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
