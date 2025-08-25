import React from 'react';

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-orange-500 via-orange-600 to-yellow-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Are you ready to order with the best deals?
            </h2>
            <button className="bg-white text-orange-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-semibold text-lg shadow-lg hover:shadow-xl">
              Proceed to order
            </button>
          </div>

          {/* Right Content - Food Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Delicious Food"
                className="w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;