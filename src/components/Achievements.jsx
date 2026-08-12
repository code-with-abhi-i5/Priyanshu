import { stats, achievements } from "../data/portfolio";
import { useScrollReveal, useCounter } from "../hooks/useScrollReveal";
import { Trophy } from "lucide-react";

function StatItem({ stat }) {
  const counterRef = useCounter(stat.value);

  return (
    <div className="text-center">
      <div className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-burgundy-700 mb-2">
        <span ref={counterRef}>0</span>
        <span>{stat.suffix}</span>
      </div>
      <span className="text-sm font-medium tracking-[0.3em] uppercase text-warm-gray">
        {stat.label}
      </span>
    </div>
  );
}

export default function Achievements() {
  const ref = useScrollReveal();

  return (
    <section
      id="achievements"
      className="py-24 lg:py-32 bg-cream-200"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="text-xs font-medium tracking-[0.4em] uppercase text-warm-gray">
            Achievements
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal mt-3 leading-tight">
            By The <span className="text-burgundy-600">Numbers</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="reveal grid grid-cols-3 gap-8 lg:gap-16 mb-20 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Achievement cards */}
        <div className="max-w-2xl mx-auto">
          {achievements.map((a, i) => (
            <div
              key={i}
              className={`reveal stagger-${i + 1} flex items-start gap-5 p-8 bg-cream-50 rounded-2xl border border-burgundy-100/40 hover:border-burgundy-300 hover:shadow-lg transition-all duration-400`}
            >
              <div className="w-12 h-12 rounded-xl bg-burgundy-700 text-cream-100 flex items-center justify-center shrink-0">
                <Trophy size={22} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                  {a.title}
                </h3>
                <p className="text-warm-gray leading-relaxed">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
