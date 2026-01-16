import Hero2shape from '@/assets/img/shapes/hero2-shape.png';
import Shape from '@/assets/img/shapes/staps-shape.png';
import step1 from '@/assets/img/work/staps-1.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Steps = () => {
  return (
    <>
      <div className="stapes sp" id="stapes">
        <Container>
          <Row className="align-items-center">
            <Col lg={5}>
              <div className="headding2">
                <span className="span">Email Deliverability</span>
                <h5 className="text-anime-style-3">Enhance Cold Email And Inbox Delivery</h5>
                <div className="space16"></div>
                <p data-aos="fade-right" data-aos-duration="800">
                  Experience peace of mind with our deliverability-focused product, eeSoftped &
                  fail-safes, real-time notifications, and spam prevention, ensuring your emails
                  consistently land in the right inboxes and sparing you the frustration of spam
                  placement.
                </p>
                <div className="space24"></div>
                <div className="" data-aos="fade-right" data-aos-duration="1000">
                  <Link to="/account" className="theme-btn2">
                    Get Started Now
                  </Link>
                </div>
              </div>
            </Col>
            <Col lg={7}>
              <div className="stapes-images1" data-aos="flip-right" data-aos-duration="900">
                <div className="image1">
                  <img src={step1} alt="" />
                </div>
                <div className="image2">
                  <img src={Hero2shape} alt="" />
                </div>
              </div>
            </Col>
          </Row>
          <div className="space120"></div>
          <Row className="align-items-center">
            <Col lg={7}>
              <div className="stapes-images2">
                <div className="image1" data-aos="flip-left" data-aos-duration="900">
                  <img src={step1} alt="" />
                </div>
                <div className="image2">
                  <img src={Hero2shape} alt="" />
                </div>

                <div className="main-shape">
                  <img src={Shape} alt="" />
                </div>
              </div>
            </Col>
            <Col lg={5}>
              <div className="headding2 pbmit-heading-subheading animation-style2">
                <span className="span">Email Deliverability</span>
                <h5 className="text-anime-style-3">Enhance Cold Email And Inbox Delivery</h5>
                <div className="space16"></div>
                <p data-aos="fade-left" data-aos-duration="800">
                  Experience peace of mind with our deliverability-focused product, eeSoftped &
                  fail-safes, real-time notifications, and spam prevention, ensuring your emails
                  consistently land in the right inboxes and sparing you the frustration of spam
                  placement.
                </p>
                <div className="space24"></div>
                <div className="" data-aos="fade-left" data-aos-duration="1000">
                  <Link to="/account" className="theme-btn2">
                    Get Started Now
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Steps;
