import BasicLayout from '@/components/layout/BasicLayout';
import { Head as BaseHead } from '@/components/PageMeta';
import React from 'react';
import { FaXmark } from 'react-icons/fa6';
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

const index = () => {
  return (
    <>
      <BasicLayout>
        <div className="body">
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
        </div>
        <div id="cdp-form-modal" className="cdp-modal">
          <a href="#" className="cdp-modal-close" aria-label="Close">
            <FaXmark />
          </a>
          <iframe
            className="cdp-modal-iframe"
            src="https://crm.smax.ai/forms/wtl/d2904292aec4d55a18de5c5b6f75ca08"
            frameBorder="0"
            sandbox="allow-top-navigation allow-forms allow-scripts allow-same-origin allow-popups"
            allowFullScreen
          ></iframe>
        </div>
      </BasicLayout>
    </>
  );
};

export default index;

export const Head = () => {
  return (
    <>
      <BaseHead />
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-2F3475PKS2"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2F3475PKS2');
          `,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.smAsyncInit = function () {
                SM.init({
                    page_pid: 'ctm6969f7e5201d11639818ddde',
                    trigger_id: '696a0222de67b4f660cb50d7',
                    chat_type: 'PLUGIN',
                    env: 'prod'
                })
            }
          `,
        }}
      />
      <script async defer src="https://chatbox.smax.ai/sdk.min.js"></script>
      
    </>
  );
};
