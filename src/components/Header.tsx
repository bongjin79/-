import React from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { content } = useContent();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl sm:text-2xl font-bold text-primary tracking-tight">
              {content.brandName}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">서비스</a>
            <a href="#detailed" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">세부항목</a>
            <a href="#contact-form" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">견적문의</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">채널연결</a>
            <a 
              href={`tel:${content.phoneNumber}`}
              className="flex items-center space-x-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              <Phone size={16} />
              <span>{content.phoneNumber}</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-primary p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-bottom border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-600 border-bottom border-gray-50">서비스</a>
              <a href="#detailed" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-600 border-bottom border-gray-50">세부항목</a>
              <a href="#contact-form" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-600 border-bottom border-gray-50">견적문의</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-600 border-bottom border-gray-50">채널연결</a>
              <a 
                href={`tel:${content.phoneNumber}`}
                className="flex items-center justify-center space-x-2 bg-primary text-white px-5 py-4 rounded-xl text-base font-semibold mt-4"
              >
                <Phone size={20} />
                <span>{content.phoneNumber} 바로걸기</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
