import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { DetailedServices } from './components/DetailedServices';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactForm } from './components/ContactForm';
import { ContentProvider } from './context/ContentContext';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Settings } from 'lucide-react';

const HomePage = () => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-grow">
      <Hero />
      <Services />
      <DetailedServices />
      <ContactForm />
      <SocialLinks />
    </main>
    <Footer />
    
    {/* Admin Access Button (Floating) */}
    <Link 
      to="/admin" 
      className="fixed bottom-6 right-6 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-[100]"
      title="관리자 페이지"
    >
      <Settings size={20} />
    </Link>
  </div>
);

const AdminPage = () => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <AdminDashboard />
    <Footer />
  </div>
);

export default function App() {
  return (
    <ContentProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Router>
    </ContentProvider>
  );
}
