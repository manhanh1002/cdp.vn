import BasicLayout from '@/components/layout/BasicLayout';
import Footer from '@/components/layout/Footer';
import React from 'react';
import Apps from './components/Apps';
import Blog from './components/Blog';
import Choose from './components/Choose';
import CTA from './components/CTA';
import Hero from './components/Hero';
import Innovation from './components/Innovation';
import Navbar from './components/Navbar';
import Steps from './components/Steps';
import Testimonial from './components/Testimonial';
import Work from './components/Work';

const index = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Choose />
        <Innovation />
        <Work />
        <Steps />
        <Apps />
        <Testimonial />
        <Blog />
        <CTA />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';
