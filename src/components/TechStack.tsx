"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Heart } from "lucide-react";
import { resume } from "@/data/resume";

const visibleProjects = resume.projects.slice(0, 5);
const marqueeProjects = [...visibleProjects, ...visibleProjects];

export default function TechStack() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,212,0,0.08),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_30%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Projects</h2>
            <div className="w-20 h-1 bg-accent rounded-full" />
          </div>
        </motion.div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f0f0f] p-3 sm:p-4 md:p-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="projects-marquee-track group flex w-max gap-4 sm:gap-6 pr-4 sm:pr-6">
            {marqueeProjects.map((project, index) => {
              const number = String((index % visibleProjects.length) + 1).padStart(2, "0");

              return (
                <motion.a
                  key={`${project.title}-${index}`}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex w-[82vw] max-w-[320px] sm:w-[320px] md:w-[380px] flex-shrink-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-secondary/30 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
                >
                  <div className="relative flex h-full w-full flex-col min-h-[340px] sm:min-h-[400px]">
                    <div className="relative h-[170px] sm:h-[190px] md:h-[205px] overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url(${project.image})` }}
                        aria-hidden="true"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/55" />
                      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-white/80 backdrop-blur-md">
                          Project {number}
                        </div>
                        <ArrowUpRight size={16} className="sm:size-[18px] text-accent" />
                      </div>
                      <div className="absolute inset-x-4 bottom-4 space-y-3">
                        <p className="inline-flex w-max items-center rounded-full border border-accent/20 bg-black/70 px-3 py-1 text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-accent/90 backdrop-blur-md">
                          Live Site
                        </p>
                        <h3 className="max-w-[13ch] text-xl sm:text-2xl md:text-[2rem] font-bold leading-[1.05] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 border-t border-white/10 bg-black/88 p-4 sm:p-5 md:p-6">
                      <p className="text-xs sm:text-sm text-white/78 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] sm:text-xs text-white/78 backdrop-blur-md">
                          <Eye size={12} className="text-accent sm:size-[13px]" />
                          Visit live page
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] sm:text-xs text-white/78 backdrop-blur-md">
                          <Heart size={12} className="text-accent sm:size-[13px]" />
                          {project.stack}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
