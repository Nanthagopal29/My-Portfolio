import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Award,
  Globe,
  ChevronRight,
  CheckCircle2,
  User,
  Target,
  ArrowUpRight,
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

export default function About() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Profile & Background"
        title="About Me"
        subtitle="Academic foundation, engineering philosophy, and practical full-stack experience."
      />

      <div className="grid lg:grid-cols-12 gap-10 mt-10">
        {/* Left 8 cols */}
        <div className="lg:col-span-8 space-y-8">
          {/* Bio Story */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200/90 shadow-[0_2px_12px_rgba(17,19,21,0.02)] space-y-5"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#1E3A8A] font-semibold">
              <User size={15} />
              <span>Executive Summary</span>
            </div>
            <p className="text-lg sm:text-xl text-[#111315] leading-relaxed font-medium">
              {RESUME_DATA.profile}
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed pt-2 border-t border-stone-100">
              With hands-on experience designing end-to-end full-stack
              architectures, I prioritize clean, maintainable codebases and
              structured database schemas—bridging robust Python/Django backends
              with responsive, intuitive React interfaces.
            </p>
          </motion.div>

          {/* Education and Certifications */}
          <div className="grid sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 bg-white rounded-2xl border border-stone-200/90 hover:border-stone-400/80 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#111315] flex items-center justify-center mb-5">
                <GraduationCap size={22} />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-stone-400 mb-1">
                Education
              </div>
              <h3 className="text-xl font-bold text-[#111315]">
                {RESUME_DATA.education.degree}
              </h3>
              <p className="text-stone-600 text-sm mt-1.5 leading-relaxed">
                {RESUME_DATA.education.college}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200/80 text-emerald-800 font-mono text-xs font-semibold rounded-lg">
                <span>Aggregate Score:</span>
                <span>{RESUME_DATA.education.score}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="p-8 bg-white rounded-2xl border border-stone-200/90 hover:border-stone-400/80 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#111315] flex items-center justify-center mb-5">
                <Award size={22} />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-stone-400 mb-1">
                Credentials
              </div>
              <h3 className="text-xl font-bold text-[#111315] mb-3">
                Certifications
              </h3>
              <ul className="space-y-3 text-stone-600 text-sm">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="text-[#1E3A8A] shrink-0 mt-0.5"
                  />
                  <span>Core Python & Data Analysis</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="text-[#1E3A8A] shrink-0 mt-0.5"
                  />
                  <span>NumPy & Pandas Specialist</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Core Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="p-8 bg-[#F4F3EE] rounded-2xl border border-stone-200/80"
          >
            <h3 className="text-base font-bold text-[#111315] mb-5 flex items-center gap-2">
              <Target size={18} className="text-[#1E3A8A]" />
              <span>Engineering Principles</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-5 rounded-xl border border-stone-200/80">
                <div className="font-mono text-[11px] text-stone-400 mb-1">
                  01 / QUALITY
                </div>
                <h4 className="font-bold text-[#111315] mb-1.5">
                  Architecture & Clean Code
                </h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  Prioritizing maintainable codebases with modular patterns,
                  clear separation of concerns, and normalized database schemas.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-stone-200/80">
                <div className="font-mono text-[11px] text-stone-400 mb-1">
                  02 / GROWTH
                </div>
                <h4 className="font-bold text-[#111315] mb-1.5">
                  Continuous Evolution
                </h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  Staying sharp across the Python ecosystem, modern React
                  patterns, query tuning, and production debugging techniques.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 4 cols */}
        <div className="lg:col-span-4 space-y-6">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#0E1013] text-white p-8 rounded-2xl border border-stone-800"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-stone-400 mb-6">
              <Globe size={15} className="text-blue-400" />
              <span>Languages</span>
            </div>
            <div className="space-y-5">
              {RESUME_DATA.languages.map((lang) => (
                <div key={lang}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-stone-100 text-sm">
                      {lang}
                    </span>
                    <span className="font-mono text-[11px] text-stone-400">
                      Fluent / Native
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Connect Widget */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="p-8 bg-white rounded-2xl border border-stone-200/90 shadow-xs"
          >
            <span className="inline-block px-2.5 py-1 bg-[#FAF9F6] border border-stone-200 rounded-md font-mono text-[10px] font-semibold uppercase tracking-widest text-[#1E3A8A] mb-4">
              Availability
            </span>
            <h3 className="text-2xl font-bold text-[#111315] tracking-tight mb-2">
              Let's Work Together
            </h3>
            <p className="text-stone-600 mb-6 text-sm leading-relaxed">
              Currently open for full-stack engineering roles and select
              freelance software engagements.
            </p>
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#111315] text-[#FAF9F6] font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors text-sm"
            >
              <span>Send a Message</span>
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          {/* Explore More */}
          <div className="p-6 bg-white rounded-2xl border border-stone-200/90 space-y-2">
            <h4 className="font-mono text-[11px] font-semibold text-stone-400 uppercase tracking-widest px-3 mb-2">
              Quick Navigation
            </h4>
            {[
              { label: "Technical Arsenal", path: "/skills" },
              { label: "Work Experience", path: "/experience" },
              { label: "Portfolio Projects", path: "/projects" },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FAF9F6] text-stone-700 hover:text-[#111315] font-semibold text-sm transition-colors group"
              >
                <span>{item.label}</span>
                <ChevronRight
                  size={15}
                  className="text-stone-400 group-hover:text-[#1E3A8A] group-hover:translate-x-0.5 transition-all"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
