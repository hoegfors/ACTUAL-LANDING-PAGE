import React from 'react';

export const VideoSection: React.FC = () => {
  return (
    <section id="video" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            See How It Works
          </h2>
          <p className="text-brand-text-medium font-medium">My proven framework for luxury lead generation</p>
        </div>
        
        <div className="relative pt-[56.25%] bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-brand-bg transition-transform hover:scale-[1.01] duration-500">
          <iframe 
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/cVWsGPtx3A4" 
            title="Home Service Marketing Strategy Breakdown"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        <div className="mt-10 flex flex-col items-center">
          <div className="w-12 h-0.5 bg-slate-200 mb-6"></div>
          <p className="text-center text-brand-text-medium font-semibold italic max-w-lg">
            "Watch my latest breakdown on how we target $100k+ budget clients for home service brands."
          </p>
        </div>
      </div>
    </section>
  );
};