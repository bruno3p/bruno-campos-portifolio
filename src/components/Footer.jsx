import React, { useState } from 'react';
import './Footer.css';
import { Mail, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon, GitlabIcon } from './Icons';

const Footer = () => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('bruno3p33@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <h2 className="footer-title">Vamos Trabalhar Juntos?</h2>
        <p className="footer-text">
          Estou sempre aberto a discutir novos projetos, ideias criativas ou 
          oportunidades para fazer parte da sua visão.
        </p>
        
        <a href="mailto:bruno3p33@gmail.com" className="btn btn-primary contact-btn">
          Diga Olá
        </a>
        
        <div className="footer-social">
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
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Bruno Campos Emygdio de Castro. Desenvolvido com React & Vite.</p>
      </div>
    </footer>
  );
};

export default Footer;
