
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TicketBooking from './components/TicketBooking';
import Trailer from './components/Trailer';
import FAQSection from './components/FAQSection';
import MovieRow from './components/MovieRow';
import CountdownSection from './components/CountdownSection';
import { APP_CONFIG } from './config';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="relative z-20 pb-12 mt-[-5vw]">
          <MovieRow title={APP_CONFIG.galleryTitle} images={APP_CONFIG.galleryImages} />
          <CountdownSection />
        </div>

        <TicketBooking />
        
        <Trailer />
        
        <FAQSection />
      </main>

      <footer className="bg-[#141414] py-12 px-4 md:px-12 border-t border-white/5 text-gray-600 text-[10px] font-bold uppercase tracking-widest text-center">
        <div className="max-w-6xl mx-auto">
          <p>© 2024 {APP_CONFIG.brandName} ORIGINAL PRODUCTIONS. ALL RIGHTS RESERVED.</p>
          <div className="flex justify-center gap-6 mt-4">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Entry</span>
            <span className="hover:text-white cursor-pointer transition-colors">Press Center</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
