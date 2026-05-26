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
              <div className="timeline-content card">
                <div className="timeline-header">
                  <span className="timeline-period">{exp.period}</span>
                </div>

                <h3>{exp.title}</h3>
                <div className="timeline-company">
                  <span className="company-name">{exp.company}</span>
                  <span className="company-location">{exp.location}</span>
                </div>

                {exp.description && <p className="timeline-description">{exp.description}</p>}

                <div className="timeline-achievements">
                  <ul>
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>
                        <span className="achievement-bullet">▹</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="timeline-marker">
                <div className="marker-dot"></div>
              </div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
