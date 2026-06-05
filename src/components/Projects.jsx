import React from 'react';
import './Projects.css';
import { ExternalLink, Folder } from 'lucide-react';
import { GithubIcon } from './Icons';

const Projects = () => {
  const projects = [
    {
      title: "Geosales App (Mobile)",
      description: "Aplicativo móvel para força de vendas com recursos avançados de geolocalização integrados nativamente com Google Maps e Apple Maps.",
      tech: ["Flutter", "Dart", "API REST", "Geolocalização"],
      links: {
        demo: "https://www.linkedin.com/in/bruno-campos-04ab65194/" // Placeholder link
      }
    },
    {
      title: "Plataforma Geosales (Web)",
      description: "Plataforma web corporativa com sistemas de notificação e regras de negócios complexas visando a redução de inadimplência.",
      tech: ["Java", "GWT", "SQL Server", "APIs"],
      links: {
        demo: "https://www.linkedin.com/in/bruno-campos-04ab65194/"
      }
    },
    {
      title: "Explorar mais no GitHub",
      description: "Veja outros projetos open-source, testes de conceito e repositórios de estudo no meu perfil do GitHub.",
      tech: ["React", "Node.js", "Outros"],
      links: {
        github: "https://github.com/bruno3p"
      }
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-title">Projetos Destacados</h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass-panel">
            <div className="project-header">
              <Folder size={40} className="folder-icon" />
              <div className="project-links">
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <GithubIcon size={20} />
                  </a>
                )}
                {project.links.demo && (
                  <a href={project.links.demo} target="_blank" rel="noreferrer" aria-label="External Link">
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
            
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            
            <ul className="project-tech-list">
              {project.tech.map((tech, idx) => (
                <li key={idx}>{tech}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="projects-footer">
        <a href="https://github.com/bruno3p" target="_blank" rel="noreferrer" className="btn btn-secondary">
          Ver Perfil Completo no GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;
