import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import Details from './components/Details';
import Hero from './components/Hero';
import More from './components/More';

const index = () => {
  return (
    <>
      <MainLayout>
        <Hero />
        <Details />
        <More />
      </MainLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';
