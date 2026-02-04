
import React from 'react';
import { Hero } from './components/Hero';
import { WhatIDo } from './components/WhatIDo';
import { WhoIWorkWith } from './components/WhoIWorkWith';
import { VideoSection } from './components/VideoSection';
import { CalendlySection } from './components/CalendlySection';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';
import { Header } from './components/Header';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhatIDo />
        <WhoIWorkWith />
        <VideoSection />
        <CalendlySection />
        <SocialLinks />
      </main>
      <Footer />
    </div>
  );
};

export default App;
