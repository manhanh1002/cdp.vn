import Hero7main from '@/assets/img/hero/hero7-main-img.png';
import mainSpan from '@/assets/img/icons/main-span6.png';
import MainShape from '@/assets/img/shapes/hero7-main-shape.png';
import HeroShape1 from '@/assets/img/shapes/hero7-shape1.png';
import HeroShape2 from '@/assets/img/shapes/hero7-shape2.png';
import HeroShape3 from '@/assets/img/shapes/hero7-shape3.png';
import HeroShape4 from '@/assets/img/shapes/hero7-shape4.png';
import GlightBox from '@/components/GlightBox';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const Hero = () => {
  return (
    <div className="hero-area7">
      <Container>
        <Row className="align-items-center">
          <Col lg={5}>
            <div className="main-heading">
              <span className="span" data-aos="fade-left" data-aos-duration="800">
                <img src={mainSpan} alt="" /> Top Choice For 5,800+ Websites Worldwide
              </span>
              <h1 className="text-anime-style-3">Our Advanced POS Software Solutions</h1>
              <div className="space16"></div>
              <p data-aos="fade-left" data-aos-duration="1000">
                Our state-of-the-art POS software is designed to best a streamline your business
                operations, enhance customer.
              </p>
              <div className="space30" />
              <div className="buttons" data-aos="fade-left" data-aos-duration="1100">
                <Link to="account" className="theme-btn10">
                  Get Started Now{' '}
                  <span className="arrow">
                    <FaArrowRight />
                  </span>
                </Link>
                <div className="video-action-btn1 popup-youtube">
                  <div className="">
                    <GlightBox>
                      <a
                        id="play-video"
                        className="glightbox video-play-button play-btn glightbox-video"
                        href="https://www.youtube.com/watch?v=UZIPdsQARXU"
                      >
                        <span></span>
                      </a>
                    </GlightBox>
                  </div>
                  <div className="video-btn-pera">
                    <p>Play Video</p>
                  </div>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={7}>
            <div className="images-all">
              <div className="image1">
                <img src={MainShape} alt="" />
              </div>
              <div className="image2">
                <img src={Hero7main} alt="" />
              </div>
              <div className="shape1 shape-animaiton3">
                <img src={HeroShape1} alt="" />
              </div>
              <div className="shape2 animate1">
                <img src={HeroShape2} alt="" />
              </div>
              <div className="shape3 animate3 shape-animaiton2">
                <img src={HeroShape3} alt="" />
              </div>
              <div className="shape4 shape-animaiton2">
                <img src={HeroShape4} alt="" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero;
