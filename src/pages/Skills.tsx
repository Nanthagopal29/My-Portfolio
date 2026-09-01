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
  Cpu,
  Layers,
  Server,
  ShieldCheck
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

const skillCategories = [
  { 
    title: "Frontend Development", 
    icon: Layout, 
    skills: RESUME_DATA.skills.frontend, 
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    iconBg: "bg-blue-100 text-blue-600",
    description: "Building responsive, modern, and interactive user interfaces with clean component architectures."
  },
  { 
    title: "Backend Development", 
    icon: Code2, 
    skills: RESUME_DATA.skills.backend, 
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    iconBg: "bg-indigo-100 text-indigo-600",
    description: "Architecting reliable REST APIs, database models, secure authentication, and business logic with Django."
  },
  { 
    title: "Databases & Storage", 
    icon: Database, 
    skills: RESUME_DATA.skills.database, 
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconBg: "bg-emerald-100 text-emerald-600",
    description: "Schema design, writing optimized queries, complex joins, and report generation for business analytics."
  },
  { 
    title: "Tools & Workflow", 
    icon: Wrench, 
    skills: RESUME_DATA.skills.tools, 
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    iconBg: "bg-amber-100 text-amber-600",
    description: "Version control with Git/GitHub, API testing with Postman, and modern web development utilities."
  },
];

export default function Skills() {
  return (
    <div className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle 
        title="Technical Arsenal" 
        subtitle="The technologies, frameworks, databases, and development tools I leverage to build modern web solutions."
      />

      {/* Grid of Categories */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className={`p-4 rounded-2xl ${category.iconBg}`}>
                  <category.icon size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{category.title}</h2>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-0.5">Core Competency</p>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2.5 mb-6">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className={`px-4 py-2 text-xs font-bold rounded-xl border uppercase tracking-wider transition-transform hover:scale-105 ${category.badgeColor}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Production Ready</span>
              <span className="flex items-center gap-1 text-emerald-600 font-bold">
                <CheckCircle2 size={14} /> Active Stack
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Professional Soft Skills */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 p-8 sm:p-12 bg-white rounded-3xl border border-slate-200/80 shadow-xs"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Award size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Professional & Soft Skills</h3>
            <p className="text-sm text-slate-500">Essential qualities that enhance engineering velocity and collaboration.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {RESUME_DATA.skills.professional.map((skill, i) => (
            <div 
              key={skill} 
              className="p-5 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 border border-slate-200/70 rounded-2xl transition-all duration-200 text-center flex flex-col items-center justify-center gap-2 group"
            >
              <div className="w-2 h-2 bg-blue-600 rounded-full group-hover:scale-150 transition-transform" />
              <span className="font-bold text-slate-800 text-sm">{skill}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Experience and Project Navigation Callout */}
      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        <Link 
          to="/experience" 
          className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl hover:shadow-xl transition-all group flex justify-between items-center"
        >
          <div>
            <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">Next</span>
            <h4 className="text-xl font-bold mt-1">See Skills in Action</h4>
            <p className="text-slate-400 text-sm mt-1">Explore my professional work experience at HERO FASHION.</p>
          </div>
          <ArrowRight size={24} className="text-blue-400 group-hover:translate-x-1 transition-transform shrink-0" />
        </Link>

        <Link 
          to="/projects" 
          className="p-8 bg-blue-600 text-white rounded-3xl hover:bg-blue-700 hover:shadow-xl transition-all group flex justify-between items-center"
        >
          <div>
            <span className="text-xs text-blue-200 font-bold uppercase tracking-wider">Portfolio</span>
            <h4 className="text-xl font-bold mt-1">Explore Built Projects</h4>
            <p className="text-blue-100 text-sm mt-1">Browse live systems and code implementations.</p>
          </div>
          <ArrowRight size={24} className="text-white group-hover:translate-x-1 transition-transform shrink-0" />
        </Link>
      </div>
    </div>
  );
}
