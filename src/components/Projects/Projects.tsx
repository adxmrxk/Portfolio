import { projects } from '../../data/portfolioData';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Featured Projects</h2>
          <p>A showcase of my work</p>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={project.liveUrl || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-item"
              data-aos="fade-up"
              data-aos-delay={index * 60}
            >
              <div className="project-head">
                <h3>{project.title}</h3>
                <span className="project-arrow" aria-hidden="true">↗</span>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
