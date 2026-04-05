import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { PageTransition } from '../components/UI';

export default function DataScienceProjects() {
  return (
    <PageTransition>
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="relative text-center max-w-lg">
          {/* Decorative orb */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            {/* Icon */}
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>

            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-accent/10 text-accent border border-accent/20 mb-5">
              Coming Soon
            </span>

            <h1 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">
              Data Science Projects
            </h1>

            <p className="text-gray-400 text-lg mb-3">
              This section is currently under development.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              Exciting data science projects featuring EDA, predictive analytics, and data visualization will be showcased here soon.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/projects/ai" className="btn-accent">
                View AI Projects
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/" className="btn-outline">
                Back Home
              </Link>
            </div>
          </motion.div>

          {/* Animated dots */}
          <div className="flex items-center justify-center gap-1.5 mt-10">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                className="w-2 h-2 rounded-full bg-accent"
              />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
