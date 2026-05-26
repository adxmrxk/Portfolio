import { education } from '../../data/portfolioData';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Education</h2>
          <p>My academic background</p>
        </div>

        <div className="education-grid">
          {education.map((edu) => (
            <div key={edu.id} className="education-card card">
              <div className="education-header">
                <div className="education-icon">🎓</div>
                <div className="education-period">{edu.period}</div>
              </div>

              <h3>{edu.degree}</h3>
              <div className="education-institution">
                <span className="institution-name">{edu.institution}</span>
                <span className="institution-location">{edu.location}</span>
              </div>

              {edu.gpa && (
                <div className="education-gpa">
                  <strong>GPA:</strong> {edu.gpa}
                </div>
              )}

              <p className="education-description">{edu.description}</p>

              {edu.achievements && edu.achievements.length > 0 && (
                <div className="education-achievements">
                  <h4>Achievements</h4>
                  <ul>
                    {edu.achievements.map((achievement, index) => (
                      <li key={index}>
                        <span className="achievement-bullet">▹</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
