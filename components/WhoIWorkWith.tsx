import React from 'react';

export const WhoIWorkWith: React.FC = () => {
  return (
    <section id="who-i-work-with" className="py-24 bg-brand-bg border-y border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-10">
          Who This Works For
        </h2>
        <div className="space-y-8 text-lg text-brand-text-medium leading-relaxed max-w-3xl mx-auto font-medium">
          <p>
            I partner exclusively with established luxury home service businesses—primarily 
            <span className="text-brand-text-dark font-bold underline decoration-brand-accent decoration-2 underline-offset-4"> custom pool builders, landscape architects, outdoor living designers, and premium contractors</span> 
            who have been in business for 3+ years and are generating $500k–$5M in annual revenue.
          </p>
          <p>
            This system is designed for owners who are tired of 
            <span className="text-brand-text-dark font-semibold"> relying 100% on inconsistent referrals</span> and 
            wasting time with "tire-kickers" or budget shoppers. We focus on high-ticket projects 
            ranging from <span className="text-brand-navy font-extrabold">$100k to $500k</span>.
          </p>
          <p>
            If you have the team to handle growth but lack a predictable, hands-off way to 
            secure <span className="text-brand-accent font-bold">5-10 qualified consultations every month</span> from affluent 
            homeowners in high-value markets, we should talk.
          </p>
        </div>
      </div>
    </section>
  );
};