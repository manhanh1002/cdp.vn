import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import About3 from '../about/components/About3';
import Innovation from '../about/components/Innovation';
import Feature from './components/Feature';
import Hero from './components/Hero';
import Stiky from './components/Stiky';
import Work from './components/Work';

const index = () => {
  return (
    <>
      <MainLayout>
        <div className="unic-body">
          <Hero />
          <Stiky />
          <Work />
          <Innovation />
          <Feature />
          <About3 />
        </div>
      </MainLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';
