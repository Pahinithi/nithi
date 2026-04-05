import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiArrowRight, FiBookOpen, FiDownload, FiExternalLink } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaMediumM, FaYoutube } from 'react-icons/fa';
import { PageTransition, ScrollReveal } from '../components/UI';
import { experiences, education } from '../data/experience';

const socials = [
  { icon: FaGithub, href: 'https://github.com/Pahinithi', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/pahirathan-nithilan', label: 'LinkedIn' },
  { icon: FaMediumM, href: 'https://pahinithi.medium.com', label: 'Medium' },
  { icon: FaYoutube, href: 'https://www.youtube.com/@TechArrear/featured', label: 'YouTube' },
];

const typeColors = {
  'Full-time': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'Internship': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Freelance': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  'Creator': 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
                {/* Image */}
                <div className="shrink-0">
                  <div className="relative group">
                    <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-accent/30 via-purple-500/20 to-pink-500/10 blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border border-white/10">
                      <img src="/profile.jpg" alt="Nithilan Pahirathan" className="w-full h-full object-cover object-top" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <span className="inline-block px-3 py-1 rounded-lg text-[11px] font-semibold tracking-widest uppercase bg-accent/10 text-accent border border-accent/20 mb-3">About Me</span>
                  <h1 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl mb-2">Nithilan Pahirathan</h1>
                  <p className="text-gray-400 text-sm sm:text-base mb-4">AI/ML Engineer, Data Scientist & Tech YouTuber from Sri Lanka</p>

                  {/* Quick Info Row */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm text-gray-400 mb-5">
                    <span className="flex items-center gap-1.5"><FiMapPin className="w-3.5 h-3.5 text-accent" />Colombo, Sri Lanka</span>
                    <span className="flex items-center gap-1.5"><FiMail className="w-3.5 h-3.5 text-accent" />nithilan32@gmail.com</span>
                    <span className="flex items-center gap-1.5"><FiPhone className="w-3.5 h-3.5 text-accent" />+94 768078742</span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    {socials.map((s, i) => (
                      <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.06] text-gray-400 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all">
                        <s.icon className="w-4 h-4" />
                      </a>
                    ))}
                    <a href="/Nithilan_Resume.pdf" download className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent border border-accent/20 text-sm font-medium hover:bg-accent/15 hover:border-accent/30 transition-all">
                      <FiDownload className="w-3.5 h-3.5" />Resume
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bio */}
      <section className="py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card p-6 sm:p-8">
              <h2 className="font-display font-semibold text-white text-lg mb-4">About</h2>
              <div className="space-y-3 text-gray-400 text-[0.92rem] leading-relaxed">
                <p>
                  AI and Data Science professional specialising in end-to-end ML pipelines, statistical analysis, and AI-powered product development. Experienced in designing, training, and deploying models across Computer Vision, NLP, and LLM-driven automation on Azure and GCP. Focused on turning complex data into actionable insights and scalable AI systems.
                </p>
                <p>
                  I run <a href="https://www.youtube.com/@TechArrear/featured" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Tech Arrear</a>, a YouTube channel dedicated to making AI and tech accessible to everyone through Tamil-language content.
                </p>
                <p>
                  I also have a strong interest in Data Science, applying statistical methods, data visualization, and predictive analytics to uncover insights and drive decision-making. Outside of my full-time role, I take on freelance AI/ML projects, helping clients build custom solutions across computer vision, NLP, and data analytics.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Experience */}
      <section className="py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display font-bold text-white text-2xl sm:text-3xl text-center mb-8">Experience</h2>
          </ScrollReveal>

          {/* Timeline */}
          <div className="relative">
            {/* Line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent" />

            <div className="space-y-4">
              {experiences.map((exp, i) => (
                <ScrollReveal key={exp.id} delay={i * 0.07}>
                  <div className="relative md:pl-20">
                    {/* Dot */}
                    <div className="hidden md:flex absolute left-[26px] top-6 w-3.5 h-3.5 rounded-full border-2 border-accent bg-dark-950 z-10" />

                    <div className="glass-card p-5 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 mb-3">
                        <div>
                          <h3 className="font-display font-semibold text-white text-base sm:text-[1.05rem]">{exp.role}</h3>
                          <p className="text-accent text-sm">{exp.company}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${typeColors[exp.type] || typeColors['Full-time']}`}>
                            {exp.type}
                          </span>
                          <span className="text-gray-500 text-xs font-mono whitespace-nowrap">{exp.period}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 text-[0.85rem] leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education + Resume */}
      <section className="py-6 pb-16 lg:pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {/* Education */}
            <ScrollReveal>
              <div className="glass-card p-6 sm:p-7 h-full">
                <h3 className="font-display font-semibold text-white text-lg mb-5">Education</h3>
                <div className="space-y-5">
                  {education.map((edu, i) => (
                    <div key={edu.id} className={i > 0 ? 'border-t border-white/5 pt-5' : ''}>
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                          <FiBookOpen className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold text-sm leading-snug">{edu.degree}</h4>
                          <p className="text-accent text-sm">{edu.institution}</p>
                          <p className="text-gray-500 text-xs font-mono mt-0.5">{edu.period}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Resume Card */}
            <ScrollReveal delay={0.1}>
              <div className="glass-card p-6 sm:p-7 h-full flex flex-col">
                <h3 className="font-display font-semibold text-white text-lg mb-3">Resume</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                  Want a detailed look at my background, skills, and experience? Download my latest resume below.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="/Nithilan_Resume.pdf" download
                    className="btn-accent text-sm py-2.5 justify-center flex-1">
                    <FiDownload className="w-4 h-4" />Download Resume
                  </a>
                  <a href="/Nithilan_Resume.pdf" target="_blank" rel="noopener noreferrer"
                    className="btn-outline text-sm py-2.5 justify-center flex-1">
                    <FiExternalLink className="w-4 h-4" />View PDF
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* CTA */}
          <ScrollReveal>
            <div className="mt-8 text-center">
              <Link to="/contact" className="btn-outline">
                Get in Touch <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
