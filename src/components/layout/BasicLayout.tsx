import { ChildrenType } from '@/types/component-props';
import Aos from 'aos';
import React, { Suspense, useEffect } from 'react';
import Loader from '../Loader';

const BasicLayout = ({ children }: ChildrenType) => {
  useEffect(() => {
    Aos.init();
  }, []);

  return (
    <>
      <Suspense fallback={<Loader />}>{children}</Suspense>
    </>
  );
};

export default BasicLayout;
