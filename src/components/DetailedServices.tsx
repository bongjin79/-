import React from 'react';
import { useContent } from '../context/ContentContext';
import { CheckCircle2 } from 'lucide-react';

export const DetailedServices: React.FC = () => {
  const { content } = useContent();

  return (
    <section id="detailed" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl shadow-gray-200/50">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                이런 일들도 <br />
                <span className="text-primary">뚝딱 해결해 드립니다!</span>
              </h2>
              <p className="text-gray-500 mb-10 text-lg">
                리스트에 없는 작업이라도 문의해 주세요. <br />
                20년 경력의 노하우로 최선을 다해 도와드리겠습니다.
              </p>
              <div className="flex flex-wrap gap-3">
                {content.detailedServices.map((item, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 bg-gray-50 text-gray-700 rounded-xl text-sm font-medium border border-gray-100 flex items-center space-x-2"
                  >
                    <CheckCircle2 size={14} className="text-primary" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[2rem] overflow-hidden">
                <img 
                  src={content.detailedImageUrl} 
                  alt="Repair Tools" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Info */}
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-8 rounded-3xl shadow-2xl hidden sm:block">
                <p className="text-2xl font-bold mb-1">정직한 가격</p>
                <p className="opacity-80">거품 없는 투명한 견적을 약속합니다.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
