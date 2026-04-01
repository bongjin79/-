import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteContent } from '../types';
import { INITIAL_CONTENT } from '../constants';

interface ContentContextType {
  content: SiteContent;
  updateContent: (newContent: SiteContent) => void;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('site_content');
    if (!saved) return INITIAL_CONTENT;
    
    try {
      const parsed = JSON.parse(saved);
      // Deep merge to ensure new fields in INITIAL_CONTENT are preserved
      return {
        ...INITIAL_CONTENT,
        ...parsed,
        hero: { ...INITIAL_CONTENT.hero, ...parsed.hero },
        footer: { ...INITIAL_CONTENT.footer, ...parsed.footer },
        socialLinks: { ...INITIAL_CONTENT.socialLinks, ...parsed.socialLinks },
        // For arrays, we might need more careful merging if the structure changed
        services: parsed.services?.map((s: any, i: number) => ({
          ...INITIAL_CONTENT.services[i],
          ...s
        })) || INITIAL_CONTENT.services
      };
    } catch (e) {
      return INITIAL_CONTENT;
    }
  });

  useEffect(() => {
    localStorage.setItem('site_content', JSON.stringify(content));
    // Update CSS variables for theme
    document.documentElement.style.setProperty('--primary-color', content.pointColor);
  }, [content]);

  const updateContent = (newContent: SiteContent) => {
    setContent(newContent);
  };

  const resetContent = () => {
    setContent(INITIAL_CONTENT);
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within a ContentProvider');
  return context;
};
