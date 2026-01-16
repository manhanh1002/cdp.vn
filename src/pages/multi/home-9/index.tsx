import BasicLayout from '@/components/layout/BasicLayout';
import React from 'react';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Integration from './components/Integration';
import Media from './components/Media';
import Navbar from './components/Navbar';
import Post from './components/Post';
import Services from './components/Services';
import Testimonial from './components/Testimonial';
import Work from './components/Work';

const home9 = () => {
  return (
    <>
      <BasicLayout>
        <Navbar />
        <Hero />
        <Post />
        <Work />
        <Services />
        <Media />
        <Integration />
        <Testimonial />
        <CTA />
        <Footer />
      </BasicLayout>
    </>
  );
};

export default home9;

export { Head } from '@/components/PageMeta';
