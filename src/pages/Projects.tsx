import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import {
  Github,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  X,
  FolderGit2,
} from "lucide-react";
import { RESUME_DATA } from "../constants";
import { SectionTitle } from "../components/SectionTitle";

type Project = (typeof RESUME_DATA.projects)[number];

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const allTags = [
    "All",
    ...Array.from(new Set(RESUME_DATA.projects.flatMap((p) => p.tags))),
  ];

  const filteredProjects =
    selectedTag === "All"
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((p) => p.tags.includes(selectedTag));

  return (
    <div className="pt-32 md:pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Selected Works"
        title="Featured Projects"
        subtitle="A curated archive of full-stack web applications, business portals, REST API services, and freelance software."
      />

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#111315] text-[#FAF9F6] border-[#111315] shadow-xs"
                    : "bg-white text-stone-600 border-stone-200/90 hover:border-stone-400 hover:text-[#111315]"
                }`}
              >
                {tag === "Freelance" ? "★ Freelance" : tag}
              </button>
            );
          })}
        </div>

        <div className="font-mono text-xs text-stone-500 shrink-0">
          Showing{" "}
          <span className="font-semibold text-[#111315]">
            {filteredProjects.length}
          </span>{" "}
          of {RESUME_DATA.projects.length}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.title}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.03 }}
            className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between relative shadow-[0_2px_10px_rgba(17,19,21,0.02)] hover:shadow-[0_16px_36px_rgba(17,19,21,0.07)] ${
              project.isFreelance
                ? "border-amber-300/90 hover:border-amber-400"
                : "border-stone-200/90 hover:border-stone-400"
            }`}
          >
            <div>
              {/* Project Image */}
              <div
                onClick={() => setActiveProject(project)}
                className="aspect-[16/10] overflow-hidden relative bg-stone-100 cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                  <span className="px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-lg text-[#111315] text-xs font-semibold shadow-sm inline-flex items-center gap-1.5">
                    <span>Quick View</span>
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                {project.isFreelance && (
                  <div className="absolute top-3.5 left-3.5 z-10 bg-amber-500 text-[#111315] font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                    <Sparkles size={11} />
                    <span>Freelance</span>
                  </div>
                )}

                <span className="absolute top-3.5 right-3.5 px-2 py-0.5 rounded bg-[#111315]/70 backdrop-blur-sm font-mono text-[10px] text-stone-200">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Project Body */}
              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`font-mono text-[10px] font-medium px-2.5 py-0.5 rounded-md border ${
                        tag === "Freelance"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-[#FAF9F6] text-stone-600 border-stone-200/80"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  onClick={() => setActiveProject(project)}
                  className="text-lg font-bold text-[#111315] mb-2 group-hover:text-[#1E3A8A] transition-colors cursor-pointer"
                >
                  {project.title}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-6 py-4 flex items-center justify-between border-t border-stone-100 bg-[#FAF9F6]/50">
              <a
                href={project.githubUrl || RESUME_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#111315] hover:text-[#1E3A8A] transition-colors"
              >
                <Github size={15} />
                <span>GitHub Repo</span>
              </a>

              <button
                onClick={() => setActiveProject(project)}
                className="text-xs font-semibold text-stone-500 hover:text-[#111315] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Details</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 bg-[#0E1013] text-white rounded-2xl border border-stone-800 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2">
            Custom Software
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            Have a project or system architecture in mind?
          </h3>
          <p className="text-stone-400 text-sm leading-relaxed">
            Whether you need a full-stack Django/React portal, automated billing
            module, or API integration, let's discuss your requirements.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FAF9F6] text-[#111315] font-semibold rounded-xl hover:bg-blue-500 hover:text-white transition-all text-sm shrink-0"
        >
          <span>Start a Conversation</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Project Quick-View Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-xl w-full overflow-hidden border border-stone-200 shadow-2xl"
            >
              <div className="relative aspect-video bg-stone-100">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-7 space-y-5">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2.5 py-0.5 rounded-md bg-[#FAF9F6] border border-stone-200 text-stone-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-[#111315]">
                    {activeProject.title}
                  </h3>
                </div>

                <p className="text-stone-600 text-sm leading-relaxed">
                  {activeProject.description}
                </p>

                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={activeProject.githubUrl || RESUME_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111315] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors"
                  >
                    <FolderGit2 size={15} />
                    <span>Open Repository</span>
                    <ArrowUpRight size={14} />
                  </a>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FAF9F6] border border-stone-200 text-[#111315] text-xs font-semibold rounded-xl hover:border-stone-400 transition-colors"
                  >
                    <span>Inquire About Similar Work</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
