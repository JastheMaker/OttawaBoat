import React from 'react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '1',
    title: 'Exterior Hull & Deck',
    description: 'Complete removal of algae, hard water spots, and oxidation. Deep cleaning of all fiberglass surfaces.',
    priceRange: '$150',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '2',
    title: 'Interior Detailing',
    description: 'Deep clean of seats, cabins, and carpets. Vinyl protection and stain removal included.',
    priceRange: '$200',
    image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '3',
    title: 'Wax & Polish',
    description: 'Gelcoat restoration and high-grade marine wax application for long-term UV protection.',
    priceRange: '$400',
    image: 'https://images.unsplash.com/photo-1562233237-10673397a609?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '4',
    title: 'Seasonal Packages',
    description: 'Full spring prep or winterization cleaning. The ultimate value preservation for Ottawa boaters.',
    priceRange: '$800',
    image: 'https://images.unsplash.com/photo-1559139225-8216b8e8303e?auto=format&fit=crop&q=80&w=1000'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">What We Do</h2>
          <p className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Professional Detailing Services</p>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-slate-600">
            Expert marine care specifically designed for the unique environmental challenges of the Ottawa River and Rideau Canal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group bg-slate-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-blue-600 shadow-sm border border-blue-50">
                  Starting {service.priceRange}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                <a 
                  href="#contact" 
                  className="inline-flex items-center text-blue-600 font-bold text-sm group-hover:underline"
                >
                  Book this service
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;