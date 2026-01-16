import bgImage from '@/assets/img/bg/work-prosess-bg.png';
import headingSpan from '@/assets/img/shapes/headding1-span.png';
import workImg1 from '@/assets/img/work/work-prosess-img1.png';
import workImg2 from '@/assets/img/work/work-prosess-img2.png';
import workImg3 from '@/assets/img/work/work-prosess-img3.png';
import workImg4 from '@/assets/img/work/work-prosess-img4.png';
import workImg5 from '@/assets/img/work/work-prosess-img5.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

type WorkItem = {
  title: string;
  description: string;
  image: string;
  delay: number;
};

const workItems: WorkItem[] = [
  {
    title: 'Al-Powered Productivity',
    description:
      'With an intuitive interface and powerful features, our platform simplifies collaboration, allowing you to effortlessly delegate.',
    image: workImg1,
    delay: 800,
  },
  {
    title: 'View Work Your Way',
    description:
      "Team's project management experience. Our robust suite & offers a unified hub an task allocation, collaboration, project.",
    image: workImg2,
    delay: 1000,
  },
  {
    title: 'Search Anythings',
    description: 'With integrated file sharing & version control, your team a access manage',
    image: workImg3,
    delay: 900,
  },
  {
    title: 'Team Collaboration',
    description: 'Our platform brings together task an boards, share calendars, document.',
    image: workImg4,
    delay: 1200,
  },
  {
    title: 'Customized In Click',
    description: 'Empower your projects with a holistic workspace solution that a simplifies.',
    image: workImg5,
    delay: 1200,
  },
];

const Work = () => {
  return (
    <div
      className="work-prosess pb120 _relative"
      id="work"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'contain',
      }}
    >
      <Container>
        <Row>
          <Col lg={7} className="m-auto text-center">
            <div className="headding1">
              <span className="span" data-aos="fade-up" data-aos-duration="800">
                <img src={headingSpan} alt="" /> Our Work prosess
              </span>
              <h2 data-aos="fade-up" data-aos-duration="1000">
                One platform to manage <span className="after">work</span>
              </h2>
            </div>
          </Col>
        </Row>

        <div className="space30" />
        <Row>
          <Col lg={6}>
            <div className="work-box-area left-top">
              <div
                className="single-box"
                data-aos="zoom-in-up"
                data-aos-duration={workItems[0].delay}
              >
                <div className="headding1">
                  <h4>
                    <Link to="">{workItems[0].title}</Link>
                  </h4>
                  <div className="space16"></div>
                  <p>{workItems[0].description}</p>
                </div>
                <div className="space40" />
                <div className="image">
                  <img src={workItems[0].image} alt="" />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <div className="work-box-area right-top">
              <div
                className="single-box"
                data-aos="zoom-in-up"
                data-aos-duration={workItems[1].delay}
              >
                <div className="headding1">
                  <h4>
                    <Link to="">{workItems[1].title}</Link>
                  </h4>
                  <div className="space16"></div>
                  <p>{workItems[1].description}</p>
                </div>
                <div className="space40" />
                <div className="image">
                  <img src={workItems[1].image} alt="" />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={4}>
            <div className="work-box-area right-top">
              <div
                className="single-box"
                data-aos="zoom-in-up"
                data-aos-duration={workItems[2].delay}
              >
                <div className="headding1">
                  <h4>
                    <Link to="">{workItems[2].title}</Link>
                  </h4>
                  <div className="space16"></div>
                  <p>{workItems[2].description}</p>
                </div>
                <div className="space40" />
                <div className="image">
                  <img src={workItems[2].image} alt="" />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={4}>
            <div className="work-box-area left-bottom">
              <div
                className="single-box"
                data-aos="zoom-in-up"
                data-aos-duration={workItems[3].delay}
              >
                <div className="headding1">
                  <h4>
                    <Link to="">{workItems[3].title}</Link>
                  </h4>
                  <div className="space16"></div>
                  <p>{workItems[3].description}</p>
                </div>
                <div className="space40" />
                <div className="image">
                  <img src={workItems[3].image} alt="" />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={4}>
            <div className="work-box-area right-bottom">
              <div
                className="single-box"
                data-aos="zoom-in-up"
                data-aos-duration={workItems[4].delay}
              >
                <div className="headding1">
                  <h4>
                    <Link to="">{workItems[4].title}</Link>
                  </h4>
                  <div className="space16"></div>
                  <p>{workItems[4].description}</p>
                </div>
                <div className="space40" />
                <div className="image">
                  <img src={workItems[4].image} alt="" />
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Work;
