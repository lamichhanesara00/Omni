import React from "react";
import { Link } from "react-router-dom";

export default function WhoAreWe() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
                Omni Global
              </h1>
              <div className="w-24 h-1 bg-[#FF6B00] rounded-full"></div>
            </div>

            <div className="space-y-6 leading-relaxed">
              <p className="text-xl font-semibold text-gray-900">
                Shaping futures through expert global education guidance.
              </p>

              <p className="text-lg font-medium text-gray-900">
                Omni Global is a trusted name in international education
                consulting, helping students unlock global opportunities in Japan,
                Korea, Finland, Cyprus, and beyond. We specialize in university
                placements, career counseling, and student visa support.
              </p>

              <p className="text-lg font-medium text-gray-900">
                Our mission is to empower students with knowledge, confidence,
                and resources to thrive in global education systems. We work
                closely with leading universities and institutions to ensure
                transparent processes, tailored advice, and a high visa success rate.
              </p>

              <p className="text-lg font-medium text-gray-900">
                Whether you’re planning for undergraduate or postgraduate studies,
                Omni Global is here to guide you from consultation to campus,
                ensuring a smooth and stress-free experience every step of the way.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <Link
                to="/courses"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Learn More
              </Link>

              <Link
                to="/contact"
                className="border-2 border-gray-300 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Image Section */}
          <div className="space-y-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <img
                  src="/images/Ielts1.jpg"
                  alt="Omni Global Counselling"
                  className="rounded-xl w-full object-cover mb-6 aspect-video"
                />

                {/* Stats or highlights */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">5000+</div>
                    <div className="text-sm text-gray-700">Students Guided</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">98%</div>
                    <div className="text-sm text-gray-700">Visa Success Rate</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Icons */}
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div className="aspect-square bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
