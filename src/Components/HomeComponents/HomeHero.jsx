import React, { useState } from "react";
import {
  GraduationCap,
  FileText,
  Plane,
  BookOpen,
  Home,
  Compass,
} from "lucide-react";
import HeroSection from "./HeroSection";

export default function HomeHero() {
  const [selectedTag, setSelectedTag] = useState(null);

  const tagParagraphs = {
    "Study in Japan Guide":
      "Discover the academic landscape of Japan, known for its technological advancement and research excellence.",
    "Colleges in Japan":
      "Explore top-ranked Japanese colleges offering diverse programs in science, arts, and technology.",
    "Unis in Japan":
      "Japanese universities blend tradition with innovation, offering globally recognized degrees.",
    "Eligibility Criteria":
      "Eligibility varies by course and university; typically includes academic transcripts and language proficiency.",
    "Study in Korea Guide":
      "Korea offers dynamic education in globally ranked universities, fostering cultural and academic growth.",
    "Colleges in Korea":
      "Korean colleges are known for their hands-on learning, innovation, and international exchange.",
    "Unis in Korea":
      "Top universities in Korea include Seoul National, KAIST, and Yonsei, with global programs.",
    "Study in Finland Guide":
      "Finland emphasizes student well-being and independent thinking in its highly respected education system.",
    "Study in Cyprus Guide":
      "Cyprus offers affordable yet globally recognized degrees, especially attractive for EU and Asian students.",
  };

  const destinations = [
    {
      title: "Study in Japan",
      description:
        "Explore high-quality education in a culture-rich environment with cutting-edge technology and innovative programs.",
      image: "/images/japan.jpg",
      tags: [
        "Study in Japan Guide",
        "Colleges in Japan",
        "Unis in Japan",
        "Eligibility Criteria",
      ],
    },
    {
      title: "Study in Korea",
      description:
        "World-class universities and vibrant student life await you in South Korea, a hub for innovation and culture.",
      image: "/images/Korea.jpg",
      tags: [
        "Study in Korea Guide",
        "Colleges in Korea",
        "Unis in Korea",
        "Eligibility Criteria",
      ],

      
    },
    {
      title: "Study in Finland",
      description:
        "Benefit from Finland’s progressive education system, known for research excellence and high living standards.",
      image: "/images/finland.jpg",
      tags: [
        "Study in Finland Guide",
        "Colleges in Finland",
        "Unis in Finland",
        "Eligibility Criteria",
      ],
    },
    {
      title: "Study in Cyprus",
      description:
        "Affordable education in the heart of the Mediterranean, with diverse cultural exposure and recognized degrees.",
      image: "/images/cyprus.jpg",
      tags: [
        "Study in Cyprus Guide",
        "Colleges in Cyprus",
        "Unis in Cyprus",
        "Eligibility Criteria",
      ],
    },
  ];

  const services = [
    {
      title: "University Guidance",
      description:
        "Personalized support in selecting universities and programs aligned with your goals and background.",
      icon: GraduationCap,
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      title: "Application Help",
      description:
        "Full assistance with documentation, application preparation, and maximizing acceptance chances.",
      icon: FileText,
      bg: "bg-yellow-50",
      border: "border-yellow-200",
    },
    {
      title: "Visa Assistance",
      description:
        "Step-by-step support for your student visa process, including interview preparation and paperwork.",
      icon: Plane,
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      title: "Pre-Departure Support",
      description:
        "Orientation on travel, housing, and cultural adaptation to make your transition smooth.",
      icon: Compass,
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      title: "Scholarship Guidance",
      description:
        "Expert advice on scholarships and financial aid to help you fund your international education.",
      icon: BookOpen,
      bg: "bg-indigo-50",
      border: "border-indigo-200",
    },
    {
      title: "Settlement Support",
      description:
        "Help with accommodation, banking, and local integration to settle comfortably abroad.",
      icon: Home,
      bg: "bg-rose-50",
      border: "border-rose-200",
    },
  ];

  return (
    <div>
      <HeroSection />

      {/* Study Destinations */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#E6F5FA]">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FF6B00] mb-3">
            Explore Global Study Opportunities
          </h2>
          <p className="text-black max-w-2xl md:max-w-3xl mx-auto text-base sm:text-lg">
            From the vibrant campuses of Japan to the innovation hubs of Korea,
            Omni Global helps you reach your ideal study abroad destination.
            Let’s find the perfect fit for your global career.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <img
                src={dest.image}
                alt={dest.title}
                className="rounded-t-lg w-full h-52 sm:h-60 object-cover"
              />
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#FF6B00] mb-2">
                    {dest.title}
                  </h3>
                  <p className="text-black text-sm sm:text-base mb-4">
                    {dest.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {dest.tags.map((tag, i) => (
                    <span
                      key={i}
                      onClick={() => setSelectedTag(tag)}
                      className="inline-block px-3 py-1 text-xs sm:text-sm text-[#FF6B00] border border-[#FF6B00] rounded-full hover:bg-[#FF6B00] hover:text-white transition-colors duration-300 cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show Paragraph on Tag Click */}
        {selectedTag && tagParagraphs[selectedTag] && (
          <div className="mt-10 mx-auto max-w-3xl bg-white border-l-4 border-[#FF6B00] p-6 rounded shadow relative">
            <button
              onClick={() => setSelectedTag(null)}
              className="absolute top-3 right-3 text-xl text-[#111] hover:text-red-600 transition"
              title="Close"
            >
              ✕
            </button>
            <h4 className="text-xl font-semibold text-[#FF6B00] mb-2">
              {selectedTag}
            </h4>
            <p className="text-black">{tagParagraphs[selectedTag]}</p>
          </div>
        )}
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FF6B00] mb-3">
            Comprehensive Support for Your Journey
          </h2>
          <p className="text-black max-w-2xl mx-auto text-base sm:text-lg">
            From selecting your dream university to settling in a new country,
            Omni Global provides end-to-end services for your smooth education journey.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`${service.bg} ${service.border} border rounded-xl p-6 transition-all duration-300 hover:shadow-lg`}
              >
                <div className="flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-sm mb-4 mx-auto">
                  <Icon className="text-[#FF6B00]" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-black text-center mb-2">
                  {service.title}
                </h3>
                <p className="text-black text-sm text-center">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
