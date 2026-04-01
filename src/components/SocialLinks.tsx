import React from 'react';
import { useContent } from '../context/ContentContext';
import { ExternalLink } from 'lucide-react';

export const SocialLinks: React.FC = () => {
  const { content } = useContent();

  const platforms = [
    { name: '당근마켓', icon: ExternalLink, color: 'bg-[#FF8A3D]', link: content.socialLinks.danggeun },
    { name: '숨고', icon: ExternalLink, color: 'bg-[#00C7AE]', link: content.socialLinks.soomgo },
    { name: '네이버', icon: ExternalLink, color: 'bg-[#03C75A]', link: content.socialLinks.naver },
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">다양한 채널에서 만나보세요</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {platforms.map((p) => (
            <a
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-3 px-8 py-4 rounded-2xl text-white font-bold transition-transform hover:scale-105 shadow-lg ${p.color}`}
            >
              <p.icon size={20} />
              <span>{p.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
