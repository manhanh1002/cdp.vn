import cta from '@/assets/img/bg/cta3-2.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const CTA2 = () => {
  return (
    <>
      <div
        className="cta3-3"
        style={{
          backgroundImage: `url(${cta})`,
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}
      >
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="headding3">
                <h2>
                  Join 500,000+ SEO's Who Trust eSoft For Insights That Help Their Business Grow.
                </h2>
                <div className="space16"></div>
                <p>
                  eSoft has exceeded our expectations in every way. The ease with & which Search
                  Engine we can target specific audience segments has an transform.
                </p>
                <div className="space20"></div>
                <div className="">
                  <Link to="/account" className="immiPressBtn">
                    <span>Start your free trail</span>{' '}
                    <span className="arrow">
                      <FaArrowRight />
                    </span>{' '}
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
