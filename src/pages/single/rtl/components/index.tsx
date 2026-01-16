import Footer from '@/component/layout/Footer';
import Counter from '@/component/multi/home-3/component/Counter';
import Benefit from '@/component/multi/home-5/component/Benefit';
import CTA from '@/component/multi/home-5/component/CTA';
import Process from '@/component/multi/home-5/component/Process';
import Solution from '@/component/multi/home-5/component/Solution';
import Work from '@/component/multi/home-5/component/Work';
import Hero from '@/component/multi/rtl/component/Hero';
import Testimonial from '@/component/multi/rtl/component/Testimonial';
import React from 'react';
import Navbar from '../home-5/components/Navbar';

const index = () => {
  return (
    <>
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
    </>
  );
};

export default index;
