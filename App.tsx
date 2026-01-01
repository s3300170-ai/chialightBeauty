
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import AIAssistant from './components/AIAssistant';
import ScheduleManager from './components/ScheduleManager';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import { AppSection } from './types';
import { Instagram, MessageCircleMore } from 'lucide-react';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);
  const IG_URL = "https://www.instagram.com/chialight.lash.beauty/?igsh=c2xxYTR0M3Vidm15#";
  const LINE_URL = "https://lin.ee/yOBi42S";

  const navigateTo = (section: AppSection) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (currentSection) {
      case AppSection.HOME:
        return (
          <>
            <Hero onNavigate={navigateTo} />
            <Services onNavigate={navigateTo} />
            <div className="bg-[#e3dac9] py-16 text-center px-4">
              <h3 className="text-xl md:text-2xl font-serif italic text-[#5c4033]">" 美，是一場由內而外的修煉，在「蕎光 Chialight」，我們為妳照亮每一處細節。"</h3>
            </div>
            <Gallery />
            <AIAssistant />
          </>
        );
      case AppSection.SERVICES:
        return <Services onNavigate={navigateTo} />;
      case AppSection.GALLERY:
        return <Gallery />;
      case AppSection.BOOKING:
        return <BookingForm />;
      case AppSection.CONSULTANT:
        return <AIAssistant />;
      case AppSection.SCHEDULE:
        return <ScheduleManager />;
      case AppSection.ADMIN:
        return <AdminDashboard />;
      default:
        return <Hero onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf7] flex flex-col relative">
      <Navbar currentSection={currentSection} onNavigate={navigateTo} />
      
      <main className="flex-grow pt-20">
        {renderSection()}
      </main>

      <div className="fixed bottom-8 right-8 z-[60] flex flex-col space-y-4 items-end">
        <a 
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center"
          aria-label="Book on Line"
        >
          <span className="mr-3 px-4 py-2 bg-white text-[#5c4033] text-sm font-medium rounded-full shadow-lg border border-[#e3dac9] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 pointer-events-none">
            Line 線上預約
          </span>
          <div className="w-14 h-14 bg-[#06C755] rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform duration-300">
            <MessageCircleMore className="w-7 h-7" />
          </div>
        </a>

        <a 
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center"
          aria-label="View Portfolio on Instagram"
        >
          <span className="mr-3 px-4 py-2 bg-white text-[#5c4033] text-sm font-medium rounded-full shadow-lg border border-[#e3dac9] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 pointer-events-none">
            看看我的作品
          </span>
          <div className="w-14 h-14 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform duration-300">
            <Instagram className="w-7 h-7" />
          </div>
        </a>
      </div>

      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
