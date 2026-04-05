import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { PageTransition, ScrollReveal } from '../components/UI';

const roles = ['AI/ML Engineer', 'Data Scientist', 'Tech YouTuber'];

function useTypewriter(words) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const cw = words[wordIndex]; let t;
    if (!isDeleting && text === cw) t = setTimeout(() => setIsDeleting(true), 2000);
    else if (isDeleting && text === '') { setIsDeleting(false); setWordIndex((p) => (p + 1) % words.length); }
    else t = setTimeout(() => setText(isDeleting ? cw.substring(0, text.length - 1) : cw.substring(0, text.length + 1)), isDeleting ? 60 : 100);
    return () => clearTimeout(t);
  }, [text, isDeleting, wordIndex, words]);
  return text;
}

function Particles() {
  return (<div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 20 }).map((_, i) => (<div key={i} className="particle" style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%`, animationDelay: `${Math.random()*8}s`, animationDuration: `${6+Math.random()*6}s`, opacity: 0.08+Math.random()*0.18, width: `${2+Math.random()*4}px`, height: `${2+Math.random()*4}px` }} />))}
  </div>);
}

export default function Home() {
  const typedText = useTypewriter(roles);
  const heroSocials = [
    { icon: FaGithub, href: 'https://github.com/Pahinithi', label: 'GitHub' },
    { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/pahirathan-nithilan', label: 'LinkedIn' },
    { icon: FaYoutube, href: 'https://www.youtube.com/@TechArrear/featured', label: 'YouTube' },
  ];

  return (
    <PageTransition>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="hero-mesh" /><Particles />
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
          <svg width="100%" height="100%"><defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/></svg>
        </div>
        <div className="glow-orb w-[600px] h-[600px] bg-accent top-[-15%] right-[-15%]" />
        <div className="glow-orb w-[500px] h-[500px] bg-purple-600 bottom-[5%] left-[-10%]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-0 lg:pb-0 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-accent/10 text-accent border border-accent/20 mb-6">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />Available for opportunities
                </span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)', lineHeight: 1.05 }}>
                Hi, I&apos;m <span className="gradient-text">Nithilan</span>
              </motion.h1>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mb-6 h-10 sm:h-12">
                <span className="font-display font-semibold text-accent/90" style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)' }}>{typedText}<span className="typewriter-cursor" /></span>
              </motion.div>
              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-gray-400 max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0" style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)' }}>
                AI/ML Engineer skilled in developing and deploying scalable AI applications across Machine Learning, Deep Learning, Generative AI, LLM, Computer Vision, and NLP.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
                <Link to="/projects/ai" className="btn-accent">View My Work <FiArrowRight className="w-4 h-4" /></Link>
                <Link to="/contact" className="btn-outline"><FiMail className="w-4 h-4" /> Contact Me</Link>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-3 justify-center lg:justify-start">
                {heroSocials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] text-gray-400 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all"><s.icon className="w-4.5 h-4.5" /></a>
                ))}
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="shrink-0 hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-purple-500/10 to-transparent blur-2xl" />
                <div className="relative w-[280px] h-[340px] lg:w-[340px] lg:h-[420px] xl:w-[380px] xl:h-[460px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-accent/5">
                  <img src="/profile.jpg" alt="Nithilan Pahirathan" className="w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-gray-600 flex items-start justify-center p-1">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
          </div>
        </motion.div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card relative overflow-hidden p-8 sm:p-12 lg:p-16 text-center">
              <div className="glow-orb w-[300px] h-[300px] bg-accent top-[-20%] right-[-10%]" />
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl mb-4 relative z-10">
                Let&apos;s Build Something <span className="gradient-text">Amazing</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 relative z-10">I&apos;m always open to discussing new projects, creative ideas, or opportunities.</p>
              <Link to="/contact" className="btn-accent relative z-10">Get in Touch <FiArrowRight className="w-4 h-4" /></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
