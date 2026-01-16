import shape from '@/assets/img/bg/apps8-bg-shape.png';
import main from '@/assets/img/logo/main-span8.png';
import company from '@/assets/img/others/compani8-img.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Company = () => {
  return (
    <>
      <div className="compani8 sp">
        <Container>
          <Row className="align-items-center">
            <Col lg={4}>
              <div className="heading8">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={main} alt="" />{' '}
                  <span className="text">eSoft- Password Management Companies</span>
                </span>
                <h2 className="text-anime-style-3">Ultimate Of Security for Your Digital Life</h2>
                <div className="space16"></div>
                <p data-aos="fade-right" data-aos-duration="900">
                  Don’t leave your online security to chance. Our state-of-the-art password manager
                  offers unparalleled protection for your digital life, ensuring that your passwords
                  are have always safe and easily accessible. With features designed for both
                  simplicity and security, can effortlessly manage.
                </p>
                <div className="space30" />
                <div className="" data-aos="fade-right" data-aos-duration="1100">
                  <Link to="#" className="theme-btn11">
                    try for free now
                  </Link>
                </div>
              </div>
            </Col>
            <Col lg={8}>
              <div className="images-all">
                <div className="image1">
                  <img src={shape} alt="" />
                </div>
                <div className="image2">
                  <img src={company} alt="" />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Company;
