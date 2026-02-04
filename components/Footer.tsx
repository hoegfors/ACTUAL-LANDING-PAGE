import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center md:items-start mb-12">
          <img 
            src="logo.png" 
            alt="Tim Hogfors" 
            className="h-12 w-auto mb-4 opacity-80"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="order-3 md:order-1 text-brand-text-medium text-sm font-medium">
            © 2026 Tim Hogfors. All rights reserved.
          </div>
          
          <div className="order-1 md:order-2">
            <a 
              href="mailto:contact@timhogfors.com"
              className="text-brand-navy font-bold text-lg hover:text-brand-accent transition-colors underline decoration-brand-accent/30 decoration-2 underline-offset-4"
            >
              contact@timhogfors.com
            </a>
          </div>
          
          <div className="flex space-x-8 text-sm text-brand-text-medium font-semibold order-2 md:order-3">
            <a href="#" className="hover:text-brand-navy transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-navy transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};