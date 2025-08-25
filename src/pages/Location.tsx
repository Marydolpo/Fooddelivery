import React, { useState } from 'react';
import { MapPin, Search, Navigation, Clock, Star } from 'lucide-react';

const Location = () => {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const popularLocations = [
    {
      id: '1',
      name: 'Fired & iced',
      area: 'Lekki, ',
      restaurants: 245,
      avgDeliveryTime: '25 min',
      image: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      name: 'NOK by Alara',
      area: 'Victoria Island, ',
      restaurants: 189,
      avgDeliveryTime: '30 min',
      image: 'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      name: 'Ìtàn Test Kitchen',
      area: 'Ikoy, ',
      restaurants: 156,
      avgDeliveryTime: '35 min',
      image: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '4',
      name: 'University of Suya',
      area: 'Ikeja, ',
      restaurants: 98,
      avgDeliveryTime: '40 min',
      image: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '5',
      name: 'Yellow Chilli',
      area: 'Victoria Island, ',
      restaurants: 67,
      avgDeliveryTime: '45 min',
      image: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '6',
      name: 'Tastee Fried Chicken',
      area: 'Lagos',
      restaurants: 134,
      avgDeliveryTime: '32 min',
      image: 'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const nearbyRestaurants = [
    {
      id: '1',
      name: 'Pizza ',
      cuisine: 'Desserts',
      distance: '0.3 miles',
      rating: 4.8,
      deliveryTime: '20-30 min',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: '2',
      name: 'Burger House',
      cuisine: 'Desserts',
      distance: '0.5 miles',
      rating: 4.6,
      deliveryTime: '25-35 min',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: '3',
      name: 'Sushi Express',
      cuisine: 'Sashimi',
      distance: '0.7 miles',
      rating: 4.9,
      deliveryTime: '30-40 min',
      image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=200'
    }
  ];

  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would use these coordinates to get the address
          setSelectedLocation('Current Location (GPS)');
        },
        (error) => {
          alert('Unable to get your location. Please enter your address manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Choose Your Location
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select your delivery location to see restaurants and deals available in your area
          </p>
        </div>

        {/* Location Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="relative mb-4">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Enter your delivery address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleCurrentLocation}
                className="flex items-center justify-center space-x-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-semibold"
              >
                <Navigation className="w-5 h-5" />
                <span>Use Current Location</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-semibold">
                <Search className="w-5 h-5" />
                <span>Search Address</span>
              </button>
            </div>

            {selectedLocation && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">
                  Selected Location: {selectedLocation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Popular Locations */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
            Popular Delivery Areas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularLocations.map((location) => (
              <div
                key={location.id}
                onClick={() => handleLocationSelect(`${location.name}, ${location.area}`)}
                className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-48">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{location.name}</h3>
                    <p className="text-sm opacity-90">{location.area}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>{location.restaurants} restaurants</span>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{location.avgDeliveryTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Restaurants Preview */}
        {selectedLocation && (
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              Restaurants Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyRestaurants.map((restaurant) => (
                <div key={restaurant.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-48">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                      <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                      <span className="text-xs font-medium">{restaurant.rating}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-1">{restaurant.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{restaurant.distance}</span>
                      <span>{restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-semibold">
                View All Restaurants
              </button>
            </div>
          </div>
        )}

        {/* Delivery Information */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Delivery Information
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-sm">
                Average delivery time of 30 minutes or less to most locations
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Wide Coverage</h3>
              <p className="text-gray-600 text-sm">
                We deliver to all major areas in Nigeria and surrounding regions
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Navigation className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Real-time Tracking</h3>
              <p className="text-gray-600 text-sm">
                Track your order in real-time from restaurant to your doorstep
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;