import BasicLayout from '@/components/layout/BasicLayout';
import React from 'react';
import Blog from './components/Blog';
import Brands from './components/Brands';
import CTA from './components/CTA';
import CTA2 from './components/CTA2';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Pricing from './components/Pricing';
import Services from './components/Services';
import Stiky from './components/Stiky';
import Testimonial from './components/Testimonial';

const home8 = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Services />
        <Stiky />
        <Pricing />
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

export default home8;

export { Head } from '@/components/PageMeta';
