import { personalInfo, navLinks } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="font-serif text-2xl font-bold text-cream-100"
            >
              {personalInfo.firstName}
              <span className="text-burgundy-400">.</span>
            </a>
            <p className="text-cream-400/60 text-sm leading-relaxed mt-3 max-w-xs">
              {personalInfo.shortSummary}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-cream-400/40 block mb-4">
              Quick Links
            </span>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-sm text-cream-300/70 hover:text-cream-100 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-cream-400/40 block mb-4">
              Connect
            </span>
            <div className="flex gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg border border-cream-400/20 text-cream-400 flex items-center justify-center hover:bg-burgundy-700 hover:text-cream-100 hover:border-burgundy-700 transition-all duration-300"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg border border-cream-400/20 text-cream-400 flex items-center justify-center hover:bg-burgundy-700 hover:text-cream-100 hover:border-burgundy-700 transition-all duration-300"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-lg border border-cream-400/20 text-cream-400 flex items-center justify-center hover:bg-burgundy-700 hover:text-cream-100 hover:border-burgundy-700 transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream-400/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream-400/40">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-cream-400/40 flex items-center gap-1">
            Made with <Heart size={12} className="text-burgundy-400" /> by{" "}
            {personalInfo.firstName}
          </p>
        </div>
      </div>
    </footer>
  );
}
