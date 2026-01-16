import header3 from '@/assets/img/bg/header3-bg.png';
import header3Img from '@/assets/img/hero/header3-main-img.png';
import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const Hero = () => {
  useEffect(() => {
    document.body.classList.add('body3');
    return () => {
      document.body.classList.remove('body3');
    };
  }, []);

  return (
    <>
      <div className="hero-area3" style={{ backgroundImage: `url(${header3})` }}>
        <Container>
          <div className="hero4-mid-area">
            <Row>
              <Col lg={6} className="m-auto text-center">
                <div className="main-headding">
                  <h1>Elevate Your Rankings with eSoft The Ultimate Best SEO Solution</h1>
                  <p>
                    eSoft combines cutting-edge technology with user-friendly features, an making it
                    the perfect companion for businesses & individuals looking.
                  </p>

                  <form action="#">
                    <input type="email" placeholder="Enter Your Website Url" />
                    <div className="action-btn">
                      <button className="immiPressBtn">
                        <span>Book a Consultation</span>{' '}
                        <span className="arrow">
                          <FaArrowRight />
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </Col>
            </Row>

            <div className="main-img">
              <img src={header3Img} alt="" />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Hero;
