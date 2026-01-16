import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import Contact from './components/Contact';

const page = () => {
  return (
    <>
      <MainLayout>
        <Contact />
      </MainLayout>
    </>
  );
};

export default page;

export { Head } from '@/components/PageMeta';
