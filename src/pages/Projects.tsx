import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ExternalLink, Github, ArrowRight, Sparkles } from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  // Extract all unique tags
  const allTags = ["All", ...Array.from(new Set(RESUME_DATA.projects.flatMap((p) => p.tags)))];

  const filteredProjects =
    selectedTag === "All"
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((p) => p.tags.includes(selectedTag));

  return (
    <div className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle 
        title="Featured Projects" 
        subtitle="A showcase of full-stack web applications, business portals, enterprise backends, and freelance software."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedTag === tag
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tag === "Freelance" ? "⭐ Freelance" : tag}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.title}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className={`group bg-white rounded-3xl overflow-hidden border shadow-xs hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between relative ${
              project.isFreelance ? "border-amber-300 ring-2 ring-amber-400/20" : "border-slate-200/80"
            }`}
          >
            <div>
              {/* Freelance Badge */}
              {project.isFreelance && (
                <div className="absolute top-4 left-4 z-10 bg-amber-500 text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles size={12} />
                  Freelance Project
                </div>
              )}

              {/* Project Image */}
              <div className="aspect-video overflow-hidden relative bg-slate-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a
                    href={project.githubUrl || RESUME_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-slate-900 hover:bg-white transition-colors flex items-center gap-2 text-xs font-bold shadow"
                  >
                    <Github size={16} /> View Repository
                  </a>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-7">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${
                        tag === "Freelance"
                          ? "bg-amber-50 text-amber-800 border-amber-200 font-extrabold"
                          : "bg-blue-50 text-blue-700 border-blue-100"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-7 pb-7 pt-2 flex items-center justify-between border-t border-slate-100">
              <a 
                href={project.githubUrl || RESUME_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 hover:text-blue-600 transition-colors"
              >
                <Github size={16} />
                <span>GitHub Repo</span>
              </a>

              <Link
                to="/contact"
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                Inquire <ArrowRight size={12} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl">
        <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">Have a project or freelance work in mind?</h3>
        <p className="text-slate-400 text-base max-w-xl mx-auto mb-8 leading-relaxed">
          Whether you need a full-stack Django/React platform, custom workflow dashboard, or API integration, let's discuss your requirements.
        </p>
        <Link 
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
        >
          Start a Conversation <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
