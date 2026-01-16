import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

import img1 from '@/assets/img/work/work-prosses7-img1.png';
import img2 from '@/assets/img/work/work-prosses7-img2.png';
import img3 from '@/assets/img/work/work-prosses7-img3.png';
import img4 from '@/assets/img/work/work-prosses7-img4.png';
import img5 from '@/assets/img/work/work-prosses7-img5.png';

import bottom1 from '@/assets/img/work/work-prosses7-bottom1.png';
import bottom2 from '@/assets/img/work/work-prosses7-bottom2.png';
import bottom3 from '@/assets/img/work/work-prosses7-bottom3.png';

import shape1 from '@/assets/img/work/work-prosses7-bottom-shape1.png';
import shape2 from '@/assets/img/work/work-prosses7-bottom-shape2.png';
import shape3 from '@/assets/img/work/work-prosses7-bottom-shape3.png';

export type ProcessItem = {
  title: string;
  desc: string;
  image: string;
  duration: number;
};

export type BottomImage = {
  image: string;
  shape: string;
  shapeClass: string;
};

export const processItems: ProcessItem[] = [
  {
    title: 'Al-Powered Productivity',
    desc: 'With an intuitive interface and powerful features, our platform simplifies collaboration, allowing you to effortlessly delegate.',
    image: img1,
    duration: 800,
  },
  {
    title: 'View Work Your Way',
    desc: "Team's project management experience. Our robust suite & offers a unified hub an task allocation, collaboration, project.",
    image: img2,
    duration: 1000,
  },
  {
    title: 'Search Anythings',
    desc: 'With integrated file sharing & version control, your team a access manage',
    image: img3,
    duration: 900,
  },
  {
    title: 'Team Collaboration',
    desc: 'Our platform brings together task an boards, share calendars, document.',
    image: img4,
    duration: 1200,
  },
  {
    title: 'Customized In Click',
    desc: 'Empower your projects with a holistic workspace solution that a simplifies.',
    image: img5,
    duration: 1200,
  },
];

export const bottomImages: BottomImage[] = [
  { image: bottom1, shape: shape1, shapeClass: 'shape1' },
  { image: bottom2, shape: shape2, shapeClass: 'shape2' },
  { image: bottom3, shape: shape3, shapeClass: 'shape3 shape-animaiton2' },
];


const Process = () => {
  return (
    <div className="work-prosess7 sp _relative" id="work-prosess">
      <Container>
        <Row>
          <Col lg={7} className="m-auto text-center">
            <div className="heading7">
              <p className="title" data-aos="zoom-in-left" data-aos-duration="800">
                <span className="span">POS all features</span>
              </p>
              <h2 className="text-anime-style-3">Key Features Of eSoft POS</h2>
            </div>
          </Col>
        </Row>
        <div className="space30" />
        <Row>
          {processItems.map((item, idx) => (
            <Col
              key={idx}
              lg={idx < 2 ? 6 : 4}
              className={
                idx === 2
                  ? 'right-top'
                  : idx === 3
                    ? 'left-bottom'
                    : idx === 4
                      ? 'right-bottom'
                      : ''
              }
            >
              <div
                className={`work-box-area ${idx < 2 ? (idx === 0 ? 'left-top' : 'right-top') : ''}`}
              >
                <div className="single-box" data-aos="zoom-in-up" data-aos-duration={item.duration}>
                  <div className="heading7">
                    <h4>
                      <Link to="">{item.title}</Link>
                    </h4>
                    <div className="space16"></div>
                    <p>{item.desc}</p>
                  </div>
                  <div className="space40" />
                  <div className="image">
                    <img src={item.image} alt="" />
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
        <Row className="align-items-center">
          {bottomImages.map((item, idx) => (
            <Col lg={4} key={idx}>
              <div className="work-bottom-box">
                <div className="image">
                  <img src={item.image} alt="" />
                </div>
                <div className={item.shapeClass}>
                  <img src={item.shape} alt="" />
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Process;
