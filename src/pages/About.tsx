import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { GraduationCap, Award, Globe, Mail, ChevronRight, CheckCircle2, User, Target, Sparkles } from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

export default function About() {
  return (
    <div className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle 
        title="About Me" 
        subtitle="My background, education, certifications, and passion for software engineering."
      />

      <div className="grid lg:grid-cols-12 gap-12 mt-8">
        {/* Left 8 cols */}
        <div className="lg:col-span-8 space-y-8">
          {/* Bio Story */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-3 text-blue-600 font-bold mb-2">
              <User size={22} />
              <span>Professional Summary</span>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed font-normal">
              {RESUME_DATA.profile}
            </p>
            <p className="text-slate-600 leading-relaxed pt-2">
              With hands-on experience developing end-to-end full-stack architectures, I take pride in writing clean, maintainable code and solving complex technical challenges from database schemas to interactive UI interfaces.
            </p>
          </motion.div>

          {/* Education and Certifications */}
          <div className="grid sm:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:border-blue-300 transition-colors"
            >
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl w-fit mb-5">
                <GraduationCap size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Education</h3>
              <p className="text-slate-800 font-semibold text-base">{RESUME_DATA.education.degree}</p>
              <p className="text-slate-600 text-sm mt-1">{RESUME_DATA.education.college}</p>
              <div className="mt-4 inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg">
                Score: {RESUME_DATA.education.score}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:border-blue-300 transition-colors"
            >
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl w-fit mb-5">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Certifications</h3>
              <ul className="space-y-2.5 text-slate-600 text-sm mt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>Core Python & Data Analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>NumPy & Pandas Specialist</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Core Philosophy / Working Style */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 bg-slate-100/70 rounded-3xl border border-slate-200"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-blue-600" />
              What Drives Me
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="bg-white p-4 rounded-2xl border border-slate-200/60">
                <h4 className="font-bold text-slate-800 mb-1">Architecture & Clean Code</h4>
                <p>Prioritizing maintainable codebases with clean patterns, modular designs, and scalable database schemas.</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200/60">
                <h4 className="font-bold text-slate-800 mb-1">Continuous Learning</h4>
                <p>Constantly staying updated with evolving Python ecosystems, modern JavaScript features, and best development practices.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 4 cols */}
        <div className="lg:col-span-4 space-y-6">
          {/* Languages */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Globe size={20} className="text-blue-400" />
              Languages
            </h3>
            <div className="space-y-5">
              {RESUME_DATA.languages.map((lang) => (
                <div key={lang}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-200">{lang}</span>
                    <span className="text-xs text-blue-400 font-semibold">Fluent / Native</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Connect Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 bg-blue-600 text-white rounded-3xl shadow-xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold tracking-wide uppercase mb-3">
                Hire Me
              </span>
              <h3 className="text-2xl font-bold mb-2">Let's Connect</h3>
              <p className="text-blue-100 mb-6 text-sm leading-relaxed">
                Currently open for full-stack developer roles and collaborative opportunities.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-bold rounded-xl shadow hover:bg-blue-50 transition-all text-sm"
              >
                Send Message <ChevronRight size={16} />
              </Link>
            </div>
            <div className="absolute -right-6 -bottom-6 opacity-15 transform rotate-12 pointer-events-none">
              <Mail size={140} />
            </div>
          </motion.div>

          {/* Quick links to other sections */}
          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2">Explore More</h4>
            <Link to="/skills" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors">
              <span>View Technical Arsenal</span>
              <ChevronRight size={16} className="text-blue-600" />
            </Link>
            <Link to="/experience" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors">
              <span>View Work Experience</span>
              <ChevronRight size={16} className="text-blue-600" />
            </Link>
            <Link to="/projects" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors">
              <span>View Portfolio Projects</span>
              <ChevronRight size={16} className="text-blue-600" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
