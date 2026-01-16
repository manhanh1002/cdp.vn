import React from 'react';
import Blog from './components/Blog';
import Brands from './components/Brands';
import CTA from './components/CTA';
import CTA2 from './components/CTA2';
import Feature from './components/Feature';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Team from './components/Team';
import Testimonial from './components/Testimonial';
import Work from './components/Work';
import BasicLayout from '@/components/layout/BasicLayout';

const home7 = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Feature />
        <Work />
        <Team />
        <CTA />
        <Brands />
        <Testimonial />
        <Blog />
        <CTA2 />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default home7;

export { Head } from '@/components/PageMeta';
