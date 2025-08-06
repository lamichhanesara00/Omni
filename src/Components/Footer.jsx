import React from "react";
import {
  Home,
  BookOpen,
  Users,
  Mail,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const countryFlags = {
    cyprus: "🇨🇾",
    japan: "🇯🇵",
    finland: "🇫🇮",
    korea: "🇰🇷",
  };

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/people/Omni-Global-Intl-Education-Consultancy/61571380600997/?mibextid=wwXIfr&rdid=uhofM8HplvAqYlp4&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F16poRG8qF2%2F%3Fmibextid%3DwwXIfr",
      label: "Facebook",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/omniglobal2018/?igsh=MW9panZxYjB5MzVrMQ%3D%3D",
      label: "Instagram",
    },
    {
      icon: ExternalLink,
      href: "https://www.tiktok.com/@omniglobal?_t=ZS-8yI9fJV9xo0&_r=1",
      label: "TikTok",
    },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Grid 1: Logo & Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img
                src="/images/logo.png"
                alt="Logo"
                className="w-16 h-16 object-contain drop-shadow-md"
              />
              <div>
                <h3 className="text-xl font-bold text-white">Omni Global</h3>
                <p className="text-sm text-gray-400">
                  Study Abroad Consultancy
                </p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Empowering students to achieve their global education dreams. We
              provide comprehensive guidance and support for studying abroad in
              top destinations worldwide.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#009DEB] transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#009DEB]"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="http://localhost:5173/"
                  className="flex items-center gap-2 text-gray-300 hover:text-[#FF6B00] transition-colors duration-300 group"
                >
                  <Home className="w-4 h-4 group-hover:scale-110" />
                  Home
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:5173/courses"
                  className="flex items-center gap-2 text-gray-300 hover:text-[#FF6B00] transition-colors duration-300 group"
                >
                  <BookOpen className="w-4 h-4 group-hover:scale-110" />
                  Courses
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:5173/about"
                  className="flex items-center gap-2 text-gray-300 hover:text-[#FF6B00] transition-colors duration-300 group"
                >
                  <Users className="w-4 h-4 group-hover:scale-110" />
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:5173/contact"
                  className="flex items-center gap-2 text-gray-300 hover:text-[#FF6B00] transition-colors duration-300 group"
                >
                  <Mail className="w-4 h-4 group-hover:scale-110" />
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Study Destinations */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white relative">
              Study Destinations
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#009DEB]"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="http://localhost:5173/cyprus"
                  className="flex items-center gap-3 text-gray-300 hover:text-[#009DEB] transition-colors duration-300 group"
                >
                  <span className="text-lg">{countryFlags.cyprus}</span>
                  Study in Cyprus
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:5173/japan"
                  className="flex items-center gap-3 text-gray-300 hover:text-[#009DEB] transition-colors duration-300 group"
                >
                  <span className="text-lg">{countryFlags.japan}</span>
                  Study in Japan
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:5173/finland"
                  className="flex items-center gap-3 text-gray-300 hover:text-[#009DEB] transition-colors duration-300 group"
                >
                  <span className="text-lg">{countryFlags.finland}</span>
                  Study in Finland
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:5173/korea"
                  className="flex items-center gap-3 text-gray-300 hover:text-[#009DEB] transition-colors duration-300 group"
                >
                  <span className="text-lg">{countryFlags.korea}</span>
                  Study in Korea
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-sm text-gray-400 mb-2">🌟 Popular Choice</p>
              <p className="text-white font-medium">
                Over 500+ students placed successfully!
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white relative">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#009DEB]"></span>
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="bg-[#009DEB] w-10 h-10 rounded-lg flex items-center justify-center group-hover:bg-[#FF6B00] transition-colors duration-300">
                  <MapPin className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Visit Our Office</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    123 Education Street
                    <br />
                    Kathmandu, Nepal 44600
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="bg-[#009DEB] w-10 h-10 rounded-lg flex items-center justify-center">
                  <Phone className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Call Us</p>
                  <p className="text-gray-400 text-sm">9868566333</p>
                  <p className="text-gray-400 text-sm">+977-98-1234-5678</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="bg-[#009DEB] w-10 h-10 rounded-lg flex items-center justify-center">
                  <Mail className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Email Us</p>
                  <p className="text-gray-400 text-sm">omniglobal360@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="bg-[#009DEB] w-10 h-10 rounded-lg flex items-center justify-center">
                  <Clock className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Office Hours</p>
                  <p className="text-gray-400 text-sm">
                    Sun - Fri: 9:00 AM - 6:00 PM
                  </p>
                  <p className="text-gray-400 text-sm">Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <p>&copy; {currentYear} Omni Global. All rights reserved.</p>
            <span className="hidden md:block">|</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#FF6B00]">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#FF6B00]">
                Terms of Service
              </a>
            </div>
          </div>
          <div className="text-sm text-gray-400 flex items-center gap-2">
            <span>Made with</span>
            <span className="text-red-500 animate-pulse">❤️</span>
            <span>for students worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
