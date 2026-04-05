import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaMediumM, FaYoutube } from 'react-icons/fa';
import { FiMail, FiMapPin } from 'react-icons/fi';

const socials = [
  { icon: FaGithub, href: 'https://github.com/Pahinithi', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/pahirathan-nithilan', label: 'LinkedIn' },
  { icon: FaMediumM, href: 'https://pahinithi.medium.com', label: 'Medium' },
  { icon: FaYoutube, href: 'https://www.youtube.com/@TechArrear/featured', label: 'YouTube' },
];

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'AI Projects', path: '/projects/ai' },
  { name: 'YouTube', path: '/youtube' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-8 mb-12">
          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-accent text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <FiMail className="w-4 h-4 text-accent shrink-0" />
                nithilan32@gmail.com
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <FiMapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                Colombo, Sri Lanka
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex flex-wrap gap-2">
              {socials.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-accent hover:bg-accent/10 border border-white/5 hover:border-accent/20 transition-all">
                  <s.icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm">
            © Copyright <span className="text-gray-300 font-medium">Nithilan</span> All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
