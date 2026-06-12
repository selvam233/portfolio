import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="py-20 bg-gray-50 text-blue-600" id="projects">
      <div className="max-w-6xl mx-auto px-6">

        <SectionTitle title="Projects" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              github={project.github}
              tech={project.tech}
            />
          ))}
        </div>

      </div>
    </section>
  );
}