import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Briefcase, 
  Calendar, 
  Building, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Database, 
  Layers, 
  BarChart3,
  ArrowRight
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

const experienceHighlights = [
  {
    icon: Layers,
    title: "Full-Stack Development",
    description: "End-to-end web apps using Django, React, and MySQL for operational reliability."
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Authentication",
    description: "Secure, granular user permissions and authorization workflows across enterprise features."
  },
  {
    icon: Database,
    title: "REST APIs & Integration",
    description: "Robust JSON endpoints enabling fast, synchronized frontend communication."
  },
  {
    icon: BarChart3,
    title: "Real-Time Reporting",
    description: "Custom business analytics queries and dashboard exports for executive decision making."
  }
];

export default function Experience() {
  return (
    <div className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle 
        title="Work Experience" 
        subtitle="My professional background, key contributions, and production achievements in software engineering."
      />

      <div className="mt-8 space-y-12">
        {RESUME_DATA.experience.map((exp, idx) => (
          <motion.div 
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-xs relative overflow-hidden"
          >
            {/* Header / Company Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-100">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
                  <Briefcase size={32} />
                </div>
                <div>
                  <span className={`inline-block px-3 py-1 text-xs font-bold rounded-lg uppercase tracking-wider mb-2 ${
                    exp.period.includes("Present")
                      ? "bg-blue-100 text-blue-800"
                      : "bg-amber-100 text-amber-800"
                  }`}>
                    {exp.period.includes("Present") ? "Current Position" : "Freelance & Client Role"}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{exp.role}</h2>
                  <div className="flex items-center gap-2 text-blue-600 font-bold text-lg mt-1">
                    <Building size={18} />
                    <span>{exp.company}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-2xl text-sm font-bold w-fit">
                <Calendar size={16} />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Core Responsibilities */}
            <div className="pt-8">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Key Contributions & Highlights</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {exp.highlights.map((highlight, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="p-5 bg-slate-50 hover:bg-blue-50/50 rounded-2xl border border-slate-200/60 transition-colors flex items-start gap-3.5"
                  >
                    <div className="p-1 bg-blue-600 text-white rounded-md shrink-0 mt-0.5">
                      <ChevronRight size={14} />
                    </div>
                    <p className="text-slate-700 text-sm font-medium leading-relaxed">
                      {highlight}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Decorative background glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />
          </motion.div>
        ))}

        {/* Highlight Focus Area Cards */}
        <div className="pt-4">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Technical Domains & Impact</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experienceHighlights.map((item, idx) => (
              <div 
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-300 transition-all"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mb-4">
                  <item.icon size={22} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-600 text-xs leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA to Projects */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">Interested in seeing projects built with these skills?</h3>
            <p className="text-slate-400 text-sm mt-1">Check out portfolio projects showcasing real-time workflows and database systems.</p>
          </div>
          <Link 
            to="/projects"
            className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center gap-2 whitespace-nowrap"
          >
            View Projects <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
