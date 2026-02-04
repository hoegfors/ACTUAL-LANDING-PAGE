import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            {/* 
                LOGO PLACEMENT: 
                Replace 'logo.png' with your actual image path. 
                The 'h-10' class ensures it stays professional and "not big".
            */}
            <img 
              src="logo.png" 
              alt="Tim Hogfors Logo" 
              className="h-10 w-auto object-contain"
              onError={(e) => {
                // Fallback if image isn't found yet
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <span className="hidden text-brand-navy font-extrabold text-lg tracking-tight">TIM HOGFORS</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#what-i-do" className="text-sm font-medium text-brand-text-medium hover:text-brand-navy transition-colors">Services</a>
            <a href="#who-i-work-with" className="text-sm font-medium text-brand-text-medium hover:text-brand-navy transition-colors">Ideal Client</a>
            <a href="#video" className="text-sm font-medium text-brand-text-medium hover:text-brand-navy transition-colors">How It Works</a>
          </nav>
          <div>
            <a 
              href="#book"
              className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-bold rounded-lg text-white bg-brand-accent hover:bg-brand-accent-hover transition-all shadow-md shadow-orange-500/10"
            >
              Book Call
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};