import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import Download from './components/Download';
import Hero from './components/Hero';

const index = () => {
  return (
    <>
      <MainLayout>
        <Hero />
        <Download />
      </MainLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';
