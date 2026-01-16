import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

import Blog2Img1 from '@/assets/img/blog/blog2-img1.png';
import Blog2Img2 from '@/assets/img/blog/blog2-img2.png';
import BlogIcon1 from '@/assets/img/icons/blog2-icon1.png';
import BlogIcon2 from '@/assets/img/icons/blog2-icon2.png';

export type BlogItem = {
  id: number;
  image: string;
  dateIcon: string;
  authorIcon: string;
  date: string;
  author: string;
  title: string;
  description: string;
  link: string;
  animationDelay: number;
};

export const blogData: BlogItem[] = [
  {
    id: 1,
    image: Blog2Img1,
    dateIcon: BlogIcon1,
    authorIcon: BlogIcon2,
    date: '10 October 2023',
    author: 'Rabby Mahmud',
    title: 'The Ultimate Email Campaign Playbook',
    description:
      'Effortlessly design stunning emails, automate your market workflow, & precisely target your audience for maximum.',
    link: '/blog-details',
    animationDelay: 800,
  },
  {
    id: 2,
    image: Blog2Img2,
    dateIcon: BlogIcon1,
    authorIcon: BlogIcon2,
    date: '10 October 2023',
    author: 'Rabby Mahmud',
    title: 'Email Design: A Deep Dive in Visual Impact',
    description:
      'Effortlessly design stunning emails, automate your market workflow, & precisely target your audience for maximum.',
    link: '/blog-details',
    animationDelay: 1000,
  },
];

const Blog = () => {
  return (
    <>
      <div className="blog2 sp">
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="headding2">
                <span className="span">Our Blog</span>
                <h2 className="text-anime-style-3">Our Latest Blog & News</h2>
              </div>
            </Col>
          </Row>

          <div className="space30" />

          <Row>
            {blogData.map(item => (
              <Col lg={6} key={item.id}>
                <div
                  className="blog-box"
                  data-aos="zoom-in-up"
                  data-aos-duration={item.animationDelay}
                >
                  <div className="image">
                    <img src={item.image} alt="" />
                  </div>
                  <div className="headding">
                    <div className="tags">
                      <Link to="#">
                        <img src={item.dateIcon} alt="" /> {item.date}
                      </Link>
                      <Link to="#">
                        <img src={item.authorIcon} alt="" /> {item.author}
                      </Link>
                    </div>
                    <h4>
                      <Link to={item.link}>{item.title}</Link>
                    </h4>
                    <p>{item.description}</p>
                    <Link to={item.link} className="learn">
                      Read more{' '}
                      <span>
                        <FaArrowRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Blog;
