import React from 'react';
import Hero from '../components/Hero';
import FoodCategories from '../components/FoodCategories';
import HowItWorks from '../components/HowItWorks';
import PopularItems from '../components/PopularItems';
import FeaturedRestaurants from '../components/FeaturedRestaurants';
import SearchByFood from '../components/SearchByFood';
import AppPromotion from '../components/AppPromotion';
import BestDeals from '../components/BestDeals';
import CallToAction from '../components/CallToAction';

const Home = () => {
  return (
    <div>
      <Hero />
      <FoodCategories />
      <HowItWorks />
      <PopularItems />
      <FeaturedRestaurants />
      <SearchByFood />
      <AppPromotion />
      <BestDeals />
      <CallToAction />
    </div>
  );
};

export default Home;