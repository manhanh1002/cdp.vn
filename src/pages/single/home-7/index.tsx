import BasicLayout from '@/components/layout/BasicLayout';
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

const index = () => {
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

export default index;

export { Head } from '@/components/PageMeta';
