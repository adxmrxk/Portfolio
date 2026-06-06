import { experiences } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Experience</h2>
          <p>My professional journey</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
              data-aos-delay={index * 150}
            >
              <span className="timeline-period">{exp.period}</span>
              <h3>{exp.title}</h3>

              {(exp.company || exp.location) && (
                <div className="timeline-company">
                  {exp.company && <span className="company-name">{exp.company}</span>}
                  {exp.location && <span className="company-location">{exp.location}</span>}
                </div>
              )}

              {exp.description && <p className="timeline-description">{exp.description}</p>}

              {exp.achievements.length > 0 && (
                <ul className="timeline-achievements">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
