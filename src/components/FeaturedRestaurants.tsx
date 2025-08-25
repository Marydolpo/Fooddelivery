import React from 'react';
import { Star, Clock, MapPin } from 'lucide-react';

const FeaturedRestaurants = () => {
  const restaurants = [
    {
      id: 1,
      name: 'Buddha bowl',
      cuisine: 'vegetarian',
      rating: 4.6,
      deliveryTime: '46 min',
      deliveryFee: 'Free delivery',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Popular'
    },
    {
      id: 2,
      name: 'Pizzahub',
      cuisine: 'Pizza',
      rating: 4.3,
      deliveryTime: '25 min',
      deliveryFee: 'Free delivery',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Fast'
    },
    {
      id: 3,
      name: 'Cereals raw flours',
      cuisine: 'Desserts',
      rating: 4.1,
      deliveryTime: '24 min',
      deliveryFee: 'Free delivery',
      image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'New'
    },
    {
      id: 4,
      name: 'Burger',
      cuisine: 'Desserts',
      rating: 4.9,
      deliveryTime: '35 min',
      deliveryFee: 'Free delivery',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Top Rated'
    },
    {
      id: 5,
      name: 'Crispy sandwich',
      cuisine: 'Desserts',
      rating: 4.7,
      deliveryTime: '64 min',
      deliveryFee: 'Free delivery',
      image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Trending'
    },
    {
      id: 6,
      name: 'Kuakata Fried Chicken',
      cuisine: 'Chicken',
      rating: 4.3,
      deliveryTime: '54 min',
      deliveryFee: 'Free delivery',
      image:  'https://images.pexels.com/photos/236781/pexels-photo-236781.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Local Favorite'
    },
    {
      id: 7,
      name: 'Dancake',
      cuisine: 'Desserts',
      rating: 4.4,
      deliveryTime: '34 min',
      deliveryFee: 'Free delivery',
      image: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Healthy'
    },
    {
      id: 8,
      name: 'Taco Bell',
      cuisine: 'Tacos',
      rating: 4.2,
      deliveryTime: '15 min',
      deliveryFee: 'Free delivery',
      image:  'https://images.pexels.com/photos/8230030/pexels-photo-8230030.jpeg?auto=compress&cs=tinysrgb&w=400',
      badge: 'Quick Bite'
    }
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Popular': return 'bg-red-500';
      case 'Fast': return 'bg-blue-500';
      case 'New': return 'bg-green-500';
      case 'Top Rated': return 'bg-purple-500';
      case 'Trending': return 'bg-pink-500';
      case 'Local Favorite': return 'bg-indigo-500';
      case 'Healthy': return 'bg-emerald-500';
      default: return 'bg-orange-500';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured Restaurants
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from thousands of restaurants and have your favorite food delivered to your door
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`${getBadgeColor(restaurant.badge)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                      {restaurant.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{restaurant.name}</h3>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-sm font-medium">{restaurant.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3">{restaurant.cuisine}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{restaurant.deliveryTime}</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-green-600 font-medium">{restaurant.deliveryFee}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-semibold">
            View All Restaurants
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;