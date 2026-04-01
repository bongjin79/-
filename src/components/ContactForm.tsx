import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export const ContactForm: React.FC = () => {
  const { content } = useContent();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://formspree.io/f/mqegbrgb', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact-form" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-gray-200/50 border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">빠른 견적 문의</h2>
            <p className="text-gray-500">
              수리가 필요한 곳의 사진과 내용을 보내주시면 <br className="hidden sm:block" />
              확인 후 빠르게 연락드리겠습니다.
            </p>
          </div>

          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">문의가 접수되었습니다!</h3>
              <p className="text-gray-500 mb-8">확인 후 신속하게 연락드리겠습니다. 감사합니다.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="text-primary font-bold hover:underline"
              >
                새로 문의하기
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">성함</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    placeholder="홍길동"
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">연락처</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    required 
                    placeholder="010-0000-0000"
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">지역 (도봉, 노원 등)</label>
                <input 
                  type="text" 
                  name="location" 
                  required 
                  placeholder="예: 도봉구 방학동"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">수리 내용</label>
                <textarea 
                  name="message" 
                  required 
                  rows={4}
                  placeholder="수리가 필요한 부분과 증상을 자세히 적어주세요."
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center space-x-3 bg-primary text-white py-5 rounded-2xl text-lg font-bold hover:opacity-90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
              >
                {status === 'submitting' ? (
                  <span>보내는 중...</span>
                ) : (
                  <>
                    <Send size={20} />
                    <span>견적 문의 보내기</span>
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-center text-red-500 text-sm font-medium">
                  오류가 발생했습니다. 잠시 후 다시 시도하거나 전화로 문의해 주세요.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
