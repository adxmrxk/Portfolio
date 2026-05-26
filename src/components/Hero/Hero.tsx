import { personalInfo } from '../../data/portfolioData';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-greeting" data-aos="fade-up">Hello, I'm</p>
          <h1 className="hero-name" data-aos="fade-up" data-aos-delay="100">
            <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          <h2 className="hero-title" data-aos="fade-up" data-aos-delay="200">{personalInfo.title}</h2>
          <p className="hero-tagline" data-aos="fade-up" data-aos-delay="300">{personalInfo.tagline}</p>

          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="400">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual" data-aos="fade-left" data-aos-delay="300">
          <div className="hero-avatar">
            <div className="avatar-placeholder">
              <span>{personalInfo.name.split(' ').map(n => n[0]).join('')}</span>
            </div>
            <div className="avatar-ring"></div>
            <div className="avatar-ring avatar-ring-2"></div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" data-aos="fade-up" data-aos-delay="600">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll down</p>
      </div>
    </section>
  );
};

export default Hero;
