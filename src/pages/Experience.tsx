import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Calendar,
  Building,
  Check,
  ShieldCheck,
  Database,
  Layers,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

const experienceHighlights = [
  {
    index: "01",
    icon: Layers,
    title: "Full-Stack Delivery",
    description:
      "End-to-end web applications built with Django, React, and MySQL for day-to-day operational reliability.",
  },
  {
    index: "02",
    icon: ShieldCheck,
    title: "Role-Based Security",
    description:
      "Granular permission matrices and authentication workflows across multi-department business portals.",
  },
  {
    index: "03",
    icon: Database,
    title: "REST API Integration",
    description:
      "Structured JSON endpoints enabling fast, synchronized communication between React frontends and SQL backends.",
  },
  {
    index: "04",
    icon: BarChart3,
    title: "Real-Time Reporting",
    description:
      "Optimized SQL reporting pipelines and executive dashboards for accurate, real-time business decisions.",
  },
];

export default function Experience() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Career History"
        title="Work Experience"
        subtitle="Production software engineering roles, freelance engagements, and technical impact."
      />

      <div className="mt-10 space-y-8">
        {RESUME_DATA.experience.map((exp, idx) => {
          const isCurrent = exp.period.includes("Present");
          return (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl border border-stone-200/90 p-7 sm:p-10 shadow-[0_2px_12px_rgba(17,19,21,0.02)]"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-7 border-b border-stone-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#111315] flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-medium uppercase tracking-wider border ${
                          isCurrent
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {isCurrent && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        )}
                        {isCurrent ? "Current Role" : "Freelance & Client"}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#111315] tracking-tight">
                      {exp.role}
                    </h2>
                    <div className="flex items-center gap-2 text-stone-600 font-semibold text-base mt-1">
                      <Building size={16} className="text-[#1E3A8A]" />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF9F6] border border-stone-200/90 text-stone-700 rounded-xl font-mono text-xs font-semibold w-fit">
                  <Calendar size={14} className="text-[#1E3A8A]" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Contributions */}
              <div className="pt-7">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-stone-400 mb-5">
                  Key Contributions & Deliverables
                </div>
                <div className="grid md:grid-cols-2 gap-3.5">
                  {exp.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="p-4 bg-[#FAF9F6] hover:bg-white rounded-xl border border-stone-200/70 hover:border-stone-300 transition-all flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-md bg-[#111315] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} />
                      </div>
                      <p className="text-stone-700 text-sm leading-relaxed">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Technical Domains */}
        <div className="pt-8">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E3A8A] font-semibold mb-2">
            Core Impact
          </div>
          <h3 className="text-2xl font-bold text-[#111315] tracking-tight mb-6">
            Technical Domains
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {experienceHighlights.map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-stone-200/90 hover:border-stone-400/80 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#111315] flex items-center justify-center">
                    <item.icon size={18} />
                  </div>
                  <span className="font-mono text-xs text-stone-400">
                    {item.index}
                  </span>
                </div>
                <h4 className="font-bold text-[#111315] mb-1.5 text-base">
                  {item.title}
                </h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA to Projects */}
        <div className="bg-[#0E1013] text-white rounded-2xl border border-stone-800 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2">
              Portfolio Showcase
            </div>
            <h3 className="text-2xl font-bold tracking-tight">
              Explore the systems built across these roles
            </h3>
            <p className="text-stone-400 text-sm mt-1">
              Review full-stack client portals, API backends, and real-time analytics tools.
            </p>
          </div>
          <Link
            to="/projects"
            className="px-7 py-3.5 bg-[#FAF9F6] text-[#111315] font-semibold rounded-xl hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2 whitespace-nowrap text-sm"
          >
            <span>View Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
