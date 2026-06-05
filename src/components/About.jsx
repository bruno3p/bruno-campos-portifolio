import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <h2 className="section-title">Sobre Mim</h2>
      <div className="about-content glass-panel">
        <div className="about-text">
          <p>
            Sou um Desenvolvedor Full Stack com 3 anos de experiência sólida no ecossistema Java, Web e Mobile. 
            Especialista no desenvolvimento de soluções voltadas para força de vendas, com foco em 
            otimização de processos e experiência do usuário (UX).
          </p>
          <p>
            Meu perfil analítico une a visão técnica à visão de negócios, focado em transformar 
            requisitos de software em ferramentas que impulsionam resultados comerciais e 
            produtividade organizacional.
          </p>
          <div className="about-highlights">
            <div className="highlight">
              <span className="highlight-number">3+</span>
              <span className="highlight-text">Anos de Experiência</span>
            </div>
            <div className="highlight">
              <span className="highlight-number">Full Stack</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
