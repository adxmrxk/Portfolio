import { personalInfo } from '../../data/portfolioData';
import basketballImg from '../../assets/interests/basketball.jpg';
import footballImg from '../../assets/interests/football.jpg';
import weightsImg from '../../assets/interests/weights.jpg';
import runningImg from '../../assets/interests/running.jpg';
import natureImg from '../../assets/interests/nature.jpg';
import cookingImg from '../../assets/interests/cooking.jpg';
import editingImg from '../../assets/interests/editing.jpg';
import electronicsImg from '../../assets/interests/electronics.jpg';
import './About.css';

const interests = [
  { label: 'Basketball', image: basketballImg },
  { label: 'Football', image: footballImg },
  { label: 'Lifting Weights', image: weightsImg },
  { label: 'Running', image: runningImg },
  { label: 'Nature & Animals', image: natureImg },
  { label: 'Cooking', image: cookingImg },
  { label: 'Video Editing', image: editingImg },
  { label: 'Electronics', image: electronicsImg },
];

const About = () => {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-text" data-aos="fade-up">
            <h3>Who I Am</h3>
            {personalInfo.bio.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <div className="about-info">
              <div className="info-item">
                <span className="info-label">Location</span>
                <span>{personalInfo.location}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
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

        <div className="about-interests">
          <h3 data-aos="fade-up">Beyond the Code</h3>
          <p className="interests-subtitle" data-aos="fade-up">A few things I love when I'm not at the keyboard</p>
          <div className="interests-grid">
            {interests.map((item) => (
              <figure key={item.label} className="polaroid">
                <div className="polaroid-photo">
                  <img src={item.image} alt={item.label} loading="lazy" />
                </div>
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
