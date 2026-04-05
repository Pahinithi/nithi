import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown, FiSun, FiMoon } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { useTheme } from './ThemeContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', children: [
    { name: 'AI Projects', path: '/projects/ai' },
    { name: 'Web Projects', path: '/projects/web' },
    { name: 'Data Science', path: '/projects/data-science' },
  ]},
  { name: 'YouTube', path: '/youtube' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/Pahinithi' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/pahirathan-nithilan' },
  { icon: FaYoutube, href: 'https://www.youtube.com/@TechArrear/featured' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => { const fn = () => setScrolled(window.scrollY > 30); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn); }, []);
  useEffect(() => { setMobileOpen(false); setDropdownOpen(false); setMobileDropdownOpen(false); }, [location]);
  useEffect(() => { document.body.style.overflow = mobileOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [mobileOpen]);
  useEffect(() => { const h = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false); }; document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h); }, []);

  const isProjectActive = ['/projects/ai', '/projects/web', '/projects/data-science'].includes(location.pathname);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark-950/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-primary-700 flex items-center justify-center font-display font-bold text-white text-lg">N</div>
            <span className="font-display font-semibold text-white text-lg hidden sm:block">Nithi<span className="text-accent">.</span></span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name} className="relative" ref={dropdownRef}>
                  <button onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isProjectActive ? 'text-accent bg-accent/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                    {link.name}<FiChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.15 }}
                        className="absolute top-full mt-2 left-0 w-52 rounded-xl bg-dark-800/95 backdrop-blur-xl border border-white/10 shadow-2xl py-2 overflow-hidden">
                        {link.children.map((child) => (
                          <NavLink key={child.path} to={child.path}
                            className={({ isActive }) => `block px-4 py-2.5 text-sm transition-colors ${isActive ? 'text-accent bg-accent/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                            {child.name}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={link.path} to={link.path}
                  className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-accent bg-accent/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                  {link.name}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <button onClick={toggleTheme} className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-accent hover:bg-white/5 transition-colors" aria-label="Toggle theme">
              {theme === 'dark' ? <FiSun className="w-4.5 h-4.5" /> : <FiMoon className="w-4.5 h-4.5" />}
            </button>
            {socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors p-1"><s.icon className="w-4 h-4" /></a>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button onClick={toggleTheme} className="w-11 h-11 flex items-center justify-center rounded-lg text-gray-300 hover:text-white" aria-label="Toggle theme">
              {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="w-11 h-11 flex items-center justify-center rounded-lg text-gray-300 hover:text-white" aria-label="Toggle menu">
              {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[280px] sm:w-[320px] bg-dark-900/98 backdrop-blur-2xl border-l border-white/5 z-50 lg:hidden flex flex-col">
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/5">
                <span className="font-display font-semibold text-white text-lg">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="w-11 h-11 flex items-center justify-center rounded-lg text-gray-300 hover:text-white"><FiX className="w-6 h-6" /></button>
              </div>
              <nav className="flex-1 overflow-y-auto py-4 px-4">
                {navLinks.map((link) =>
                  link.children ? (
                    <div key={link.name} className="mb-1">
                      <button onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${isProjectActive ? 'text-accent bg-accent/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                        {link.name}<FiChevronDown className={`w-5 h-5 transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {mobileDropdownOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden ml-4">
                            {link.children.map((child) => (
                              <NavLink key={child.path} to={child.path} onClick={() => setMobileOpen(false)}
                                className={({ isActive }) => `block px-4 py-3 rounded-xl text-sm transition-colors ${isActive ? 'text-accent bg-accent/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                                {child.name}
                              </NavLink>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <NavLink key={link.path} to={link.path} onClick={() => setMobileOpen(false)}
                      className={({ isActive }) => `block px-4 py-3.5 rounded-xl text-base font-medium mb-1 transition-colors ${isActive ? 'text-accent bg-accent/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                      {link.name}
                    </NavLink>
                  )
                )}
              </nav>
              <div className="px-6 py-5 border-t border-white/5">
                <div className="flex items-center gap-4 justify-center">
                  {socials.map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-accent transition-colors"><s.icon className="w-5 h-5" /></a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
