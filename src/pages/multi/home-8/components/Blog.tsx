import blogImg1 from '@/assets/img/blog/blog3-img1.png';
import blogImg2 from '@/assets/img/blog/blog3-img2.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

export type BlogPost = {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
};

export const blogData: BlogPost[] = [
  {
    id: 1,
    title: 'Digital Domination: SEO Strategies That Work',
    description: 'SEO tasks are streamlined, allowing you to focus on strategic initiatives while.',
    image: blogImg1,
    link: '/blog-details',
  },
  {
    id: 2,
    title: 'Optimising Success: The Best SEO Playbook',
    description: 'SEO tasks are streamlined, allowing you to focus on strategic initiatives while.',
    image: blogImg2,
    link: '/blog-details',
  },
];

const Blog = () => {
  return (
    <>
      <div className="blog3 sp" id="blog">
        <Container>
          <Row className="align-items-center">
            <Col lg={5}>
              <div className="headding3">
                <h2 data-aos="fade-right" data-aos-duration="900">
                  SEO Insights For 202X: Staying Ahead Of eSoft
                </h2>
                <div className="space16"></div>
                <p data-aos="fade-right" data-aos-duration="1100">
                  Stay ahead of the game by gaining insights into your competitors' strategies. Our
                  competitor analysis tools unveil their strengths and weaknesses, enabling you to
                  refine your approach and outpace.
                </p>
                <div className="space30" />
                <div data-aos="fade-right" data-aos-duration="1000">
                  <Link to="/blog" className="immiPressBtn">
                    <span>Read more blog</span>{' '}
                    <span className="arrow">
                      <FaArrowRight />
                    </span>
                  </Link>
                </div>
              </div>
            </Col>

            <Col lg={7}>
              <div className="blog-boxs">
                {blogData.map((post, index) => (
                  <div
                    key={post.id}
                    className="blog-single-box"
                    data-aos="fade-up"
                    data-aos-duration={1000 + index * 100}
                  >
                    <div className="image">
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="headding">
                      <h4>
                        <Link to={post.link}>{post.title}</Link>
                      </h4>
                      <p>{post.description}</p>
                      <Link to={post.link} className="learn">
                        Read more{' '}
                        <span>
                          <FaArrowRight />
                        </span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Blog;
