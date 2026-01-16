import Icon3 from '@/assets/img/icons/work7-icon1.svg';
import Icon2 from '@/assets/img/icons/work7-icon2.svg';
import Icon1 from '@/assets/img/icons/work7-icon3.svg';
import main from '@/assets/img/logo/main-span8.png';
import WorkBoxImg from '@/assets/img/shapes/work7-box-shape.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

type WorkType = {
  duration: number;
  image: string;
  title: string;
  des: string;
};

export const WorkData: WorkType[] = [
  {
    duration: 700,
    image: Icon1,
    title: 'Quick Registration',
    des: 'Sign up and get started immediately with our straightforward application',
  },
  {
    duration: 900,
    image: Icon2,
    title: 'Set Up Your Store',
    des: 'Get help every step of the way, from dedicated customer service to POS.',
  },
  {
    duration: 1100,
    image: Icon3,
    title: 'Customize your solution',
    des: 'Personalize your POS with apps and create custom solution into with eSoft.',
  },
];

const Work = () => {
  return (
    <>
      <div className="works8 sp" id="work">
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="heading8">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={main} alt="" /> <span className="text">How It Works</span>
                </span>
                <h2 className="text-anime-style-3">Process Of Password Save</h2>
              </div>
            </Col>
          </Row>
          <div className="space30" />
          <Row>
            {WorkData.map((item, idx) => (
              <Col key={idx} lg={4} md={6}>
                <div className="works-box" data-aos="zoom-in-up" data-aos-duration={item.duration}>
                  <div className="icon">
                    <img src={item.image} alt="" />
                  </div>
                  <div className="space16"></div>
                  <div className="heading7">
                    <h5>
                      <Link to="#">{item.title}</Link>
                    </h5>
                    <div className="space16"></div>
                    <p>{item.des}</p>
                  </div>
                  {(idx === 0 || idx === 1) && (
                    <img src={WorkBoxImg} alt="" className={idx === 0 ? 'shape1' : 'shape2'} />
                  )}
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Work;
