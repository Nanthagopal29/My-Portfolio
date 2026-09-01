import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Github, 
  Download, 
  Code2, 
  ChevronRight, 
  ArrowRight,
  Briefcase,
  Layers,
  GraduationCap,
  Sparkles,
  ExternalLink
} from "lucide-react";
import { RESUME_DATA } from "../constants";

export default function Home() {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="pt-28 md:pt-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-bold text-blue-700 uppercase bg-blue-50 border border-blue-100 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Opportunities
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Building Robust <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Full Stack
              </span> Solutions
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
              Hi, I'm <span className="font-bold text-slate-900">{RESUME_DATA.name}</span>. 
              A passionate <span className="font-semibold text-blue-600">{RESUME_DATA.title}</span> dedicated to crafting high-performance web applications with Python, Django, React, and modern databases.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/projects" 
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2"
              >
                Explore Projects
                <ArrowRight size={18} />
              </Link>
              
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-white text-slate-800 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                Get In Touch
              </Link>

              <button 
                className="px-6 py-4 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-all flex items-center gap-2 cursor-pointer"
                onClick={() => window.print()}
                title="Print or Save CV"
              >
                <Download size={18} />
                <span className="hidden sm:inline">Download CV</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-slate-200/80 mt-10">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">2+</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Years Pro Exp</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{RESUME_DATA.projects.length}+</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Key Projects</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">85%</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Academic Score</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-blue-100 via-indigo-100 to-slate-200 rounded-3xl overflow-hidden shadow-2xl relative group border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop" 
                alt="Developer Profile"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply pointer-events-none" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 w-max">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <Code2 size={24} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Core Tech</div>
                  <div className="text-base font-bold text-slate-900">Python • Django • React</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights / Section Previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Briefcase size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Work Experience</h2>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              Currently working at <strong>HERO FASHION</strong> creating full-stack web applications, REST APIs, and authentication workflows.
            </p>
            <Link to="/experience" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
              View Experience <ChevronRight size={16} />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Layers size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Technical Skills</h2>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              Proficient in Frontend (React, Tailwind), Backend (Python, Django), Databases (MySQL, MSSQL), and Git tools.
            </p>
            <Link to="/skills" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
              Explore Skills <ChevronRight size={16} />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Sparkles size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Featured Projects</h2>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              Including the freelance Vaishan Project, Advance Approval Portal, AI Bill, and enterprise software modules.
            </p>
            <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
              View All {RESUME_DATA.projects.length} Projects <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Teaser */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-blue-400 font-bold text-sm tracking-wider uppercase">Portfolio</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Selected Works</h2>
            </div>
            <Link 
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300"
            >
              See all {RESUME_DATA.projects.length} projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESUME_DATA.projects.slice(0, 6).map((project) => (
              <div 
                key={project.title}
                className="bg-slate-800/80 rounded-2xl overflow-hidden border border-slate-700/80 hover:border-blue-500/50 transition-all flex flex-col justify-between"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {project.isFreelance && (
                    <span className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow">
                      Freelance
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            tag === "Freelance"
                              ? "bg-amber-400/20 text-amber-300"
                              : "text-blue-400 bg-blue-400/10"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                    <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                    <a
                      href={project.githubUrl || RESUME_DATA.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-slate-300 hover:text-white inline-flex items-center gap-1.5"
                    >
                      <Github size={14} /> Repo
                    </a>
                    <Link 
                      to="/projects"
                      className="text-xs font-bold text-blue-400 hover:underline inline-flex items-center gap-1"
                    >
                      Details <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Connect Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-3xl font-extrabold mb-3">Looking for a full stack developer?</h2>
            <p className="text-blue-100 text-base leading-relaxed">
              I am open to new full-time positions, remote opportunities, and exciting collaborative projects.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-white text-blue-700 font-bold rounded-2xl shadow-md hover:bg-blue-50 transition-all"
            >
              Contact Me Now
            </Link>
            <a 
              href={RESUME_DATA.contact.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-4 bg-blue-800/80 text-white font-bold rounded-2xl border border-blue-400/30 hover:bg-blue-800 transition-all flex items-center gap-2"
            >
              <Github size={18} />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
