import Img1 from '@/assets/img/hero/hero2-image1.png';
import Img2 from '@/assets/img/hero/hero2-image2.png';
import Img3 from '@/assets/img/hero/hero2-image3.png';
import { Link } from 'gatsby';
import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Hero = () => {
  useEffect(() => {
    document.body.classList.add('body2', 'body');
    return () => {
      document.body.classList.remove('body2', 'body');
    };
  }, []);

  return (
    <>
      <div className="hero-area2">
        <Container>
          <Row className="align-items-center hero2-content">
            <Col lg={6}>
              <div className="main-headding">
                <span className="span">The Ultimate Of eSoft Email Marketing</span>
                <h1 className="text-anime-style-3">
                  Ai Powered Email Deliverability & Reputation Tool
                </h1>
                <p data-aos="fade-right" data-aos-duration="800">
                  Revolutionize your email marketing strategy with cutting-edge <br /> and software
                  designed to elevate your campaigns. Our intuitive platform is offers a seamless
                  interface, empowering software.
                </p>

                <div className="space30" />
                <div className="hero-btns" data-aos="fade-right" data-aos-duration="1100">
                  <Link to="/login" className="theme-btn2">
                    Send Smarter Emails
                  </Link>
                  <Link to="/features" className="theme-btn3">
                    Explore Features
                  </Link>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="hero2-image">
                <div className="image1 animate1">
                  <img src={Img1} alt="" />
                </div>
                <div className="image2">
                  <img src={Img2} alt="" />
                </div>
                <div className="image3">
                  <img src={Img3} alt="" />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Hero;
