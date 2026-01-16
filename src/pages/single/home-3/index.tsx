import BasicLayout from '@/components/layout/BasicLayout';
import React from 'react';
import About from './components/About';
import Counter from './components/Counter';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Process from './components/Process';
import System from './components/System';
import Testimonial from './components/Testimonial';
import Work from './components/Work';

const home3 = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <About />
        <Counter />
        <Work />
        <Process />
        <System />
        <Testimonial />
        <CTA />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default home3;

export { Head } from '@/components/PageMeta';
