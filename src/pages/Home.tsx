import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Github,
  Download,
  Code2,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Layers,
  Sparkles,
  MapPin,
  ShieldCheck,
  Database,
} from "lucide-react";
import { RESUME_DATA } from "../constants";

const capabilities = [
  {
    index: "01",
    icon: Briefcase,
    title: "Production Experience",
    description:
      "Building and optimizing enterprise web applications, role-based auth, and business analytics at HERO FASHION.",
    link: "/experience",
    linkLabel: "View Experience",
  },
  {
    index: "02",
    icon: Layers,
    title: "Full-Stack Architecture",
    description:
      "End-to-end delivery combining Django REST Framework, React, Tailwind CSS, MySQL, and MSSQL.",
    link: "/skills",
    linkLabel: "Explore Stack",
  },
  {
    index: "03",
    icon: Sparkles,
    title: "Client & Product Delivery",
    description:
      "Delivered freelance platforms, AI billing tools, approval portals, and custom enterprise workflow modules.",
    link: "/projects",
    linkLabel: `All ${RESUME_DATA.projects.length} Projects`,
  },
];

export default function Home() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-20 border-b border-stone-200/80 bg-architectural-grid overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAF9F6]/60 to-[#FAF9F6] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 mb-7 bg-white border border-stone-200/90 rounded-full shadow-[0_1px_4px_rgba(17,19,21,0.03)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-stone-700">
                  Available for Full-Time & Freelance Roles
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold text-[#111315] tracking-tight leading-[1.05] mb-6">
                Engineering{" "}
                <span className="font-serif italic font-normal text-[#1E3A8A]">
                  Resilient
                </span>
                <br />
                Full-Stack Systems.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 mb-9 max-w-2xl leading-relaxed">
                I'm{" "}
                <span className="font-semibold text-[#111315]">
                  {RESUME_DATA.name}
                </span>
                , a{" "}
                <span className="font-semibold text-[#111315]">
                  {RESUME_DATA.title}
                </span>{" "}
                with 2+ years of experience crafting scalable web applications,
                REST APIs, and real-time business reporting platforms using
                Python, Django, React, and MySQL.
              </p>

              {/* CTA Actions */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="px-7 py-3.5 bg-[#111315] text-[#FAF9F6] text-sm font-semibold rounded-xl hover:bg-[#1E3A8A] transition-all duration-300 shadow-sm inline-flex items-center gap-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/contact"
                  className="px-7 py-3.5 bg-white text-[#111315] text-sm font-semibold rounded-xl border border-stone-200 hover:border-stone-400 hover:bg-stone-50 transition-all"
                >
                  Get In Touch
                </Link>

                <button
                  onClick={() => window.print()}
                  title="Print or Save Resume as PDF"
                  className="px-5 py-3.5 bg-stone-100/80 text-stone-700 text-sm font-semibold rounded-xl border border-stone-200/70 hover:bg-stone-200/70 hover:text-[#111315] transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Download size={16} />
                  <span>Print CV</span>
                </button>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-3 gap-6 pt-10 mt-11 border-t border-stone-200/90 max-w-lg">
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#111315]">
                    02+
                  </div>
                  <div className="text-xs text-stone-500 font-medium mt-1">
                    Years Experience
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#111315]">
                    {String(RESUME_DATA.projects.length).padStart(2, "0")}+
                  </div>
                  <div className="text-xs text-stone-500 font-medium mt-1">
                    Shipped Projects
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#111315]">
                    85%
                  </div>
                  <div className="text-xs text-stone-500 font-medium mt-1">
                    BCA Distinction
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Engineering Dossier Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_20px_50px_rgba(17,19,21,0.06)] overflow-hidden">
                {/* Visual Workspace Header */}
                <div className="relative h-52 bg-[#111315] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
                    alt="Software Engineering Workspace"
                    className="w-full h-full object-cover opacity-55"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/40 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-widest text-stone-200">
                      Developer Dossier
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/25 font-mono text-[10px] text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Active
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <div className="text-xs font-mono text-stone-300">
                        Current Role
                      </div>
                      <div className="text-lg font-bold tracking-tight">
                        Web Application Developer
                      </div>
                    </div>
                    <span className="text-xs font-mono text-stone-300 bg-white/10 px-2.5 py-1 rounded-md">
                      HERO FASHION
                    </span>
                  </div>
                </div>

                {/* Dossier Body */}
                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/70">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-stone-500 uppercase">
                        <Code2 size={13} className="text-[#1E3A8A]" />
                        <span>Backend</span>
                      </div>
                      <div className="text-sm font-semibold text-[#111315] mt-1">
                        Python & Django DRF
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/70">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-stone-500 uppercase">
                        <Database size={13} className="text-[#1E3A8A]" />
                        <span>Data Layer</span>
                      </div>
                      <div className="text-sm font-semibold text-[#111315] mt-1">
                        MySQL & MSSQL
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between text-xs py-2 border-b border-stone-100">
                      <span className="text-stone-500 font-medium flex items-center gap-2">
                        <ShieldCheck size={14} className="text-stone-400" />
                        Core Focus
                      </span>
                      <span className="font-semibold text-[#111315]">
                        REST APIs, RBAC & BI Reports
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-2 border-b border-stone-100">
                      <span className="text-stone-500 font-medium flex items-center gap-2">
                        <MapPin size={14} className="text-stone-400" />
                        Location
                      </span>
                      <span className="font-semibold text-[#111315]">
                        {RESUME_DATA.contact.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={RESUME_DATA.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 hover:text-[#1E3A8A] transition-colors"
                    >
                      <Github size={15} />
                      <span>github.com/Nanthagopal29</span>
                    </a>
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
                    >
                      <span>Full Profile</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E3A8A] font-semibold mb-2">
              Expertise
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111315] tracking-tight">
              Disciplines & Engineering Focus
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            Delivering structured backend services, responsive React interfaces, and reliable SQL reporting pipelines.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map((item) => (
            <Link
              key={item.index}
              to={item.link}
              className="group bg-white p-8 rounded-2xl border border-stone-200/90 hover:border-stone-400/80 shadow-[0_2px_10px_rgba(17,19,21,0.02)] hover:shadow-[0_12px_30px_rgba(17,19,21,0.06)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-7">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF9F6] border border-stone-200/80 text-[#111315] flex items-center justify-center group-hover:bg-[#111315] group-hover:text-white transition-colors duration-300">
                    <item.icon size={20} />
                  </div>
                  <span className="font-mono text-xs font-semibold text-stone-400">
                    {item.index}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#111315] mb-2.5 group-hover:text-[#1E3A8A] transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315] group-hover:text-[#1E3A8A] pt-4 border-t border-stone-100">
                <span>{item.linkLabel}</span>
                <ChevronRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dark Selected Works Section */}
      <section className="bg-[#0E1013] text-[#FAF9F6] py-24 bg-dark-grid border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-stone-400 mb-3">
                <span className="w-5 h-[1px] bg-stone-500" />
                <span>Selected Works</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Production Systems &{" "}
                <span className="font-serif italic font-normal text-stone-300">
                  Client Software
                </span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 border border-stone-700/80 text-xs font-semibold text-stone-200 hover:bg-stone-800 hover:text-white transition-all w-fit"
            >
              <span>View All {RESUME_DATA.projects.length} Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESUME_DATA.projects.slice(0, 6).map((project, index) => (
              <div
                key={project.title}
                className="group bg-[#15181C] rounded-2xl overflow-hidden border border-stone-800 hover:border-stone-600 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] relative overflow-hidden bg-stone-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#15181C] via-transparent to-transparent" />
                    <span className="absolute top-3.5 right-3.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] text-stone-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {project.isFreelance && (
                      <span className="absolute top-3.5 left-3.5 bg-amber-500/90 text-[#111315] text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded">
                        Freelance
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                            tag === "Freelance"
                              ? "bg-amber-500/10 text-amber-300 border-amber-500/25"
                              : "bg-stone-800/80 text-stone-300 border-stone-700/80"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-stone-400 text-xs leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-stone-800/80 flex items-center justify-between">
                  <a
                    href={project.githubUrl || RESUME_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-stone-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Github size={14} />
                    <span>Repository</span>
                  </a>
                  <Link
                    to="/projects"
                    className="text-xs font-semibold text-stone-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-white rounded-2xl border border-stone-200/90 p-8 sm:p-12 lg:p-14 shadow-[0_8px_30px_rgba(17,19,21,0.04)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E3A8A] font-semibold mb-2">
              Open to Collaborations
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#111315] tracking-tight mb-3">
              Looking for a{" "}
              <span className="font-serif italic font-normal text-[#1E3A8A]">
                dedicated
              </span>{" "}
              full-stack engineer?
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Available for full-time software engineering roles, remote teams, and custom Django/React client platforms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/contact"
              className="px-7 py-3.5 bg-[#111315] text-[#FAF9F6] text-sm font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors inline-flex items-center gap-2"
            >
              <span>Schedule a Chat</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#FAF9F6] text-[#111315] text-sm font-semibold rounded-xl border border-stone-200 hover:border-stone-400 transition-colors inline-flex items-center gap-2"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
