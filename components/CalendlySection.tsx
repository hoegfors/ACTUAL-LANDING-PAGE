import React from 'react';

export const CalendlySection: React.FC = () => {
  return (
    <section id="book" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
            Ready to Stop Relying on Referrals?
          </h2>
          <p className="text-lg text-brand-text-medium max-w-2xl mx-auto font-medium">
            Book a free 30-minute strategy call. I'll show you what's working for other luxury home service businesses and how we can implement it for you.
          </p>
        </div>
        
        <div className="bg-white rounded-[2.5rem] p-4 sm:p-8 border border-slate-200 shadow-xl overflow-hidden">
          <div className="calendly-inline-widget w-full" style={{ minWidth: '320px', height: '700px' }}>
            <iframe
              src="https://calendly.com/timhogfors/30min?hide_event_type_details=1&hide_gdpr_banner=1"
              width="100%"
              height="100%"
              frameBorder="0"
              className="rounded-2xl"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};