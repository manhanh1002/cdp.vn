import shape from '@/assets/img/bg/apps8-bg-shape.png';
import main from '@/assets/img/logo/main-span8.png';
import autofill from '@/assets/img/others/autofill-img.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Autofill = () => {
  return (
    <>
      <div className="autofill" id="autofill">
        <Container>
          <Row className="align-items-center">
            <Col lg={7}>
              <div className="images-all">
                <div className="image1">
                  <img src={shape} alt="" />
                </div>
                <div className="image2">
                  <img src={autofill} alt="" />
                </div>
              </div>
            </Col>
            <Col lg={5}>
              <div className="heading8">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={main} alt="" /> <span className="text">Autofill Your Password</span>
                </span>
                <h2 className="text-anime-style-3">Autofill Your Password</h2>
                <div className="space16"></div>
                <p data-aos="fade-left" data-aos-duration="700">
                  Managing your passwords shouldn't be a hassle. Our password manager simplifies
                  your online experience by securely storing an autofilling your passwords, so you
                  never have to remember or reset them again. With advance intuitive best digital
                  life.
                </p>
                <div className="space30" />
                <div className="" data-aos="fade-left" data-aos-duration="900">
                  <Link to="#" className="theme-btn11">
                    try for free now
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

export default Autofill;
