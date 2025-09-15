import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT US", path: "/about" },
    { name: "OUR SERVICES", path: "/services" },
    { name: "GALLERY", path: "/gallery" },
    { name: "CLIENTS", path: "/clients" },
    { name: "CONTACT US", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50">
      {/* Top Bar */}
      <div className="w-full bg-yellow-500 text-black text-sm font-medium">
        <div
          className="flex justify-between items-center"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "8px 16px",
          }}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <Phone className="w-4 h-4" style={{marginRight: '4px'}} />
              <span className="text-xs sm:text-sm">+91 93762 11981</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4" style={{marginRight: '4px'}} />
              <span className="text-xs sm:text-sm">info@saienterprisecrane.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="font-bold text-xs sm:text-sm">
              24/7 Emergency Service Available
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div
          className="flex justify-between items-center"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "10px 16px",
          }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              className="h-16 w-auto object-contain"
              src="./assets/B.png"
              alt="Sai Enterprise"
            />
            <div className="leading-tight">
              <div className="font-bold text-lg sm:text-xl text-gray-800">
                SAI ENTERPRISE
              </div>
              <div className="text-xs sm:text-sm text-gray-600">
                Lift. Build. Repeat.
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium transition-colors duration-200 hover:text-yellow-600 ${
                  location.pathname === link.path
                    ? "text-yellow-600"
                    : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200"
            style={{padding: '8px 20px'}}>
              GET QUOTE
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-700 hover:text-yellow-600 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="flex flex-col" style={{padding: '8px 16px'}}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block font-medium transition-colors duration-200 hover:text-yellow-600 ${
                    location.pathname === link.path
                      ? "text-yellow-600"
                      : "text-gray-700"
                  }`}
                  onClick={() => setIsOpen(false)}
                  style={{padding: '8px'}}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200 text-center"
                onClick={() => setIsOpen(false)}
                style={{marginTop: '12px', padding: '8px 20px'}}
              >
                GET QUOTE
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
