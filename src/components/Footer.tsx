import React from 'react';
import { useContent } from '../context/ContentContext';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const { content } = useContent();

  return (
    <footer className="bg-gray-900 text-gray-400 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-6">{content.brandName}</h3>
            <p className="max-w-md mb-8 leading-relaxed">
              20년 경력의 베테랑이 내 집처럼 정직하고 꼼꼼하게 수리해 드립니다. 
              작은 못 하나부터 큰 인테리어 공사까지 믿고 맡겨주세요.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary" />
                <span>{content.phoneNumber}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-primary" />
                <span>{content.footer.address}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">서비스 바로가기</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-primary transition-colors">주요 서비스</a></li>
              <li><a href="#detailed" className="hover:text-primary transition-colors">세부 수리 항목</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">상담 및 문의</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">사업자 정보</h4>
            <ul className="space-y-4 text-sm">
              <li>대표: {content.footer.owner}</li>
              <li>사업자등록번호: {content.footer.businessNumber}</li>
              <li>업종: 집수리 및 인테리어</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 {content.brandName}. All rights reserved.</p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-white">개인정보처리방침</a>
            <a href="#" className="hover:text-white">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
