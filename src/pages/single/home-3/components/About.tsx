import aboutImg1 from '@/assets/img/about/about7-left-img1.png';
import aboutImg2 from '@/assets/img/about/about7-left-img2.png';
import aboutImg3 from '@/assets/img/about/about7-left-img3.png';
import aboutImg4 from '@/assets/img/about/about7-left-img4.png';
import aboutImg5 from '@/assets/img/about/about7-left-img5.png';
import aboutRight1 from '@/assets/img/about/about7-right-img1.png';
import aboutRight2 from '@/assets/img/about/about7-right-img2.png';
import aboutRight3 from '@/assets/img/about/about7-right-img3.png';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const About = () => {
  return (
    <div className="about7 sp" id="about">
      <Container>
        <Row>
          <Col lg={6} className="m-auto text-center">
            <div className="heading7">
              <p className="title">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="800">
                  eSoft POS Software
                </span>
              </p>
              <h2 className="text-anime-style-3">
                Business With Our Cutting Edge eSoft POS Software
              </h2>
            </div>
          </Col>
        </Row>
        <div className="space60" /> 
        <Row>
          <Col lg={6}>
            <div className="images-left-all">
              <div className="image1">
                <img src={aboutImg1} alt="" />
              </div>
              <div className="image2 shape-animaiton2">
                <img src={aboutImg2} alt="" />
              </div>
              <div className="image3 shape-animaiton3">
                <img src={aboutImg3} alt="" />
              </div>
              <div className="image4 shape-animaiton2">
                <img src={aboutImg4} alt="" />
              </div>
              <div className="image5">
                <img src={aboutImg5} alt="" />
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <div className="images-right-all">
              <div className="image1" data-aos="zoom-out" data-aos-duration="700">
                <img src={aboutRight1} alt="" />
              </div>
              <div className="image2" data-aos="flip-right" data-aos-duration="800">
                <img src={aboutRight2} alt="" />
              </div>
              <div className="image3">
                <img src={aboutRight3} alt="" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
