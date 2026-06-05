import React, { useState } from 'react';
import './Hero.css';
import { Mail, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon, GitlabIcon } from './Icons';

const Hero = () => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('bruno3p33@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h2 className="greeting">Olá, eu sou</h2>
          <h1 className="name">Bruno Campos</h1>
          <h3 className="title">Desenvolvedor Java | Full Stack</h3>
          
          <p className="summary">
            Transformando requisitos de software em ferramentas que impulsionam resultados 
            comerciais e produtividade organizacional, com sólida experiência no ecossistema 
            Java, Web e Mobile.
          </p>
          
          <div className="actions">
            <a href="#projects" className="btn btn-primary">Ver Projetos</a>
            <a href="#contact" className="btn btn-secondary">Contato</a>
          </div>
          
          <div className="social-links">
            <a href="https://github.com/bruno3p" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={24} />
            </a>
            <a href="https://gitlab.com/bruno3p" target="_blank" rel="noreferrer" aria-label="GitLab">
              <GitlabIcon size={24} />
            </a>
            <a href="https://www.linkedin.com/in/bruno-campos-04ab65194/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={24} />
            </a>
            <a href="mailto:bruno3p33@gmail.com" onClick={handleCopyEmail} aria-label="Email" title="Copiar Email">
              {emailCopied ? <Check size={24} color="#10b981" /> : <Mail size={24} />}
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="hero-image-wrapper">
            <img src="https://github.com/bruno3p.png" alt="Bruno Campos" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
