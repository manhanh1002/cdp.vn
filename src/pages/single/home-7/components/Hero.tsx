import bgImage from '@/assets/img/bg/hero1-bg.png';
import hero1 from '@/assets/img/hero/hero1-image.png';
import Heading from '@/assets/img/shapes/headding1-span.png';
import shape from '@/assets/img/shapes/hero1-img-shape.png';
import { Link } from 'gatsby';
import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Hero = () => {
  useEffect(() => {
    document.body.classList.add('body1', 'body');
    return () => {
      document.body.classList.remove('body1', 'body');
    };
  }, []);

  return (
    <>
      <div className="hero-area1" style={{ backgroundImage: `url(${bgImage})` }}>
        <Container>
          <Row>
            <Col lg={7} className=" m-auto text-center">
              <div className="main-headding">
                <span className="span">
                  <img src={Heading} alt="" /> Get everyone working in a single platform
                </span>
                <h1>
                  The Ultimate Of <span className="after">eSoft</span> Project Management 
                </h1>
                <p>
                  Our intuitive platform is designed to streamline your workflow, offering a
                  comprehensive suite of tools a simplify every aspect of project oversight. From
                  seamless task manage.
                </p>
                <div className="space30" />
                <Link to="/account" className="btn btn--ripple ripple">
                  Get Started For Free
                </Link>
                <Link to="/features" className="btn btn2 btn--ripple ripple">
                  Book A Demo
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <div className="hero-area-image">
        <Container>
          <Row>
            <Col lg={10} className="m-auto text-center">
              <div className="images-area _relative">
                <div className="image">
                  <img src={hero1} alt="" />
                </div>
                <img src={shape} alt="" className="shape" />
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Hero;
