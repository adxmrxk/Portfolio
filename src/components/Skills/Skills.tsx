import { skills } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const categories = [
    { key: 'languages', label: 'Languages', icon: '💻' },
    { key: 'frameworks', label: 'Frameworks', icon: '🛠️' },
    { key: 'tools', label: 'Tools', icon: '⚙️' },
    { key: 'databases', label: 'Databases', icon: '🗄️' },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Skills & Technologies</h2>
          <p>Technologies I work with</p>
        </div>

        <div className="skills-grid">
          {categories.map((category) => (
            <div key={category.key} className="skill-category card">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3>{category.label}</h3>
              </div>
              <div className="skills-list">
                {skills
                  .filter((skill) => skill.category === category.key)
                  .map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
