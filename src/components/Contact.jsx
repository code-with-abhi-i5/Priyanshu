import { useState } from "react";
import { personalInfo } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const ref = useScrollReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      // TODO: Integrate with EmailJS, Formspree, or a backend service.
      console.log("Form data:", form);
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const contactLinks = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: personalInfo.location,
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: <GithubIcon size={20} />,
      label: "GitHub",
      href: personalInfo.github,
    },
    {
      icon: <LinkedinIcon size={20} />,
      label: "LinkedIn",
      href: personalInfo.linkedin,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-cream-200"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="text-xs font-medium tracking-[0.4em] uppercase text-warm-gray">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal mt-3 leading-tight">
            Let&apos;s Work{" "}
            <span className="text-burgundy-600">Together</span>
          </h2>
          <p className="mt-4 text-base text-warm-gray max-w-lg mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact info */}
          <div className="lg:col-span-2 reveal-left">
            <div className="space-y-6 mb-10">
              {contactLinks.map((link) => (
                <div key={link.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-burgundy-700 text-cream-100 flex items-center justify-center shrink-0">
                    {link.icon}
                  </div>
                  <div>
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-warm-gray block mb-0.5">
                      {link.label}
                    </span>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="text-charcoal font-medium hover:text-burgundy-700 transition-colors duration-300 break-all"
                      >
                        {link.value}
                      </a>
                    ) : (
                      <span className="text-charcoal font-medium">
                        {link.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-warm-gray block mb-4">
                Follow Me
              </span>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="w-11 h-11 rounded-xl border border-burgundy-200 text-charcoal flex items-center justify-center hover:bg-burgundy-700 hover:text-cream-100 hover:border-burgundy-700 transition-all duration-300"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3 reveal-right">
            {submitted ? (
              <div className="bg-cream-50 rounded-2xl border border-burgundy-100/40 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-burgundy-700 text-cream-100 flex items-center justify-center mx-auto mb-6">
                  <Send size={24} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">
                  Message Received!
                </h3>
                <p className="text-warm-gray mb-6">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-medium text-burgundy-600 hover:text-burgundy-800 underline transition-colors duration-300"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-cream-50 rounded-2xl border border-burgundy-100/40 p-8 lg:p-10"
                noValidate
              >
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium tracking-[0.2em] uppercase text-warm-gray block mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      className={`w-full px-5 py-3.5 rounded-xl bg-cream-100 border text-charcoal placeholder-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-burgundy-500 transition-all duration-300 ${
                        errors.name
                          ? "border-red-400"
                          : "border-burgundy-100/60"
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1.5">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium tracking-[0.2em] uppercase text-warm-gray block mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`w-full px-5 py-3.5 rounded-xl bg-cream-100 border text-charcoal placeholder-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-burgundy-500 transition-all duration-300 ${
                        errors.email
                          ? "border-red-400"
                          : "border-burgundy-100/60"
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-medium tracking-[0.2em] uppercase text-warm-gray block mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-5 py-3.5 rounded-xl bg-cream-100 border text-charcoal placeholder-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-burgundy-500 transition-all duration-300 resize-none ${
                        errors.message
                          ? "border-red-400"
                          : "border-burgundy-100/60"
                      }`}
                      placeholder="Tell me about your project..."
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group w-full sm:w-auto px-8 py-3.5 bg-burgundy-700 text-cream-100 font-semibold text-sm uppercase tracking-widest rounded-full hover:bg-burgundy-800 transition-all duration-300 flex items-center justify-center gap-2.5"
                  >
                    Send Message
                    <ArrowUpRight
                      size={16}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
