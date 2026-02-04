import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-bg">
      {/* Background Gradient using brand orange (249, 115, 22) */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(249,115,22,0.06)_0%,rgba(248,250,252,0)_100%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-100/50 text-brand-accent text-xs font-bold uppercase tracking-wider mb-8">
          Exclusively for Luxury Home Services
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-navy tracking-tight leading-tight max-w-4xl mx-auto mb-8">
          Stop Waiting on Referrals — Get <span className="text-brand-accent">Predictable Leads</span> for Your Home Service Business
        </h1>
        
        <p className="text-lg sm:text-xl text-brand-text-medium max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          I help luxury home service businesses generate 5-10 qualified consultations per month with $100k+ budget clients through Meta ads and high-converting funnels.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#book"
            className="w-full sm:w-auto px-8 py-4 bg-brand-accent text-white font-bold rounded-xl text-lg shadow-xl shadow-orange-600/25 hover:bg-brand-accent-hover hover:scale-[1.02] transition-all flex items-center justify-center"
          >
            Book Free Strategy Call
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          
          <a 
            href="#video"
            className="w-full sm:w-auto px-8 py-4 bg-white text-brand-text-dark font-bold rounded-xl text-lg border-2 border-slate-200 hover:border-brand-navy hover:text-brand-navy transition-all flex items-center justify-center"
          >
            <Play className="mr-2 w-5 h-5 fill-current" />
            Watch My Latest Video
          </a>
        </div>
        
        <div className="mt-16 text-brand-text-medium text-sm font-semibold uppercase tracking-widest opacity-60">
          Trusted by premium pool builders & custom renovators
        </div>
      </div>
    </section>
  );
};