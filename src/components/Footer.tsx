import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Phone, MapPin, Heart } from "lucide-react";
import { RESUME_DATA } from "../constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link 
              to="/" 
              className="text-xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent"
            >
              {RESUME_DATA.name}
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {RESUME_DATA.title} specializing in building production-ready, scalable, and responsive web applications with Python, Django, and React.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href={RESUME_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-800 text-slate-300 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={RESUME_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-800 text-slate-300 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="p-2.5 bg-slate-800 text-slate-300 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">About Me</Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-blue-400 transition-colors">Skills</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-blue-400 transition-colors">Experience</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-blue-400 transition-colors">Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blue-400 shrink-0" />
                <a href={`mailto:${RESUME_DATA.contact.email}`} className="hover:text-white transition-colors truncate">
                  {RESUME_DATA.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blue-400 shrink-0" />
                <a href={`tel:${RESUME_DATA.contact.phone}`} className="hover:text-white transition-colors">
                  {RESUME_DATA.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-400 shrink-0" />
                <span>{RESUME_DATA.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} {RESUME_DATA.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React, Tailwind CSS & Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
