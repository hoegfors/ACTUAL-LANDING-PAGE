
import React from 'react';
import { Linkedin, Instagram, Youtube } from 'lucide-react';

const socials = [
  { 
    name: 'LinkedIn', 
    url: 'https://www.linkedin.com/in/tim-h%C3%B6gfors-96b944356/',
    icon: Linkedin,
    color: 'hover:text-[#0077b5]'
  },
  { 
    name: 'Instagram', 
    url: 'https://instagram.com/timhogfors',
    icon: Instagram,
    color: 'hover:text-[#e1306c]'
  },
  { 
    name: 'YouTube', 
    url: 'https://youtube.com/@timhogfors',
    icon: Youtube,
    color: 'hover:text-[#ff0000]'
  },
];

export const SocialLinks: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-8">Follow for Daily Marketing Tips</h2>
        <div className="flex justify-center space-x-8">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 bg-slate-50 rounded-2xl text-slate-400 transition-all duration-300 transform hover:-translate-y-1 ${social.color}`}
              title={social.name}
            >
              <social.icon className="w-8 h-8" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
