import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Users, Award, Globe } from "lucide-react";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const backgroundImages = [
    {
      url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&h=1080&fit=crop&crop=center",
      alt: "Students studying together",
      caption: "Japan",
    },
    {
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&h=1080&fit=crop&crop=center",
      alt: "University campus",
      caption: "Korea",
    },
    {
      url: "https://images.unsplash.com/photo-1562774053-701939374585?w=1920&h=1080&fit=crop&crop=center",
      alt: "Modern campus building",
      caption: "Finland",
    },
    {
      url: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1920&h=1080&fit=crop&crop=center",
      alt: "International students",
      caption: "Cyprus",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <div className="relative min-h-[80vh] overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0096FF]/85 via-[#00B3E6]/80 to-[#005B99]/90"></div>
          </div>
        ))}
      </div>

      {/* Country Label */}
      <motion.div
        className="absolute top-20 right-8 z-20 bg-[#FF6B00] text-white px-4 py-2 rounded-full font-semibold text-sm"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        Study in {backgroundImages[currentSlide].caption}
      </motion.div>

      {/* Content */}
      <div className="relative z-10 min-h-[80vh] flex flex-col justify-center items-center px-6 py-12 md:py-20">
        <main className="text-center space-y-8 max-w-5xl mx-auto">
          {/* Heading */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-white drop-shadow-2xl">
              <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Omni Global
              </span>
              <br />
              <span className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FF6B00] drop-shadow-lg">
                International Education
              </span>
            </h1>
            <div className="flex items-center justify-center space-x-2 text-white/90">
              <div className="h-px bg-white/50 w-12"></div>
              <Globe className="w-5 h-5 text-white" />
              <div className="h-px bg-white/50 w-12"></div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg sm:text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-white/95 font-light drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Your trusted partner for overseas education. At Omni Global, we
            guide students towards building global careers through expert
            support for

             Y
            <span className="font-semibold text-[#FFE55C]">
              {" "}Japan, Korea, Finland, Cyprus
            </span>{" "}
            & beyond.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <div className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/15 transition-all duration-300">
              <Users className="w-8 h-8 text-[#FFE55C]" />
              <div className="text-2xl font-bold text-white">5000+</div>
              <div className="text-sm text-white/80">Students Placed</div>
            </div>
            <div className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/15 transition-all duration-300">
              <Award className="w-8 h-8 text-[#FFE55C]" />
              <div className="text-2xl font-bold text-white">95%</div>
              <div className="text-sm text-white/80">Visa Success Rate</div>
            </div>
            <div className="flex flex-col items-center space-y-2 bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/15 transition-all duration-300">
              <Globe className="w-8 h-8 text-[#FFE55C]" />
              <div className="text-2xl font-bold text-white">10+</div>
              <div className="text-sm text-white/80">Years Experience</div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="pt-4 flex flex-wrap justify-center items-center gap-4 text-sm text-white/80"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            {["Personalized Guidance", "Expert Counselors", "End-to-End Support"].map(
              (text, idx) => (
                <span key={idx} className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-[#FFE55C] rounded-full"></div>
                  <span className="text-white/90">{text}</span>
                </span>
              )
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
