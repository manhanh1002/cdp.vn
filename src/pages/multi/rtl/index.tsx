import BasicLayout from '@/components/layout/BasicLayout';
import Footer from '@/components/layout/Footer';
import React from 'react';
import Benefit from './components/Benefit';
import Counter from './components/Counter';
import CTA from './components/CTA';
import Hero from './components/Hero';
import Process from './components/Process';
import Header from './components/Header';
import Solution from './components/Solution';
import Testimonial from './components/Testimonial';
import Work from './components/Work';

const rtl = () => {
  return (
    <>
      <BasicLayout>
        <Header />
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

export default rtl;

export { Head } from '@/components/PageMeta';
