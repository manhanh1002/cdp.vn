import bgShape from '@/assets/img/bg/hero8-bg-shape.png';
import Hero8 from '@/assets/img/hero/hero8-main-image.png';
import main from '@/assets/img/logo/main-span8.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Hero = () => {
  return (
    <>
      <div className="hero-area8">
        <Container>
          <Row className="align-items-center">
            <Col lg={5}>
              <div className="main-heading">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={main} alt="" /> Top Choice For 5,800+ Websites Worldwide
                </span>
                <h1 className="text-anime-style-3">Password Manager Trusted By Millions</h1>
                <div className="space16"></div>
                <p data-aos="fade-left" data-aos-duration="800">
                  Protect more than your passwords with intuitive credential management for your
                  whole organization. Set, forget, and trust eSoft to secure your people data
                  against breaches.
                </p>
                <div className="space30" />
                <div className="buttons" data-aos="fade-left" data-aos-duration="900">
                  <Link to="#" className="theme-btn11">
                    Manage Your Password
                  </Link>
                  <Link to="#" className="theme-btn12">
                    Try For free
                  </Link>
                </div>
              </div>
            </Col>

            <Col lg={7}>
              <div className="main-images">
                <div className="image2" data-aos="zoom-out" data-aos-duration="800">
                  <img src={Hero8} alt="" />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="image1">
          <img src={bgShape} alt="" />
        </div>
      </div>
    </>
  );
};

export default Hero;
