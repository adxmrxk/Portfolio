import { education } from '../../data/portfolioData';
import laurierImg from '../../assets/laurier.jpg';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Education</h2>
          <p>My academic background</p>
        </div>

        {education.map((edu, index) => (
          <div key={edu.id} className="education-entry" data-aos="fade-up" data-aos-delay={index * 150}>
            <div className="education-grid">
              <div className="education-card">
                <div className="education-banner">
                  <img src={laurierImg} alt="Wilfrid Laurier University campus" loading="lazy" />
                </div>
                <span className="education-period">{edu.period}</span>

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

                {edu.description && <p className="education-description">{edu.description}</p>}

                {edu.achievements && edu.achievements.length > 0 && (
                  <div className="education-achievements">
                    <h4>Achievements</h4>
                    <ul>
                      {edu.achievements.map((achievement, i) => (
                        <li key={i}>
                          <span className="achievement-bullet">▹</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {edu.softSkills && edu.softSkills.length > 0 && (
                  <div className="soft-skills-section">
                    <h4>Skills Developed</h4>
                    <div className="soft-skills-list">
                      {edu.softSkills.map((skill, i) => (
                        <span key={i} className="soft-skill-tag">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {edu.courses && edu.courses.length > 0 && (
              <div className="courses-section">
                <h4>Relevant Coursework</h4>
                <div className="courses-carousel">
                  <div className="courses-track">
                    {[...edu.courses, ...edu.courses].map((course, i) => (
                      <div key={i} className="course-card">
                        <span className="course-icon">{course.icon}</span>
                        <h5>{course.name}</h5>
                        <p>{course.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
