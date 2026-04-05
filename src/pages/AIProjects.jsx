import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGrid, FiList, FiSearch } from 'react-icons/fi';
import { PageTransition, SectionTitle, ProjectCard, ScrollReveal } from '../components/UI';
import { allAIProjects, aiCategories } from '../data/projects';

const categoryMeta = {
  'All': { color: 'text-accent', count: null },
  'Featured': { color: 'text-cyan-400' },
  'Machine Learning': { color: 'text-blue-400' },
  'Deep Learning': { color: 'text-violet-400' },
  'LLM & NLP': { color: 'text-amber-400' },
  'Generative AI': { color: 'text-pink-400' },
  'Computer Vision': { color: 'text-emerald-400' },
};

export default function AIProjects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let result = activeFilter === 'All'
      ? allAIProjects
      : allAIProjects.filter((p) => p.category === activeFilter);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return result;
  }, [activeFilter, searchQuery]);

  return (
    <PageTransition>
      <section className="section-padding pt-28 lg:pt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="R&D Lab"
            title="AI Projects"
            subtitle="Explore projects across Machine Learning, Deep Learning, Computer Vision, LLM & Generative AI"
          />

          {/* Search + Filters */}
          <ScrollReveal>
            <div className="mb-10 lg:mb-14 space-y-4">
              {/* Search bar */}
              <div className="max-w-md mx-auto relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, technologies..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-accent/40 focus:bg-white/[0.05] transition-colors text-sm"
                />
              </div>

              {/* Category filters */}
              <div className="flex flex-wrap justify-center gap-2">
                {aiCategories.map((cat) => {
                  const count = cat === 'All'
                    ? allAIProjects.length
                    : allAIProjects.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
                    >
                      {cat}
                      <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                        activeFilter === cat ? 'bg-accent/20 text-accent' : 'bg-white/5 text-gray-500'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Results count */}
          <div className="mb-6 text-center">
            <span className="text-gray-500 text-sm">
              Showing <span className="text-white font-medium">{filtered.length}</span> project{filtered.length !== 1 && 's'}
              {activeFilter !== 'All' && (
                <> in <span className="text-accent">{activeFilter}</span></>
              )}
            </span>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                <FiSearch className="w-7 h-7 text-gray-600" />
              </div>
              <p className="text-gray-400 text-lg font-medium mb-2">No projects found</p>
              <p className="text-gray-500 text-sm">Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
