import AnimatedHeroBackground from "../components/ui/animated-background-lines";

const Hero: React.FC = () => {
  // Main teal and its shades
  const tealShades = ["#2A9D8F", "#38B2AC", "#4FD1C5", "#81E6D9"];

  return (
    <div className="relative w-full h-screen">
      <AnimatedHeroBackground
        // Lines: darker teal shades for subtle motion
        lineColors={[tealShades[0], tealShades[1]]}
        // Text gradient: full range of teal shades
        textGradientColors={tealShades}
        // Backgrounds for dark and light mode
        darkModeBg="#0B1D26" // deep navy/tealish dark mode
        lightModeBg="#E6FFFA" // soft minty light background
      />
    </div>
  );
};

export default Hero;
