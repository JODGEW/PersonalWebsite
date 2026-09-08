import { projects } from '@/data/projects';
import SectionHead from './SectionHead';
import ProjectRow from './ProjectCard';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHead num="02" title="Selected work" aside="Products, systems & experiments" />

      <div className="work-grid">
        {projects.map((project, i) => (
          <ProjectRow
            key={project.title}
            project={project}
            featured={i === 0}
            index={i + 1}
          />
        ))}
      </div>
    </section>
  );
}
