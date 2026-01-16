import teamIcon1 from '@/assets/img/icons/team-icon1.png';
import teamIcon2 from '@/assets/img/icons/team-icon2.png';
import teamIcon3 from '@/assets/img/icons/team-icon3.png';
import teamIcon4 from '@/assets/img/icons/team-icon4.png';
import teamIcon5 from '@/assets/img/icons/team-icon5.png';
import teamIcon6 from '@/assets/img/icons/team-icon6.png';
import headingSpan from '@/assets/img/shapes/headding1-span.png';
import teamImg1 from '@/assets/img/team/team-img1.png';
import teamImg2 from '@/assets/img/team/team-img2.png';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

type TeamFeature = {
  title: string;
  icon: string;
};

const features: TeamFeature[] = [
  { title: 'Project', icon: teamIcon1 },
  { title: 'Invoice', icon: teamIcon2 },
  { title: 'Proposals', icon: teamIcon3 },
  { title: 'Forms', icon: teamIcon4 },
  { title: 'Scheduler', icon: teamIcon5 },
  { title: 'Inbox', icon: teamIcon6 },
];

const Team = () => {
  return (
    <div className="team-collaboration pb120" id="team">
      <Container>
        <Row className="align-items-center">
          <Col lg={5}>
            <div className="headding1">
              <span className="span" data-aos="fade-right" data-aos-duration="800">
                <img src={headingSpan} alt="" /> Team Collaboration
              </span>
              <h2 data-aos="fade-right" data-aos-duration="1000">
                Mange your schedule & <br /> get booked hassle <span className="after">free</span>
              </h2>
              <div className="space16"></div>
              <p data-aos="fade-right" data-aos-duration="1100">
                With an intuitive interface and powerful features, our platform <br />
                simplifies collaboration, allowing you to effortlessly delegate.
              </p>

              <div className="team-boxs" data-aos="fade-right" data-aos-duration="800">
                <div className="space20"></div>
                <Row>
                  {features.map((item, index) => (
                    <Col md={6} key={index}>
                      <div className="single-box">
                        <div className="icon">
                          <img src={item.icon} alt={item.title} />
                        </div>
                        <div className="pera">
                          <p>{item.title}</p>
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </div>
          </Col>

          <Col lg={7}>
            <div className="team-all-images">
              <div className="image1" data-aos="zoom-out" data-aos-duration="900">
                <img src={teamImg1} alt="" />
              </div>
              <div
                className="image2 shape-animaiton2"
                data-aos="flip-right"
                data-aos-duration="800"
              >
                <img src={teamImg2} alt="" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Team;
