"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Briefcase, Code2, GraduationCap, Layers3, PenTool } from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  TbBrandBootstrap,
  TbBrandCss3,
  TbBrandFirebase,
  TbBrandGithub,
  TbBrandHtml5,
  TbBrandJavascript,
  TbBrandMysql,
  TbBrandNextjs,
  TbBrandNodejs,
  TbBrandPython,
  TbBrandReact,
  TbBrandSupabase,
  TbBrandTailwind,
  TbBrandWordpress,
  TbBrandCpp,
  TbChartBar,
} from "react-icons/tb";
import { resume } from "@/data/resume";

export default function About() {
  const skills = [
    {
      title: "Full Stack Developer",
      subtitle: "Frontend to backend delivery",
      icon: Code2,
    },
    {
      title: "MERN Stack Developer",
      subtitle: "MongoDB • Express • React • Node.js",
      icon: Layers3,
    },
    {
      title: "UI/UX Developer",
      subtitle: "Intuitive interfaces and clean layouts",
      icon: PenTool,
    },
    {
      title: "System Design Fundamentals",
      subtitle: "Scalable architecture and API planning",
      icon: BrainCircuit,
    },
  ];

  const technologies = [
    { name: "HTML", icon: TbBrandHtml5 },
    { name: "CSS", icon: TbBrandCss3 },
    { name: "JavaScript", icon: TbBrandJavascript },
    { name: "Java", icon: FaJava },
    { name: "Python", icon: TbBrandPython },
    { name: "C++", icon: TbBrandCpp },
    { name: "Chart.js", icon: TbChartBar },
    { name: "MySQL", icon: TbBrandMysql },
    { name: "Node.js", icon: TbBrandNodejs },
    { name: "React.js", icon: TbBrandReact },
    { name: "GitHub", icon: TbBrandGithub },
    { name: "Supabase", icon: TbBrandSupabase },
    { name: "Tailwind CSS", icon: TbBrandTailwind },
    { name: "Bootstrap", icon: TbBrandBootstrap },
    { name: "Firebase", icon: TbBrandFirebase },
    { name: "Next.js", icon: TbBrandNextjs },
    { name: "WordPress", icon: TbBrandWordpress },
  ];

  const marqueeTechnologies = [...technologies, ...technologies];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-accent">Me</span></h2>
          <div className="w-20 h-1 bg-accent rounded-full mb-8" />
          <p className="text-lg text-subtext max-w-3xl leading-relaxed">
            {resume.about}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          id="skills"
          className="mb-16 scroll-mt-28 md:scroll-mt-32"
        >
          <h3 className="mb-6 text-3xl font-bold">Skills</h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.title}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-secondary/20 p-5 transition-colors hover:border-white/15 hover:bg-secondary/30"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                    <Icon size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-white leading-tight">
                      {skill.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-subtext">
                      {skill.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-white">Technologies</h3>
            <p className="mt-2 max-w-3xl text-sm text-subtext">
              A quick view of the tools and platforms I use across frontend, backend, and project delivery.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-secondary/15 py-5">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

            <div className="skills-marquee-track flex w-max gap-3 px-4">
              {marqueeTechnologies.map((tech, index) => {
                const Icon = tech.icon;

                return (
                  <div
                    key={`${tech.name}-${index}`}
                    className="flex min-w-[150px] items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white shadow-[0_6px_24px_rgba(0,0,0,0.2)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                      <Icon size={20} />
                    </span>
                    <span className="text-sm font-medium leading-tight text-white/90">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="space-y-16">
          {/* Education */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="education"
            className="scroll-mt-28 md:scroll-mt-32"
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-accent" size={28} />
              <h3 className="text-3xl font-bold">Education</h3>
            </div>
            
            <div className="space-y-6">
              {resume.education.map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-secondary/30 border border-white/5 backdrop-blur-sm hover:border-white/20 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{item.degree}</h4>
                      <div className="text-md font-medium text-accent mb-2">{item.focus}</div>
                      <p className="text-sm text-subtext">{item.school}</p>
                    </div>
                    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/70 w-max">
                      {item.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.35 }}
            id="experience"
            className="scroll-mt-28 md:scroll-mt-32"
          >
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-accent" size={28} />
              <h3 className="text-3xl font-bold">Experience</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
              {resume.experience.map((item, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-secondary group-hover:bg-accent group-hover:border-accent text-white group-hover:text-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-300 z-10">
                    <div className="w-3 h-3 bg-white group-hover:bg-background rounded-full transition-colors duration-300" />
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-secondary/30 border border-white/5 backdrop-blur-sm group-hover:border-accent/30 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,212,0,0.05)]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                      <h4 className="text-xl font-bold text-white">{item.role}</h4>
                      <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">{item.period}</span>
                    </div>
                    <div className="text-md font-medium text-white/70 mb-4">{item.company}</div>
                    <ul className="space-y-3 text-subtext text-sm leading-relaxed">
                      {item.responsibilities.map((responsibility, responsibilityIdx) => (
                        <li key={responsibilityIdx} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
