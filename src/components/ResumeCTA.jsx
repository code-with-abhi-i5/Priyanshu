import { useScrollReveal } from "../hooks/useScrollReveal";
import { FileText, Download } from "lucide-react";

export default function ResumeCTA() {
  const ref = useScrollReveal();

  return (
    <section className="py-24 lg:py-32 bg-burgundy-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal text-center max-w-2xl mx-auto">
          <span className="text-xs font-medium tracking-[0.4em] uppercase text-cream-400 mb-4 block">
            Resume
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-cream-50 leading-tight mb-6">
            Let&apos;s build something{" "}
            <span className="text-burgundy-300 italic">meaningful.</span>
          </h2>
          <p className="text-lg text-cream-300/80 leading-relaxed mb-10">
            Want to know more about my journey, skills, and experience? Download
            my resume or view it online.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {/*
              Resume PDF path:
              Place the resume PDF as /public/Priyanshu_ghosh_resume.pdf
              or update the href below to the correct path.
            */}
            <a
              href="/Priyanshu_ghosh_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-cream-100 text-burgundy-800 font-semibold text-sm uppercase tracking-widest rounded-full hover:bg-cream-50 transition-all duration-300"
            >
              <FileText
                size={18}
                className="group-hover:scale-110 transition-transform duration-300"
              />
              View Resume
            </a>
            <a
              href="/Priyanshu_ghosh_resume.pdf"
              download="Priyanshu_Ghosh_Resume.pdf"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 border border-cream-300/30 text-cream-100 font-semibold text-sm uppercase tracking-widest rounded-full hover:border-cream-100 hover:bg-cream-100/5 transition-all duration-300"
            >
              <Download
                size={18}
                className="group-hover:translate-y-0.5 transition-transform duration-300"
              />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
