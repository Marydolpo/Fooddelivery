import React, { useState } from 'react';
import { Clock, Star, Calendar, Filter, ChevronDown } from 'lucide-react';
import { deals } from '../data/mockData';

const Deals = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('discount');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [...new Set(deals.map(deal => deal.category))];

  const filteredAndSortedDeals = deals
    .filter(deal => !selectedCategory || deal.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'discount':
          return parseInt(b.discount) - parseInt(a.discount);
        case 'price':
          return parseInt(a.discountPrice.replace('$', '')) - parseInt(b.discountPrice.replace('$', ''));
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  const isExpiringSoon = (validUntil: string) => {
    const today = new Date();
    const expiryDate = new Date(validUntil);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Amazing Deals & Offers
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Save big on your favorite meals with our exclusive deals and limited-time offers
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-colors duration-200 mb-4"
          >
            <Filter className="w-5 h-5" />
            <span>Filters & Sort</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                >
                  <option value="discount">Highest Discount</option>
                  <option value="price">Lowest Price</option>
                  <option value="rating">Highest Rating</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredAndSortedDeals.length} deal{filteredAndSortedDeals.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Deals Grid */}
        <div className="space-y-8">
          {filteredAndSortedDeals.map((deal, index) => (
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
                  {deal.validUntil && isExpiringSoon(deal.validUntil) && (
                    <div className="absolute top-6 right-6">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full font-semibold text-sm animate-pulse">
                        Expires Soon!
                      </span>
                    </div>
                  )}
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

                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl font-bold text-orange-500">{deal.discountPrice}</span>
                    <span className="text-lg text-gray-500 line-through">{deal.originalPrice}</span>
                  </div>
                </div>

                {deal.restaurant && (
                  <div className="mb-4">
                    <p className="text-gray-600">
                      <span className="font-medium">Available at:</span> {deal.restaurant}
                    </p>
                  </div>
                )}

                {deal.validUntil && (
                  <div className="flex items-center text-gray-600 mb-6">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">
                      Valid until {new Date(deal.validUntil).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                )}

                <button className="bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-semibold text-lg shadow-lg hover:shadow-xl">
                  Claim Deal
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Don't Miss Out on These Amazing Deals!
          </h3>
          <p className="text-lg mb-6 opacity-90">
            New deals are added regularly. Sign up for notifications to never miss a great offer.
          </p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-semibold">
            Get Deal Alerts
          </button>
        </div>
      </div>
    </div>
  );
};

export default Deals;