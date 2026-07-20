import { useTheme } from '../context/ThemeContext';

const HeroSection = () => {
  const { theme } = useTheme();
  
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Work Better, <span className="hero-highlight">Every Day</span>
        </h1>
        <p className="hero-subtitle">
          Stay focused, manage deadlines, and accomplish more with a streamlined task management solution built for teams and individuals.
        </p>
      </div>
      
      {/* Decorative Elements */}
      <div className="hero-decoration-1"></div>
      <div className="hero-decoration-2"></div>
    </div>
  );
};

export default HeroSection;
