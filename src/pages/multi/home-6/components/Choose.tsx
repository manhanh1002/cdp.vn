import choose from '@/assets/img/choose/choose2-img.png';
import hero from '@/assets/img/shapes/hero2-shape.png';
import { Link } from 'gatsby';
import React from 'react';
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  Col,
  Container,
  Row,
} from 'react-bootstrap';

const Choose = () => {
  return (
    <div className="choose2 pb120" id="choose">
      <Container>
        <Row>
          <Col lg={7} className="m-auto text-center">
            <div className="headding2">
              <span className="span">Why Choose eSoft?</span>
              <h2 className="text-anime-style-3">
                Empower Brand: Transform <br /> Through Email Campaigns
              </h2>
            </div>
          </Col>
        </Row>

        <div className="space30" />

        <Row className="align-items-center">
          <Col lg={5}>
            <Accordion>
              <AccordionItem eventKey="0" data-aos="fade-right" data-aos-duration="800">
                <AccordionHeader>Prepare your domain inbox</AccordionHeader>
                <AccordionBody>
                  Experience peace of mind with our deliverability-focused product, eSoftped &
                  fail-an, real-time Gmail check notifications.
                </AccordionBody>
              </AccordionItem>

              <Accordion.Item eventKey="1" data-aos="fade-right" data-aos-duration="1000">
                <Accordion.Header>Email health check-up</Accordion.Header>
                <Accordion.Body>
                  Experience peace of mind with our deliverability-focused product, eSoftped &
                  fail-an, real-time Gmail check notifications.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2" data-aos="fade-right" data-aos-duration="1200">
                <Accordion.Header>How to write cold email replies</Accordion.Header>
                <Accordion.Body>
                  Experience peace of mind with our deliverability-focused product, eSoftped &
                  fail-an, real-time Gmail check notifications.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>

            <div className="space30" />
            <Link to="/features" className="theme-btn2">
              Boost Campaigns Now
            </Link>
          </Col>

          <Col lg={7}>
            <div className="choose-images">
              <div className="image1">
                <img src={choose} alt="Choose eSoft" />
              </div>
              <div className="image2">
                <img src={hero} alt="Hero Shape" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Choose;
