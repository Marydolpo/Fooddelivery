import React from 'react';
import { Clock, Star } from 'lucide-react';

const BestDeals = () => {
  const deals = [
    {
      id: 1,
      title: 'Best deals Crispy Sandwiches',
      description: 'Enjoy the large size of sandwiches. Complete perfect slice of sandwiches.',
      image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600',
      originalPrice: '₦8500',
      discountPrice: '₦4500',
      discount: '50% OFF',
      category: 'Sandwiches',
      deliveryTime: '30 min',
      rating: 4.8
    },
    {
      id: 2,
      title: 'Celebrate parties with Fried Chicken',
      description: 'Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out best deals for fried chicken.',
      image: 'https://images.pexels.com/photos/236781/pexels-photo-236781.jpeg?auto=compress&cs=tinysrgb&w=600',
      originalPrice: '₦4,180',
      discountPrice: '₦2,000',
      discount: '60% OFF',
      category: 'Chicken',
      deliveryTime: '25 min',
      rating: 4.9
    },
    {
      id: 3,
      title: 'Wanna eat hot & spicy Pizza?',
      description: 'Pair up with a friend and enjoy the best of pizza and hot spicy, crispy chicken wings.',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600',
      originalPrice: '₦10,900',
      discountPrice: '₦8500',
      discount: '57% OFF',
      category: 'Pizza',
      deliveryTime: '35 min',
      rating: 4.7
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {deals.map((deal, index) => (
            <div key={deal.id} className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                      {deal.discount}
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{deal.deliveryTime}</span>
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                        <span>{deal.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} lg:px-8`}>
                <div className="mb-4">
                  <span className="inline-block bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium mb-4">
                    {deal.category}
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4 leading-tight">
                    {deal.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {deal.description}
                  </p>
                </div>

                <div className="flex items-center space-x-4 mb-8">
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl font-bold text-orange-500">{deal.discountPrice}</span>
                    <span className="text-lg text-gray-500 line-through">{deal.originalPrice}</span>
                  </div>
                </div>

                <button className="bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-semibold text-lg shadow-lg hover:shadow-xl">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestDeals;