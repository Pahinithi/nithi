import { PageTransition, SectionTitle, ProjectCard, ScrollReveal } from '../components/UI';
import { webProjects } from '../data/projects';

export default function WebProjects() {
  return (
    <PageTransition>
      <section className="section-padding pt-28 lg:pt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Web Dev"
            title="Web Projects"
            subtitle="Full-stack web applications and platforms built with modern technologies"
          />

          <div className="mb-6 text-center">
            <span className="text-gray-500 text-sm">
              Showing <span className="text-white font-medium">{webProjects.length}</span> project{webProjects.length !== 1 && 's'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {webProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
