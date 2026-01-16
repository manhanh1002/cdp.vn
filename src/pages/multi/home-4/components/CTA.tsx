import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const CTA = () => {
  return (
    <>
      <div className="cta8">
        <Container>
          <Row>
            <Col lg={7} className="m-auto text-center">
              <div className="heading8-w">
                <h2 className="text-anime-style-3">
                  Protect Your Digital World Try Our Password Manager Now!
                </h2>
                <div className="space16"></div>
                <p data-aos="fade-up" data-aos-duration="800">
                  In today’s digital age, keeping your online accounts safe is more crucial than
                  ever. <br /> Our password manager offers and solution safeguard your sensitive
                  information.
                </p>

                <div className="space30" />
                <div className="buttons" data-aos="fade-up" data-aos-duration="1000">
                  <Link to="/account" className="theme-btn13">
                    <span className="text">Get Started Now</span>
                  </Link>
                  <Link to="/account" className="theme-btn14">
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

export default CTA;
