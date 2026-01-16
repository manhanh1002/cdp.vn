import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const CTA = () => {
  return (
    <>
      <div className="cta-area">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <div className="cta-area-bg">
                <div className="cta-smoll-bg">
                  <div className="headding1">
                    <h2 data-aos="fade-up" data-aos-duration="800">
                      Bring teams & work together
                    </h2>
                    <div className="space16"></div>
                    <p data-aos="fade-up" data-aos-duration="1000">
                      Eliminate app chaos. Consolidate tools and cut costs.
                    </p>

                    <div className="space20"></div>
                    <div className="buttons" data-aos="fade-up" data-aos-duration="1100">
                      <Link to="/account" className="btn btn2 btn--ripple ripple">
                        Sign Up For Free
                      </Link>
                      <Link to="/account" className="btn btn3 btn--ripple ripple">
                        Sign Up For Free
                      </Link>
                    </div>
                  </div>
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
