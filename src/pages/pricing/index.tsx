import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import Hero from './components/Hero';
import Pricing from './components/Pricing';

const index = () => {
  return (
    <>
      <MainLayout>
        <Hero />
        <Pricing />
      </MainLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';