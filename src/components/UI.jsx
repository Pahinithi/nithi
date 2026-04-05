import { motion } from 'framer-motion';

// ── ScrollReveal ────────────────────────────
export function ScrollReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── PageTransition ──────────────────────────
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

// ── SectionTitle ────────────────────────────
export function SectionTitle({ label, title, subtitle, center = true }) {
  return (
    <ScrollReveal className={`mb-12 lg:mb-16 ${center ? 'text-center' : ''}`}>
      {label && (
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-accent/10 text-accent border border-accent/20 mb-4">
          {label}
        </span>
      )}
      <h2 className="font-display font-bold text-white fluid-heading mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 fluid-subheading max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}

// ── ProjectCard ─────────────────────────────
export function ProjectCard({ project, index = 0 }) {
  const categoryColorMap = {
    'Machine Learning': 'from-blue-500/20 to-cyan-500/5 border-blue-500/15',
    'Deep Learning': 'from-violet-500/20 to-purple-500/5 border-violet-500/15',
    'LLM & NLP': 'from-amber-500/20 to-orange-500/5 border-amber-500/15',
    'Generative AI': 'from-pink-500/20 to-rose-500/5 border-pink-500/15',
    'Computer Vision': 'from-emerald-500/20 to-green-500/5 border-emerald-500/15',
    'Featured': 'from-cyan-500/20 to-blue-500/5 border-cyan-500/15',
    'Web Development': 'from-teal-500/20 to-cyan-500/5 border-teal-500/15',
  };
  const catStyle = categoryColorMap[project.category] || 'from-accent/20 to-blue-500/5 border-accent/15';

  return (
    <ScrollReveal delay={index * 0.06}>
      <div className="glass-card group overflow-hidden h-full flex flex-col relative">
        {/* Top gradient accent bar */}
        <div className={`h-1 w-full bg-gradient-to-r ${catStyle}`} />

        {/* Content */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col">
          {/* Category + Index */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold tracking-widest uppercase text-accent/60 font-mono">
              {project.category}
            </span>
            <span className="text-[10px] font-mono text-gray-600">
              #{String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h3 className="font-display font-semibold text-white text-[1.05rem] mb-2 group-hover:text-accent transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-gray-400 text-[0.82rem] leading-relaxed mb-4 flex-1">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-badge text-[11px]">
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 pt-3 border-t border-white/5">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-accent transition-all flex items-center gap-1.5 hover:translate-x-0.5">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Source Code
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-accent transition-all flex items-center gap-1.5 hover:translate-x-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

// ── StatsBar ────────────────────────────────
export function StatsBar() {
  const stats = [
    { value: '40+', label: 'Projects' },
    { value: '2+', label: 'Years Experience' },
    { value: '6', label: 'AI Domains' },
    { value: '500+', label: 'GitHub Commits' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
      {stats.map((stat, i) => (
        <ScrollReveal key={i} delay={i * 0.1}>
          <div className="glass-card text-center py-6 px-4">
            <div className="font-display font-bold text-2xl lg:text-3xl gradient-text-accent mb-1">
              {stat.value}
            </div>
            <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
