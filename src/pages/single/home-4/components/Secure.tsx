import bgShape from '@/assets/img/bg/apps8-bg-shape.png';
import mainImg from '@/assets/img/logo/main-span8.png';
import apps from '@/assets/img/others/apps8.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Secure = () => {
  return (
    <>
      <div className="apps8" id="apps">
        <Container>
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="images-all">
                <div className="image1">
                  <img src={bgShape} alt="" />
                </div>
                <div className="image2">
                  <img src={apps} alt="" />
                </div>
              </div>
            </Col>
            <Col lg={4}>
              <div className="heading8">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={mainImg} alt="" />
                  <span className="text">Secure Apps</span>
                </span>
                <h2 className="text-anime-style-3">Secure, Store, and Access with Ease</h2>
                <div className="space16"></div>
                <p data-aos="fade-left" data-aos-duration="700">
                  Managing your passwords shouldn't be a hassle. Our password manager simplifies
                  your online experience by securely storing an autofilling your passwords, so you
                  never have to remember or reset them again. With advance encryption intuitive
                  desig digital life.
                </p>
                <div className="space30" />
                <div className="" data-aos="fade-left" data-aos-duration="900">
                  <Link to="#" className="theme-btn11">
                    try for free Now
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

export default Secure;
