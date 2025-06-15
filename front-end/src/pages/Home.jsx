import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import NowShowing from '../components/NowShowing';
import Upcoming from '../components/Upcoming';
import Footer from '../components/Footer';
import Gallery from '../components/Gallery';
import WhyChooseUs from '../components/WhyChooseUs';
import UserReviews from '../components/UserReviews';

const Home = () => {
  return (
    <>
      
      <Hero />
      <NowShowing />
      <Upcoming />
      <Gallery/>
      <WhyChooseUs/>
      <UserReviews/>
      <Footer />
      
    </>
  );
};

export default Home;
