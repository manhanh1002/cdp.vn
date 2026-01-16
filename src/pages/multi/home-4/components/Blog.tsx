import blog1 from '@/assets/img/blog/blog8-img1.png';
import blog2 from '@/assets/img/blog/blog8-img2.png';
import blog3 from '@/assets/img/blog/blog8-img3.png';
import main from '@/assets/img/logo/main-span8.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

type BlogItem = {
  title: string;
  heading: string;
  link: string;
  image: string;
  animationDuration: string;
};

const blogData: BlogItem[] = [
  {
    title: 'Secure password',
    heading: '10 Tips for Creating Strong, Unbreakable Passwords.',
    link: '/blog-details',
    image: blog1,
    animationDuration: '700',
  },
  {
    title: 'data protection',
    heading: 'Protecting Your Data from Breaches: Best Practices.',
    link: '/blog-details',
    image: blog2,
    animationDuration: '900',
  },
  {
    title: 'Cyber threats',
    heading: 'How to Recognize and Avoid  Password Phishing Scams.',
    link: '/blog-details',
    image: blog3,
    animationDuration: '1100',
  },
];

const Blog = () => {
  return (
    <div className="blog8 sp" id="blog">
      <Container>
        <Row>
          <Col lg={6} className="m-auto text-center">
            <div className="heading8">
              <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                <img src={main} alt="Main icon" />
                <span className="text">Our Blog</span>
              </span>
              <h2 className="text-anime-style-3">eSoft Pass Latest News</h2>
            </div>
          </Col>
        </Row>

        <div className="space30" />

        <Row>
          {blogData.map((item, index) => (
            <Col lg={4} md={6} key={index}>
              <div
                className="blog-box"
                data-aos="zoom-in-up"
                data-aos-duration={item.animationDuration}
              >
                <div className="image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="heading">
                  <span className="title">{item.title}</span>
                  <h4>
                    <Link to={item.link}>{item.heading}</Link>
                  </h4>
                  <Link to={item.link} className="learn">
                    Read case study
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
