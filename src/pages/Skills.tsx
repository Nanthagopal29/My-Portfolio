import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Layout,
  Code2,
  Database,
  Wrench,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

const skillCategories = [
  {
    index: "01",
    title: "Frontend Engineering",
    icon: Layout,
    skills: RESUME_DATA.skills.frontend,
    description:
      "Building responsive, accessible, and interactive user interfaces with modular React architectures and utility-first styling.",
  },
  {
    index: "02",
    title: "Backend Architecture",
    icon: Code2,
    skills: RESUME_DATA.skills.backend,
    description:
      "Designing reliable REST APIs, normalized models, role-based access control, and scalable business workflows in Django.",
  },
  {
    index: "03",
    title: "Databases & Analytics",
    icon: Database,
    skills: RESUME_DATA.skills.database,
    description:
      "Schema modeling, query optimization, multi-table joins, and real-time operational reporting across relational databases.",
  },
  {
    index: "04",
    title: "Tools & Delivery",
    icon: Wrench,
    skills: RESUME_DATA.skills.tools,
    description:
      "Version control workflows with Git/GitHub, API contract testing with Postman, and production deployment readiness.",
  },
];

export default function Skills() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Capabilities"
        title="Technical Arsenal"
        subtitle="The languages, frameworks, relational databases, and workflow tools I use to ship production software."
      />

      {/* Grid of Categories */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="bg-white p-8 sm:p-9 rounded-2xl border border-stone-200/90 hover:border-stone-400/80 shadow-[0_2px_12px_rgba(17,19,21,0.02)] hover:shadow-[0_12px_30px_rgba(17,19,21,0.05)] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#111315] flex items-center justify-center">
                    <category.icon size={22} />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-stone-400">
                      Stack {category.index}
                    </div>
                    <h2 className="text-xl font-bold text-[#111315]">
                      {category.title}
                    </h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-md">
                  <CheckCircle2 size={12} />
                  <span>Production</span>
                </span>
              </div>

              <p className="text-stone-600 text-sm leading-relaxed mb-7">
                {category.description}
              </p>
            </div>

            <div className="pt-5 border-t border-stone-100 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-[#FAF9F6] border border-stone-200/90 text-[#111315] font-mono text-xs font-medium rounded-lg hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Professional Soft Skills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35 }}
        className="mt-10 p-8 sm:p-10 bg-white rounded-2xl border border-stone-200/90"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100 mb-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FAF9F6] border border-stone-200 text-[#1E3A8A] flex items-center justify-center">
              <Award size={20} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#111315]">
                Professional & Analytical Strengths
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Core engineering habits that elevate delivery speed and team collaboration.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-stone-400">
            {RESUME_DATA.skills.professional.length} Core Competencies
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {RESUME_DATA.skills.professional.map((skill, idx) => (
            <div
              key={skill}
              className="p-4 bg-[#FAF9F6] hover:bg-white border border-stone-200/80 hover:border-stone-400 rounded-xl transition-all flex flex-col justify-between gap-3"
            >
              <span className="font-mono text-[10px] text-stone-400">
                0{idx + 1}
              </span>
              <span className="font-semibold text-[#111315] text-sm">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Navigation Callout */}
      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        <Link
          to="/experience"
          className="p-8 bg-[#0E1013] text-white rounded-2xl border border-stone-800 hover:border-stone-600 transition-all group flex justify-between items-center"
        >
          <div>
            <span className="font-mono text-[11px] text-stone-400 uppercase tracking-widest">
              Next Step
            </span>
            <h4 className="text-xl font-bold mt-1.5">
              See Skills in Production
            </h4>
            <p className="text-stone-400 text-sm mt-1">
              Explore my engineering contributions at HERO FASHION.
            </p>
          </div>
          <ArrowRight
            size={20}
            className="text-stone-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0"
          />
        </Link>

        <Link
          to="/projects"
          className="p-8 bg-white text-[#111315] rounded-2xl border border-stone-200/90 hover:border-stone-400 transition-all group flex justify-between items-center"
        >
          <div>
            <span className="font-mono text-[11px] text-[#1E3A8A] uppercase tracking-widest font-semibold">
              Portfolio
            </span>
            <h4 className="text-xl font-bold mt-1.5">Explore Built Systems</h4>
            <p className="text-stone-600 text-sm mt-1">
              Browse {RESUME_DATA.projects.length} live applications and repositories.
            </p>
          </div>
          <ArrowRight
            size={20}
            className="text-stone-400 group-hover:text-[#1E3A8A] group-hover:translate-x-1 transition-all shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}
