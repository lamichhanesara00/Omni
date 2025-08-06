import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  GraduationCap,
  BookOpen,
  Users,
  Mail,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  const { pathname } = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleMobileDropdown = () =>
    setMobileDropdownOpen(!mobileDropdownOpen);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const navLinkClass = (path) => {
    const base =
      "relative py-2 transition-all duration-300 group cursor-pointer flex items-center gap-2";
    const active =
      pathname === path ? "text-[#FF6B00]" : "text-white hover:text-[#FF6B00]";
    return `${base} ${active}`;
  };

  const mobileNavLinkClass = (path) => {
    const base =
      "flex items-center gap-3 py-3 px-4 rounded-lg transition-all duration-300 group";
    const active =
      pathname === path
        ? "text-[#FF6B00] bg-white/10 shadow-lg"
        : "text-white hover:text-[#FF6B00] hover:bg-white/5";
    return `${base} ${active}`;
  };

  const countryFlags = {
    cyprus: "🇨🇾",
    japan: "🇯🇵",
    finland: "🇫🇮",
    korea: "🇰🇷",
  };

  return (
    <header className="bg-gradient-to-r from-[#009DEB] to-[#191970] text-white shadow-lg w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo linking to homepage */}
        <a href="http://localhost:5173/" className="flex items-center space-x-3">
          <img
            src="/images/logo.png"
            alt="Omni Global Logo"
            className="w-20 h-20 object-contain drop-shadow-md"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10 font-medium text-lg">
          <Link to="/" className={navLinkClass("/")}>
            <Home className="w-5 h-5" />
            Home
          </Link>
          <Link to="/about" className={navLinkClass("/about")}>
            <Users className="w-5 h-5" />
            About Us
          </Link>

          {/* Dropdown - Study Abroad */}
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="relative py-2 flex items-center gap-2 text-white hover:text-[#FF6B00] transition-all duration-300 group">
              <GraduationCap className="w-5 h-5" />
              Study Abroad
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute left-0 mt-2 bg-white text-gray-800 shadow-2xl rounded-xl z-20 w-64 overflow-hidden transition-all duration-300 transform ${
                dropdownOpen
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-2 invisible"
              }`}
            >
              <div className="py-2">
                {["cyprus", "japan", "finland", "korea"].map((country) => (
                  <Link
                    key={country}
                    to={`/${country}`}
                    className={`block px-6 py-3 hover:bg-gradient-to-r hover:from-[#E0F3FF] hover:to-[#B8E6FF] transition-all duration-200 relative group ${
                      pathname === `/${country}` ? "text-[#FF6B00]" : ""
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <span className="text-xl">{countryFlags[country]}</span>
                      Study in{" "}
                      {country.charAt(0).toUpperCase() + country.slice(1)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/courses" className={navLinkClass("/courses")}>
            <BookOpen className="w-5 h-5" />
            Courses
          </Link>

          <Link to="/contact" className={navLinkClass("/contact")}>
            <Mail className="w-5 h-5" />
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
          >
            {menuOpen ? (
              <X className="w-7 h-7 text-white rotate-90" />
            ) : (
              <Menu className="w-7 h-7 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden bg-gradient-to-r from-[#4682B4] to-[#191970] transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-5 space-y-2">
          <Link to="/" className={mobileNavLinkClass("/")}>
            <Home className="w-5 h-5" />
            Home
          </Link>
          <Link to="/about" className={mobileNavLinkClass("/about")}>
            <Users className="w-5 h-5" />
            About Us
          </Link>

          {/* Mobile Dropdown - Study Abroad */}
          <div className="space-y-2">
            <button
              onClick={toggleMobileDropdown}
              className="w-full flex items-center justify-between gap-3 py-3 px-4 rounded-lg text-white hover:text-[#FF6B00] hover:bg-white/5"
            >
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5" />
                Study Abroad
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  mobileDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`ml-4 space-y-1 transition-all duration-300 overflow-hidden ${
                mobileDropdownOpen
                  ? "max-h-64 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {["cyprus", "japan", "finland", "korea"].map((country) => (
                <Link
                  key={country}
                  to={`/${country}`}
                  className={`flex items-center gap-3 py-2 px-4 rounded-lg transition-all duration-200 ${
                    pathname === `/${country}`
                      ? "text-[#FF6B00] bg-white/10 shadow-md"
                      : "text-white hover:text-[#FF6B00] hover:bg-white/5"
                  }`}
                >
                  <span className="text-lg">{countryFlags[country]}</span>
                  Study in{" "}
                  {country.charAt(0).toUpperCase() + country.slice(1)}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/courses" className={mobileNavLinkClass("/courses")}>
            <BookOpen className="w-5 h-5" />
            Courses
          </Link>

          <Link to="/contact" className={mobileNavLinkClass("/contact")}>
            <Mail className="w-5 h-5" />
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
