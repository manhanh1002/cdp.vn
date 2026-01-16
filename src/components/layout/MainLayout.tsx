import { ChildrenType } from '@/types/component-props';
import Aos from 'aos';
import React, { Suspense, useEffect } from 'react';
import CTA from '../CTA';
import Loader from '../Loader';
import Footer from './Footer';
import Navbar from './Topbar';

const MainLayout = ({ children }: ChildrenType) => {
  useEffect(() => {
    Aos.init();
  }, []);

  useEffect(() => {
      document.body.classList.add('body2', 'body');
      return () => {
        document.body.classList.remove('body2', 'body');
      };
    }, []);
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Navbar />
        {children}
        <CTA />
        <Footer />
      </Suspense>
    </>
  );
};

export default MainLayout;
