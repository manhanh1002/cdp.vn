import CTA from '@/components/CTA';
import BasicLayout from '@/components/layout/BasicLayout';
import React from 'react';
import Brands from './components/Brands';
import Counter from './components/Counter';
import Editing from './components/Editing';
import Faq from './components/Faq';
import Feature from './components/Feature';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';

const home1 = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Counter />
        <Editing />
        <Feature />
        <Brands />
        <Faq />
        <CTA />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default home1;

export { Head } from '@/components/PageMeta';
