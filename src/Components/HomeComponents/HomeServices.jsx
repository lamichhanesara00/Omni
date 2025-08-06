import React from "react";
import {
  GraduationCap,
  FileText,
  Plane,
  BookOpen,
  Home,
  Compass,
} from "lucide-react";

export default function HomeServices() {
  const services = [
    {
      title: "University Guidance",
      description:
        "Personalized support in selecting universities and programs aligned with your goals and background.",
      icon: <GraduationCap size={48} className="text-[#FF6B00]" />,
    },
    {
      title: "Application Help",
      description:
        "Full assistance with documentation, application preparation, and maximizing acceptance chances.",
      icon: <FileText size={48} className="text-[#FF6B00]" />,
    },
    {
      title: "Visa Assistance",
      description:
        "Step-by-step support for your student visa process, including interview preparation and paperwork.",
      icon: <Plane size={48} className="text-[#FF6B00]" />,
    },
    {
      title: "Pre-Departure Support",
      description:
        "Orientation on travel, housing, and cultural adaptation to make your transition smooth.",
      icon: <Compass size={48} className="text-[#FF6B00]" />,
    },
    {
      title: "Scholarship Guidance",
      description:
        "Expert advice on scholarships and financial aid to help you fund your international education.",
      icon: <BookOpen size={48} className="text-[#FF6B00]" />,
    },
    {
      title: "Settlement Support",
      description:
        "Help with accommodation, banking, and local integration to settle comfortably abroad.",
      icon: <Home size={48} className="text-[#FF6B00]" />,
    },
  ];

  const studentSuccessImages = [
    {
      name: "Sirjan Gharti",
      img: "/images/Student1.jpg",
      description: "SSW Agriculture Crop Visa",
    },

    {
      name: "Kewal Khatiwada",
      img: "/images/Student2.jpg",
      description: "SSW Agriculture Crop Visa",
    },
    {
      name: "Dinesh Gautam",
      img: "/images/Student3.jpg",
      description: "SSW Agriculture Crop Visa",
    },
    {
      name: "Bigyan Pudasaini",
      img: "/images/Student4.jpg",
      description: "SSW Agriculture Crop Visa",
    },
    // You can add more images like this:
    // { name: "Anita Gurung", img: "/images/Student2.jpg", description: "University of Helsinki" },
  ];


  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#FF6B00] bg-opacity-10 rounded-full mb-4">
            <span className="text-white font-semibold text-sm uppercase tracking-wide">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Comprehensive <span className="text-[#FF6B00]">Education</span>{" "}
            Support
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            From university selection to settlement abroad, we provide
            end-to-end guidance to ensure your international education journey
            is smooth and successful.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
            >
              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#FF6B00] to-orange-600 opacity-5 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>

              {/* Icon Container */}
              <div className="relative z-10 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B00] to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {React.cloneElement(service.icon, {
                      size: 28,
                      className: "text-white",
                    })}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#FF6B00] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  {service.description}
                </p>
              </div>
 


                
              {/* Hover Arrow */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-8 bg-[#FF6B00] rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Get personalized guidance from our expert counselors and take the
              first step towards your international education goals.
            </p>
            <button className="bg-gradient-to-r from-[#FF6B00] to-orange-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
              Schedule Free Consultation
            </button>
          </div>
        </div>

        

        {/* Student Success Cards */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-10">
            Our Recent Success Stories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {studentSuccessImages.map((student, idx) => (
              <div
                key={idx}
                className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100"
              >
                <img
                  src={student.img}
                  alt={student.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 text-center">
                  <h3 className="text-lg font-bold text-gray-800">
                    {student.name}
                  </h3>
                  <p className="text-sm text-gray-500">{student.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
