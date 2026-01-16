import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import Innovation from '../about/components/Innovation';
import Blog from './components/Blog';
import Blog2 from './components/Blog2';
import Hero from './components/Hero';

const index = () => {
  return (
    <>
      <MainLayout>
        <Hero />
        <Blog />
        <Innovation />
        <Blog2 />
      </MainLayout>
    </>
  );
};

export default index;

export { Head } from '@/components/PageMeta';