import React from 'react';
import './Skills.css';
import { Code2, Smartphone, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Linguagens",
      icon: <Code2 size={28} />,
      skills: ["Java", "JavaScript", "Node.js", "Dart (Flutter)", "Angular"]
    },
    {
      title: "Frontend & Mobile",
      icon: <Smartphone size={28} />,
      skills: ["Flutter", "React", "GWT", "CSS3", "HTML5"]
    },
    {
      title: "Backend & Banco de Dados",
      icon: <Database size={28} />,
      skills: ["Java", "API REST", "SQL Server", "MySQL", "Genexus"]
    },
    {
      title: "Ferramentas & Outros",
      icon: <Wrench size={28} />,
      skills: ["Git Avançado", "Integração de APIs", "Metodologias Ágeis", "Claude / Antigravity", "Opus / MCP"]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <h2 className="section-title">Competências Técnicas</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.title}</h3>
            </div>
            <ul className="skill-list">
              {category.skills.map((skill, idx) => (
                <li key={idx}>
                  <span className="skill-bullet"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
