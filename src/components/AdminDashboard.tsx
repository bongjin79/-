import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Save, RotateCcw, Image as ImageIcon, Palette, Type, Layout, Share2, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const AdminDashboard: React.FC = () => {
  const { content, updateContent, resetContent } = useContent();
  const [localContent, setLocalContent] = useState(content);
  const [activeTab, setActiveTab] = useState<'basic' | 'hero' | 'services' | 'social' | 'footer'>('basic');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    updateContent(localContent);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm('모든 설정을 초기값으로 되돌리시겠습니까?')) {
      resetContent();
      setLocalContent(content);
    }
  };

  const updateField = (path: string, value: any) => {
    const keys = path.split('.');
    const newContent = { ...localContent };
    let current: any = newContent;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    setLocalContent(newContent);
  };

  const tabs = [
    { id: 'basic', label: '기본 설정', icon: Info },
    { id: 'hero', label: '메인 배너', icon: Layout },
    { id: 'services', label: '서비스 관리', icon: Type },
    { id: 'social', label: '소셜 연동', icon: Share2 },
    { id: 'footer', label: '하단 정보', icon: Palette },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">관리자 대시보드</h1>
            <p className="text-gray-500 mt-1">웹사이트의 모든 내용을 실시간으로 수정할 수 있습니다.</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <RotateCcw size={18} />
              <span>초기화</span>
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-6 py-2 bg-primary text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              <Save size={18} />
              <span>{isSaved ? '저장됨!' : '변경사항 저장'}</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row min-h-[600px]">
          {/* Sidebar Tabs */}
          <div className="w-full md:w-64 bg-gray-50 border-r border-gray-100 p-4 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {activeTab === 'basic' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">기본 정보 설정</h2>
                  <div className="grid gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">업체명</label>
                      <input 
                        type="text" 
                        value={localContent.brandName || ''}
                        onChange={(e) => updateField('brandName', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">대표 전화번호</label>
                      <input 
                        type="text" 
                        value={localContent.phoneNumber || ''}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">포인트 컬러 (Hex)</label>
                      <div className="flex space-x-3">
                        <input 
                          type="color" 
                          value={localContent.pointColor || '#000000'}
                          onChange={(e) => updateField('pointColor', e.target.value)}
                          className="h-12 w-20 rounded-lg cursor-pointer"
                        />
                        <input 
                          type="text" 
                          value={localContent.pointColor || ''}
                          onChange={(e) => updateField('pointColor', e.target.value)}
                          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'hero' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">메인 배너 설정</h2>
                  <div className="grid gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">상단 라벨</label>
                      <input 
                        type="text" 
                        value={localContent.hero.title || ''}
                        onChange={(e) => updateField('hero.title', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">메인 제목</label>
                      <input 
                        type="text" 
                        value={localContent.hero.subtitle || ''}
                        onChange={(e) => updateField('hero.subtitle', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">설명 문구</label>
                      <textarea 
                        rows={3}
                        value={localContent.hero.description || ''}
                        onChange={(e) => updateField('hero.description', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">배경 이미지 URL</label>
                      <input 
                        type="text" 
                        value={localContent.hero.imageUrl || ''}
                        onChange={(e) => updateField('hero.imageUrl', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">주요 서비스 관리</h2>
                  <div className="mb-8">
                    <label className="block text-sm font-bold text-gray-700 mb-2">세부 서비스 섹션 이미지 URL</label>
                    <input 
                      type="text" 
                      value={localContent.detailedImageUrl || ''}
                      onChange={(e) => updateField('detailedImageUrl', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-4">
                    {localContent.services.map((service, idx) => (
                      <div key={service.id} className="p-4 border border-gray-100 rounded-2xl bg-gray-50">
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <input 
                            type="text" 
                            value={service.title || ''}
                            onChange={(e) => {
                              const newServices = [...localContent.services];
                              newServices[idx].title = e.target.value;
                              updateField('services', newServices);
                            }}
                            placeholder="서비스명"
                            className="px-3 py-2 rounded-lg border border-gray-200 outline-none"
                          />
                          <input 
                            type="text" 
                            value={service.icon || ''}
                            onChange={(e) => {
                              const newServices = [...localContent.services];
                              newServices[idx].icon = e.target.value;
                              updateField('services', newServices);
                            }}
                            placeholder="아이콘명 (Lucide)"
                            className="px-3 py-2 rounded-lg border border-gray-200 outline-none"
                          />
                        </div>
                        <input 
                          type="text" 
                          value={service.imageUrl || ''}
                          onChange={(e) => {
                            const newServices = [...localContent.services];
                            newServices[idx].imageUrl = e.target.value;
                            updateField('services', newServices);
                          }}
                          placeholder="이미지 URL"
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none mb-3"
                        />
                        <input 
                          type="text" 
                          value={service.description || ''}
                          onChange={(e) => {
                            const newServices = [...localContent.services];
                            newServices[idx].description = e.target.value;
                            updateField('services', newServices);
                          }}
                          placeholder="설명"
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'social' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">소셜 미디어 링크</h2>
                  <div className="grid gap-6">
                    {Object.entries(localContent.socialLinks).map(([key, value]) => (
                      <div key={key}>
                        <label className="block text-sm font-bold text-gray-700 mb-2 capitalize">{key}</label>
                        <input 
                          type="text" 
                          value={value || ''}
                          onChange={(e) => updateField(`socialLinks.${key}`, e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'footer' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">하단 정보 설정</h2>
                  <div className="grid gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">사업장 주소</label>
                      <input 
                        type="text" 
                        value={localContent.footer.address || ''}
                        onChange={(e) => updateField('footer.address', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">사업자 번호</label>
                      <input 
                        type="text" 
                        value={localContent.footer.businessNumber || ''}
                        onChange={(e) => updateField('footer.businessNumber', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">대표자명</label>
                      <input 
                        type="text" 
                        value={localContent.footer.owner || ''}
                        onChange={(e) => updateField('footer.owner', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
