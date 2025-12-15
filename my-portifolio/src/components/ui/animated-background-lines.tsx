// src/components/ui/animated-hero-background.tsx
import React from "react";

interface AnimatedHeroBackgroundProps {
  lineColors?: [string, string]; // [primaryLine, secondaryLine]
  textGradientColors?: string[];
  lightModeBg?: string;
  darkModeBg?: string;
}

const AnimatedHeroBackground: React.FC<AnimatedHeroBackgroundProps> = ({
  lineColors = ["#00BFA6", "#8E44AD"],
  textGradientColors = ["#00BFA6", "#8E44AD", "#4A90E2"],
  lightModeBg = "#f9fafb",
  darkModeBg = "#0f172a",
}) => {
  const lineWrapperTops = ["10%", "30%", "50%", "70%", "90%"];

  const gradientText = `linear-gradient(45deg, ${textGradientColors.join(",")})`;

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden p-8 sm:p-16 transition-colors duration-500`}
      style={{
        backgroundColor: darkModeBg,
      }}
    >
      {/* Grid Background */}
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:50px_50px] animate-[gridMove_20s_linear_infinite] z-0" />

      {/* Animated Lines */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-[1]">
        {lineWrapperTops.map((top, index) => (
          <div
            key={index}
            className={`absolute w-full h-[2px] top-[${top}] overflow-hidden`}
          >
            <div
              className={`absolute w-full h-full animate-[lineMove_6s_linear_infinite] ${
                index % 2 !== 0 ? "[animation-direction:reverse] [animation-delay:2s]" : ""
              }`}
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${lineColors[0]} 20%, ${lineColors[1]} 50%, ${lineColors[0]} 80%, transparent 100%)`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="z-10 text-center max-w-3xl px-4">
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight text-white">
          Build the{" "}
          <span
            className="inline-block bg-clip-text text-transparent animate-[gradientShift_3s_ease-in-out_infinite_alternate]"
            style={{
              backgroundImage: gradientText,
            }}
          >
            software of the future
          </span>
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Professional full-stack developer portfolio
        </p>
        <a
          href="#projects"
          className="inline-block mt-6 py-3 px-8 sm:py-4 sm:px-10 bg-white text-black rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-lg"
        >
          See My Work
        </a>
      </div>

      {/* Global Keyframes */}
      <style>
        {`
        @keyframes gradientShift {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(30deg); }
        }
        @keyframes lineMove {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 50px 50px; }
        }
        `}
      </style>
    </section>
  );
};

export default AnimatedHeroBackground;
