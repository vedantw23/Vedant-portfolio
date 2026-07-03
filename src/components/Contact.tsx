"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { resume } from "@/data/resume";

export default function Contact() {
  const composeEmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    resume.email
  )}&su=${encodeURIComponent("Portfolio Inquiry")}&body=${encodeURIComponent(
    "Hi Vedant,\n\nI came across your portfolio and would like to connect."
  )}`;
  const whatsappHref = `https://wa.me/919420309380?text=${encodeURIComponent(
    "Hi Vedant, I came across your portfolio and would like to connect."
  )}`;

  const handleComposeEmail = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.open(composeEmailHref, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl pointer-events-none -z-10">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-accent">Touch</span></h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6" />
          <p className="text-subtext max-w-2xl mx-auto">
            Open to internships, freelance collaboration, project reviews, and
            conversations around full-stack development, data work, and useful
            software.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6 sm:space-y-8"
          >
            <a
              href={composeEmailHref}
              onClick={handleComposeEmail}
              className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30 border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Mail className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Email</h4>
                <span className="text-subtext hover:text-accent transition-colors">
                  {resume.email}
                </span>
              </div>
            </a>
            
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30 border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Phone className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Phone</h4>
                <span className="text-subtext">
                  {resume.phone}
                </span>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30 border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <MapPin className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Location</h4>
                <span className="text-subtext">{resume.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href={resume.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-accent hover:text-background transition-colors border border-white/10">
                <FaLinkedin size={20} />
              </a>
              <a href={resume.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-accent hover:text-background transition-colors border border-white/10">
                <FaGithub size={20} />
              </a>
              <a href={resume.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode profile" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-accent hover:text-background transition-colors border border-white/10">
                <SiLeetcode size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="p-5 sm:p-6 md:p-8 rounded-3xl bg-[#111111] border border-white/10 relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[50px] -z-10" />
              <div className="flex flex-col gap-6 h-full">
              <div>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-subtext mb-3">Direct Reach</p>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">Fastest ways to connect</h3>
                  <p className="text-subtext max-w-2xl leading-relaxed">
                    Use any of the channels below to reach Vedant for internships, freelance collaboration, project feedback, or software opportunities.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <a href={composeEmailHref} onClick={handleComposeEmail} className="group rounded-2xl border border-white/5 bg-secondary/30 p-4 sm:p-5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-subtext mb-1">Email</p>
                        <p className="text-white font-medium">{resume.email}</p>
                      </div>
                      <ArrowRight size={18} className="text-accent group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                  <a href={resume.linkedin} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-white/5 bg-secondary/30 p-4 sm:p-5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-subtext mb-1">LinkedIn</p>
                        <p className="text-white font-medium">Connect</p>
                      </div>
                      <ArrowRight size={18} className="text-accent group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                  <a href={resume.github} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-white/5 bg-secondary/30 p-4 sm:p-5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-subtext mb-1">GitHub</p>
                        <p className="text-white font-medium">Source</p>
                      </div>
                      <ArrowRight size={18} className="text-accent group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                  <a href={resume.leetcode} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-white/5 bg-secondary/30 p-4 sm:p-5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-subtext mb-1">LeetCode</p>
                        <p className="text-white font-medium">Practice</p>
                      </div>
                      <ArrowRight size={18} className="text-accent group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                  <div className="rounded-2xl border border-white/5 bg-secondary/30 p-4 sm:p-5">
                    <p className="text-sm text-subtext mb-1">Location</p>
                    <p className="text-white font-medium">{resume.location}</p>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on WhatsApp"
                  className="group flex items-center justify-between gap-4 rounded-[2rem] border border-emerald-500/20 bg-[#0c140d] px-5 py-5 sm:px-6 sm:py-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 shadow-[0_0_0_1px_rgba(34,197,94,0.08)]"
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="flex h-16 w-16 sm:h-[4.25rem] sm:w-[4.25rem] items-center justify-center rounded-[1.25rem] border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                      <FaWhatsapp size={28} />
                    </div>
                    <div className="min-w-0">
                      <p className="mb-2 text-xs uppercase tracking-[0.35em] text-emerald-400/90">
                        Instant Chat
                      </p>
                      <h4 className="text-2xl sm:text-[2rem] font-bold text-white leading-none">
                        WhatsApp
                      </h4>
                      <p className="mt-2 text-sm sm:text-base text-subtext">
                        Start a direct conversation instantly
                      </p>
                    </div>
                  </div>
                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 transition-transform duration-300 group-hover:translate-x-1">
                    <FaWhatsapp size={24} />
                  </div>
                </a>

                <div className="flex flex-wrap gap-3 mt-auto">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-subtext">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Full Stack
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-subtext">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Web Development
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-subtext">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Data Projects
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
