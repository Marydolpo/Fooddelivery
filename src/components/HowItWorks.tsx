import React from 'react';
import { MapPin, User, Utensils, Clock } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: MapPin,
      title: 'Select location',
      description: 'Choose the location where your food will be delivered.'
    },
    {
      icon: User,
      title: 'Choose order',
      description: 'Check over hundreds of menus to pick your favorite food.'
    },
    {
      icon: Utensils,
      title: 'Pay advanced',
      description: 'It\'s quick, safe, and simple. Select several methods of payment.'
    },
    {
      icon: Clock,
      title: 'Enjoy meals',
      description: 'Food is made and delivered directly to your home.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            How does it work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300">
                  <step.icon className="w-10 h-10 text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;