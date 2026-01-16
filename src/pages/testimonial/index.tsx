import MainLayout from '@/components/layout/MainLayout';
import React from 'react';
import Testimonial from './components/Testimonial';

const page = () => {
  return (
    <>
      <MainLayout>
        <Testimonial />
      </MainLayout>
    </>
  );
};

export default page;

export { Head } from '@/components/PageMeta';