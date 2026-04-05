import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaMediumM, FaYoutube } from 'react-icons/fa';
import { PageTransition, ScrollReveal, SectionTitle } from '../components/UI';

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'nithilan32@gmail.com', href: 'mailto:nithilan32@gmail.com' },
  { icon: FiPhone, label: 'Phone', value: '+94 768078742', href: 'tel:+94768078742' },
  { icon: FiMapPin, label: 'Location', value: 'Colombo, Sri Lanka' },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/Pahinithi', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/pahirathan-nithilan', label: 'LinkedIn' },
  { icon: FaMediumM, href: 'https://pahinithi.medium.com', label: 'Medium' },
  { icon: FaYoutube, href: 'https://www.youtube.com/@TechArrear/featured', label: 'YouTube' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/nithilan32@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, message: formData.message, _subject: `Portfolio Contact: ${formData.name}` }),
      });
      if (res.ok) { setStatus('sent'); setFormData({ name: '', email: '', message: '' }); setTimeout(() => setStatus(null), 4000); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:bg-white/[0.05] transition-colors text-sm";

  return (
    <PageTransition>
      <section className="section-padding pt-28 lg:pt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Get in Touch" title="Contact Me" subtitle="Have a project in mind or want to collaborate? Let's talk!" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="glass-card p-6 sm:p-8">
                  <h3 className="font-display font-semibold text-white text-xl mb-6">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Name</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputClass} placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Message</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className={`${inputClass} resize-none`} placeholder="Tell me about your project or idea..." />
                    </div>
                    <button type="submit" disabled={status === 'sending'} className="btn-accent w-full justify-center disabled:opacity-50">
                      {status === 'sending' ? (<><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Sending...</>)
                        : status === 'sent' ? (<><FiCheck className="w-4 h-4" />Message Sent!</>)
                        : (<><FiSend className="w-4 h-4" />Send Message</>)}
                    </button>
                    {status === 'error' && <p className="text-red-400 text-sm text-center">Something went wrong. Please try again or email directly.</p>}
                  </form>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal delay={0.1}>
                <div className="glass-card p-6 sm:p-8">
                  <h3 className="font-display font-semibold text-white text-xl mb-5">Contact Info</h3>
                  <div className="space-y-5">
                    {contactInfo.map((info, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0"><info.icon className="w-4.5 h-4.5 text-accent" /></div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase tracking-wider">{info.label}</span>
                          {info.href ? <a href={info.href} className="block text-gray-200 text-sm font-medium hover:text-accent transition-colors">{info.value}</a>
                            : <p className="text-gray-200 text-sm font-medium">{info.value}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="glass-card p-6 sm:p-8">
                  <h3 className="font-display font-semibold text-white text-xl mb-5">Follow Me</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {socials.map((s, i) => (
                      <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2.5 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-accent/20 hover:bg-accent/5 transition-all text-gray-400 hover:text-accent text-sm">
                        <s.icon className="w-4.5 h-4.5" />{s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
