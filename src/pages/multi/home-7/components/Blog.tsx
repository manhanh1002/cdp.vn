import blogImg1 from '@/assets/img/blog/blog-img1.png';
import blogImg2 from '@/assets/img/blog/blog-img2.png';
import blogImg3 from '@/assets/img/blog/blog-img3.png';
import dateIcon from '@/assets/img/icons/date-icon.png';
import heading from '@/assets/img/shapes/headding1-span.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

type BlogType = {
  id: number;
  image: string;
  date: string;
  title: string;
  description: string;
  link: string;
};

const blogData: BlogType[] = [
  {
    id: 1,
    image: blogImg1,
    date: 'Mon Nov 01 2023',
    title: 'From Vision to Reality: Our Proven Project Management Approach',
    description: 'We begin by comprehensively understand your best project goals and requirements.',
    link: '/blog-details',
  },
  {
    id: 2,
    image: blogImg2,
    date: 'Mon Nov 01 2023',
    title: 'Strategic Execution: How We Turn Concepts into Success Stories',
    description: 'We begin by comprehensively understand your best project goals and requirements.',
    link: '/blog-details',
  },
  {
    id: 3,
    image: blogImg3,
    date: 'Thu Dec 02 2023',
    title: 'Navigate Success: Empowering Projects Expert Management',
    description: 'We begin by comprehensively understand your best project goals and requirements.',
    link: '/blog-details',
  },
];

const Blog = () => {
  return (
    <div className="blog1 pb120" id="blog">
      <Container>
        <Row>
          <Col lg={6} className="m-auto text-center">
            <div className="headding1">
              <span className="span" data-aos="fade-up" data-aos-duration="800">
                <img src={heading} alt="" />
                &nbsp;Our Blogs
              </span>
              <h2 data-aos="fade-up" data-aos-duration="1000">
                Our latest blog & <span className="after">news</span>
              </h2>
            </div>
          </Col>
        </Row>

        <div className="space30" />

        <Row>
          {blogData.map((blog, index) => (
            <Col lg={4} md={6} key={blog.id}>
              <div
                className={`blog-box ${index === 1 ? 'active' : ''}`}
                data-aos="zoom-in-up"
                data-aos-duration={`${800 + index * 100}`}
              >
                <div className="blog-image">
                  <img src={blog.image} alt={blog.title} />
                </div>
                <div className="headding1">
                  <Link to="" className="date">
                    <img src={dateIcon} alt="Date Icon" />
                    &nbsp;{blog.date}
                  </Link>
                  <h4>
                    <Link to={blog.link}>{blog.title}</Link>
                  </h4>
                  <div className="space16" />
                  <p>{blog.description}</p>
                  <div className="space16" />
                  <Link to={blog.link} className="learn">
                    Learn more{' '}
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
  );
};

export default Blog;
