import React from 'react';
import Autofill from './components/Autofill';
import Blog from './components/Blog';
import Company from './components/Company';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Pricing from './components/Pricing';
import Secure from './components/Secure';
import Testimonial from './components/Testimonial';
import Work from './components/Work';
import BasicLayout from '@/components/layout/BasicLayout';

const home4 = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Work />
        <Secure />
        <Company />
        <Autofill />
        <Testimonial />
        <Pricing />
        <Blog />
        <CTA />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default home4;

export { Head } from '@/components/PageMeta';
