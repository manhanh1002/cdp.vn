import cta from '@/assets/img/bg/cta3-bg.png';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const CTA = () => {
  return (
    <>
      <div
        className="cta3"
        style={{
          backgroundImage: `url(${cta})`,
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={7}>
              <div className="headding3">
                <h2 data-aos="fade-left" data-aos-duration="900">
                  Get started with eSoft today
                </h2>
                <div className="space16"></div>
                <p data-aos="fade-left" data-aos-duration="1100">
                  Get 7 days of full access to all toolkits. Cancel anytime
                </p>
              </div>
            </Col>
            <Col lg={5}>
              <div className="cta3-subscribe" data-aos="fade-right" data-aos-duration="1100">
                <div className="input">
                  <input type="email" placeholder="Enter your email" />
                </div>
                <div className="button">
                  <button className="immiPressBtn">
                    <span>Start your free trail</span>{' '}
                    <span className="arrow">
                      <FaArrowRight />
                    </span>{' '}
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default CTA;
