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
import { Link } from 'gatsby';
import React, { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { FaAngleDown, FaArrowRight } from 'react-icons/fa6';


const sections = [
  { id: 'post', label: 'Giải Pháp' },
  { id: 'work', label: 'Hành Trình KH' },
  { id: 'service', label: 'Tính Năng' },
  { id: 'industry', label: 'Ứng dụng' },
  { id: 'system', label: 'Lộ trình' },
  { id: 'tes', label: 'Khách Hàng' },
  { id: 'contact', label: 'Liên Hệ' },
];

const NavMenu = () => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      let newActiveId = '';

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            newActiveId = section.id;
            break;
          }
        }
      }
      setActiveId(newActiveId);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <ul id="list-example">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <Link
              className={`list-group-item list-group-item-action ${activeId === id ? 'active' : ''}`}
              to={`#${id}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default NavMenu;
