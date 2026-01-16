import Cta from '@/assets/img/bg/cta1-bg.png';
import googleIcon from '@/assets/img/icons/google.png';
import bigLogo from '@/assets/img/logo/big-logo.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const CTA2 = () => {
  return (
    <>
      <div
        className="cta1"
        style={{
          backgroundImage: `url(${Cta})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="headding1">
                <div className="big-logo">
                  <img src={bigLogo} alt="" />
                </div>
                <div className="space30" />
                <h2>Organize anything with an anyone, anywhere</h2>
                <div className="space16"></div>
                <p>
                  Get your teams working together more closely, even if they’re far
                  apart. Centralize project-related communications in one.
                </p>
                <div className="space20"></div>
                <div className="buttons">
                  <Link to="/account" className="btn btn3 btn--ripple ripple">
                    Sign Up For Free
                  </Link>
                  <Link to="" className="btn btn4 btn--ripple ripple">
                    <img src={googleIcon} alt="" /> Sign up with google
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

export default CTA2;
