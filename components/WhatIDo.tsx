import React from 'react';
import { Target, Filter, Zap } from 'lucide-react';

const services = [
  {
    title: 'Meta Ads Management',
    description: 'Target affluent homeowners with precision. We reach the exact neighborhoods and demographics looking for high-end services.',
    icon: Target,
  },
  {
    title: 'High-Converting Funnels',
    description: 'Pre-qualify leads before they waste your time. Our systems filter out tire-kickers so you only talk to serious clients.',
    icon: Filter,
  },
  {
    title: 'Done-For-You Campaigns',
    description: 'I handle everything from creative to tracking — you focus on serving clients and growing your team.',
    icon: Zap,
  },
];

export const WhatIDo: React.FC = () => {
  return (
    <section id="what-i-do" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            How I Help Home Service Businesses Get More Leads
          </h2>
          <div className="w-16 h-1 bg-brand-accent mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-brand-bg p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all border border-slate-100 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-navy transition-colors duration-300">
                <service.icon className="w-8 h-8 text-brand-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-brand-text-dark mb-4">{service.title}</h3>
              <p className="text-brand-text-medium leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};