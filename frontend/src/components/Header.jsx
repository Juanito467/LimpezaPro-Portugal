import React, { useState, useEffect } from 'react';
import { Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { companyInfo } from '../data/mock';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <span className={`text-2xl font-bold transition-colors ${
              scrolled ? 'text-slate-900' : 'text-white'
            }`}>
              {companyInfo.name}
            </span>
          </motion.div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Services', 'Gallery', 'Testimonials', 'Pricing', 'Contact'].map((item, index) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:scale-105 ${
                  scrolled
                    ? 'text-slate-700 hover:text-blue-600'
                    : 'text-white hover:text-blue-200'
                }`}
              >
                {item}
              </motion.button>
            ))}
          </nav>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:flex items-center space-x-4"
          >
            <a
              href={`tel:${companyInfo.phone}`}
              className={`flex items-center space-x-2 text-sm transition-colors ${
                scrolled
                  ? 'text-slate-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-200'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>{companyInfo.phone}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
