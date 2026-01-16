import BasicLayout from '@/components/layout/BasicLayout';
import Footer from '@/components/layout/Footer';
import React from 'react';
import Benefit from './components/Benefit';
import Counter from './components/Counter';
import CTA from './components/CTA';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Process from './components/Process';
import Solution from './components/Solution';
import Testimonial from './components/Testimonial';
import Work from './components/Work';

const index = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Work />
        <Counter />
        <Process />
        <Benefit />
        <Solution />
        <Testimonial />
        <CTA />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';
