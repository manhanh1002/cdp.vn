import demo1 from '@/assets/img/demo/demo1.jpg';
import demo2 from '@/assets/img/demo/demo2.jpg';
import demo3 from '@/assets/img/demo/demo3.jpg';
import demo4 from '@/assets/img/demo/demo4.jpg';
import demo5 from '@/assets/img/demo/demo5.jpg';
import demo6 from '@/assets/img/demo/demo6.jpg';
import demo7 from '@/assets/img/demo/demo7.jpg';
import demo8 from '@/assets/img/demo/demo8.jpg';
import demo9 from '@/assets/img/demo/demo9.jpg';
import rtl from '@/assets/img/demo/rtl.png';

const menu = [
  {
    title: 'Home',
    icon: 'FaAngleDown',
    demos: [
      {
        image: demo1,
        multiPage: '/multi/home-1',
        onePage: '/single/home-1',
        title: '01. Time Tracker',
      },
      {
        image: demo2,
        multiPage: '/multi/home-2',
        onePage: '/single/home-2',
        title: '02. Web Page Builder',
      },
      {
        image: demo3,
        multiPage: '/multi/home-3',
        onePage: '/single/home-3',
        title: '03. POS Software',
      },
      {
        image: demo4,
        multiPage: '/multi/home-4',
        onePage: '/single/home-4',
        title: '04. Password Manager',
      },
      {
        image: demo5,
        multiPage: '/multi/home-5',
        onePage: '/single/home-5',
        title: '05. HR Software',
      },
      {
        image: demo6,
        multiPage: '/multi/home-6',
        onePage: '/single/home-6',
        title: '06. Email Marketing',
      },
      {
        image: demo7,
        multiPage: '/multi/home-7',
        onePage: '/single/home-7',
        title: '07. Project Management',
      },
      {
        image: demo8,
        multiPage: '/multi/home-8',
        onePage: '/single/home-8',
        title: '08. SEO Software',
      },
      {
        image: demo9,
        multiPage: '/multi/home-9',
        onePage: '/single/home-9',
        title: '09. Social Media',
      },
      { image: rtl, multiPage: '/multi/rtl', onePage: '/single/rtl', title: '10. RTL Version' },
    ],
  },
  {
    title: 'About Us',
    link: '/about',
  },
  {
    title: 'Pages',
    subMenu: [
      { title: 'Contact Us', link: '/contact' },
      { title: 'Features', link: '/features' },
      { title: 'Testimonial', link: '/testimonial' },
      { title: 'Pricing', link: '/pricing' },
      { title: 'Download', link: '/download' },
      { title: '404', link: '/error' },
    ],
  },
  {
    title: 'Blog',
    subMenu: [
      { title: 'Blog', link: '/blog' },
      { title: 'Details Left', link: '/blog-details-sidebar-left' },
      { title: 'Details Right', link: '/blog-details-sidebar-right' },
      { title: 'Blog Details', link: '/blog-details' },
    ],
  },
  {
    title: 'Account',
    subMenu: [
      { title: 'Create Account', link: '/account' },
      { title: 'Login', link: '/login' },
      { title: 'Forgot', link: '/forgot' },
      { title: 'Reset', link: '/reset' },
      { title: 'Verify Email', link: '/verify' },
      { title: 'Success', link: '/form-success' },
    ],
  },
];

export default menu;
