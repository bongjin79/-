import React from 'react';
import { motion } from 'motion/react';
import { useContent } from '../context/ContentContext';
import { Phone, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const { content } = useContent();

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gray-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={content.hero.imageUrl} 
          alt="Home Repair" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent md:via-white/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6 tracking-wider uppercase">
            {content.hero.title}
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6">
            {content.hero.subtitle.split(',').map((part, i) => (
              <React.Fragment key={i}>
                {part}{i === 0 ? ',' : ''}
                <br className="hidden sm:block" />
              </React.Fragment>
            ))}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
            {content.hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`tel:${content.phoneNumber}`}
              className="flex items-center justify-center space-x-3 bg-primary text-white px-8 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/30"
            >
              <Phone size={24} />
              <span>무료 견적 상담받기</span>
            </a>
            <a 
              href="#services"
              className="flex items-center justify-center space-x-2 bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-colors"
            >
              <span>제공 서비스 보기</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="absolute bottom-10 right-10 hidden lg:block"
      >
        <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <span className="text-xl font-bold">20+</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">현장 경력 20년</p>
            <p className="text-xs text-gray-500">베테랑의 확실한 시공</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
