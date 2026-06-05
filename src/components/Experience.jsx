import React from 'react';
import './Experience.css';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <h2 className="section-title">Experiência Profissional</h2>
      
      <div className="timeline">
        <div className="timeline-item glass-panel">
          <div className="timeline-icon">
            <Briefcase size={24} />
          </div>
          <div className="timeline-content">
            <div className="timeline-header">
              <div>
                <h3 className="job-title">Desenvolvedor de Software Full Stack</h3>
                <h4 className="company-name">Geosales (Plataforma de Força de Vendas)</h4>
              </div>
              <span className="job-date">2023 – Presente</span>
            </div>
            
            <ul className="job-description">
              <li>
                Atuação como desenvolvedor contratado, sendo responsável pela evolução, arquitetura e 
                manutenção de módulos críticos da plataforma corporativa de vendas.
              </li>
              <li>
                Concepção, desenvolvimento e integração de recursos baseados em geolocalização para o 
                aplicativo mobile da empresa, utilizando <strong>Flutter</strong> para permitir a abertura de rotas 
                diretamente em aplicativos nativos de mapas (Google Maps e Apple Maps).
              </li>
              <li>
                Liderança técnica em projetos de migração de banco de dados <strong>SQL Server</strong>, incluindo a 
                alteração estrutural de colunas de tabelas transacionais de alta volumetria para o tipo bigint, 
                com subsequente reestruturação e validação de triggers e views dependentes.
              </li>
              <li>
                Implementação de regras de negócio complexas e sistemas de notificação em interface 
                web corporativa utilizando <strong>GWT (Google Web Toolkit)</strong> e <strong>Java</strong>, reduzindo a 
                inadimplência através de travas automáticas.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
