import { skills, domains } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const skillDomains = [
    ...domains,
    { key: 'soft-skills', label: 'Soft Skills', icon: '🤝' },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Skills & Technologies</h2>
          <p>My technical expertise across different domains</p>
        </div>

        <div className="skills-by-domain">
          {skillDomains.map((domain, index) => {
            const domainSkills = skills.filter((skill) => skill.domain === domain.key);
            if (domainSkills.length === 0) return null;

            return (
              <div key={domain.key} className="domain-section" data-aos="fade-up" data-aos-delay={index * 100}>
                <h3 className="domain-label">{domain.label}</h3>
                <div className="skills-list">
                  {domainSkills.map((skill) => (
                    <span key={skill.name} className="skill-item">{skill.name}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
