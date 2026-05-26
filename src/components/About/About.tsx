import { personalInfo } from '../../data/portfolioData';
import './About.css';

const About = () => {
  const stats = [
    { value: '10+', label: 'Projects Completed' },
    { value: '3+', label: 'Years Coding' },
    { value: '5+', label: 'Technologies' },
    { value: '100%', label: 'Dedication' },
  ];

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-image" data-aos="fade-right">
            <div className="about-image-wrapper">
              <div className="about-placeholder">
                <span>{personalInfo.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div className="about-decoration"></div>
            </div>
          </div>

          <div className="about-text" data-aos="fade-left">
            <h3>Who I Am</h3>
            <p>{personalInfo.bio}</p>

            <div className="about-info">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <span>{personalInfo.location}</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <span>{personalInfo.email}</span>
              </div>
            </div>

            <div className="about-buttons">
              <a href={personalInfo.resumeUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Download Resume
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get in Touch
              </a>
            </div>
          </div>
        </div>

        <div className="about-stats">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item" data-aos="zoom-in" data-aos-delay={index * 100}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
