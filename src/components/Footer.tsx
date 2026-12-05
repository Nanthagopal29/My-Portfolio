import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { RESUME_DATA } from "../constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1013] text-stone-400 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800/80">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] text-[#111315] flex items-center justify-center font-serif italic text-xl font-semibold group-hover:bg-blue-500 group-hover:text-white transition-colors">
                NG
              </div>
              <div>
                <span className="block text-lg font-bold text-white tracking-tight">
                  {RESUME_DATA.name}
                </span>
                <span className="block text-xs font-mono text-stone-400">
                  {RESUME_DATA.title}
                </span>
              </div>
            </Link>

            <p className="text-sm text-stone-400 max-w-md leading-relaxed">
              Designing and engineering resilient full-stack business platforms, RESTful APIs, and analytical reporting systems with Python, Django, and React.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={RESUME_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-stone-900 border border-stone-800 text-stone-300 rounded-xl hover:border-stone-600 hover:text-white transition-all"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={RESUME_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-stone-900 border border-stone-800 text-stone-300 rounded-xl hover:border-stone-600 hover:text-white transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="p-2.5 bg-stone-900 border border-stone-800 text-stone-300 rounded-xl hover:border-stone-600 hover:text-white transition-all"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono text-stone-300 uppercase tracking-[0.18em] mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", path: "/" },
                { label: "About Me", path: "/about" },
                { label: "Technical Skills", path: "/skills" },
                { label: "Work Experience", path: "/experience" },
                { label: "Selected Projects", path: "/projects" },
                { label: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-1 text-stone-400 hover:text-white transition-colors group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono text-stone-300 uppercase tracking-[0.18em] mb-5">
              Direct Contact
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${RESUME_DATA.contact.email}`}
                  className="flex items-center gap-3 text-stone-300 hover:text-white transition-colors group"
                >
                  <span className="p-2 rounded-lg bg-stone-900 border border-stone-800 text-stone-400 group-hover:text-white group-hover:border-stone-700 transition-colors">
                    <Mail size={15} />
                  </span>
                  <span className="truncate">{RESUME_DATA.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${RESUME_DATA.contact.phone}`}
                  className="flex items-center gap-3 text-stone-300 hover:text-white transition-colors group"
                >
                  <span className="p-2 rounded-lg bg-stone-900 border border-stone-800 text-stone-400 group-hover:text-white group-hover:border-stone-700 transition-colors">
                    <Phone size={15} />
                  </span>
                  <span className="font-mono">+91 {RESUME_DATA.contact.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-stone-400">
                <span className="p-2 rounded-lg bg-stone-900 border border-stone-800 text-stone-400">
                  <MapPin size={15} />
                </span>
                <span>{RESUME_DATA.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p className="font-mono">
            © {currentYear} {RESUME_DATA.name}. All rights reserved.
          </p>
          <p className="font-mono text-stone-500">
            Crafted with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
