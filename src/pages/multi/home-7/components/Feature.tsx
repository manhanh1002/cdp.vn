import Img1 from '@/assets/img/features/features-img1.png';
import Icon1 from '@/assets/img/icons/features-icon1.png';
import Icon2 from '@/assets/img/icons/features-icon2.png';
import Icon3 from '@/assets/img/icons/features-icon3.png';
import Icon4 from '@/assets/img/icons/features-icon4.png';
import shape1 from '@/assets/img/shapes/features-shape1.png';
import shape2 from '@/assets/img/shapes/features-shape2.png';
import span from '@/assets/img/shapes/headding1-span.png';
import { Link } from 'gatsby';
import React from 'react';
import {
  Col,
  Container,
  Image,
  Nav,
  NavItem,
  NavLink,
  Row,
  TabContainer,
  TabContent,
  TabPane,
} from 'react-bootstrap';
import { FaCheck, FaStar } from 'react-icons/fa6';

const tabs = [
  { id: 'pills-item1', title: 'Portal Editor' },
  { id: 'pills-item2', title: 'Client Portals' },
  { id: 'pills-item3', title: 'Product' },
  { id: 'pills-item4', title: 'Team Workspace' },
  { id: 'pills-item5', title: 'Agencies' },
];

const Feature = () => {
  return (
    <div className="features sp _relative" id="features">
      <Container>
        <TabContainer defaultActiveKey="Portal Editor">
          <Row>
            <Col lg={7} className="m-auto text-center">
              <div className="headding1">
                <span className="span" data-aos="fade-up" data-aos-duration="800">
                  <img src={span} alt="" /> Get everyone working in a single platform
                </span>
                <h2 data-aos="fade-up" data-aos-duration="1000">
                  Easily customize <span className="after">eSoft</span> as <br /> team needs grow
                </h2>
              </div>
              <div className="space40" />
              <Nav
                as={'ul'}
                className="nav-pills mb-3"
                id="pills-tab"
                role="tablist"
                data-aos="fade-up"
                data-aos-duration={1100}
              >
                {(tabs || []).map((item, idx) => (
                  <NavItem as={'li'} key={idx} role="presentation">
                    <NavLink
                      as={'button'}
                      eventKey={item.title}
                      id={item.id}
                      data-bs-toggle="pill"
                      data-bs-target="#pills-item1"
                      role="tab"
                      aria-controls="pills-item1"
                    >
                      {item.title}
                    </NavLink>
                  </NavItem>
                ))}
              </Nav>
            </Col>
          </Row>
          <div className="space40" />
          <Row>
            <Col lg={12}>
              <TabContent id="pills-tabContent">
                {(tabs || []).map((item, idx) => (
                  <TabPane
                    key={idx}
                    className="fade"
                    eventKey={item.title}
                    id={item.id}
                    role="tabpanel"
                    aria-labelledby="pills-item-tab1"
                  >
                    <div className="features-item-box">
                      <div className="features-box">
                        <Row>
                          <Col lg={7}>
                            <div className="headding1">
                              <h5>Complete Team Workspace Solution</h5>
                              <p>
                                The ultimate solution for seamless project management, eSoft <br />{' '}
                                revolutionizes the way you manage task projects.
                              </p>
                              <div className="space20" />
                              <ul className="tab-list">
                                <li>
                                  <span>
                                    <FaCheck />
                                  </span>
                                  Visualize projects, progress, and teamwork
                                </li>
                                <li>
                                  <span>
                                    <FaCheck />
                                  </span>
                                  Speed up collaboration and feedback cycles
                                </li>
                                <li>
                                  <span>
                                    <FaCheck />
                                  </span>
                                  Optimize resources and productivity
                                </li>
                              </ul>
                              <div className="space30" />
                              <div className="bottom-headding-area">
                                <div className="image">
                                  <Image src={Img1} alt="" />
                                </div>
                                <div>
                                  <ul className="stars">
                                    <li>
                                      <FaStar />
                                    </li>
                                    <li>
                                      <FaStar />
                                    </li>
                                    <li>
                                      <FaStar />
                                    </li>
                                    <li>
                                      <FaStar />
                                    </li>
                                    <li>
                                      <FaStar />
                                    </li>
                                  </ul>
                                  <p className="pera">
                                    Team decreased project delay by over <br /> 70%&nbsp;throughout
                                    first year using eSoft
                                  </p>
                                </div>
                              </div>
                            </div>
                          </Col>
                          <Col lg={5}>
                            <div className="features-sidebox-area">
                              <div className="features-sidebox">
                                <ul>
                                  <li>
                                    <Image src={Icon1} alt="" /> Flexible workflows for any project
                                  </li>
                                  <li>
                                    <Image src={Icon2} alt="" /> Tasks, docs, spreadsheets, &amp;
                                    more
                                  </li>
                                  <li>
                                    <Image src={Icon3} alt="" /> Resource and workload optimization
                                  </li>
                                  <li>
                                    <Image src={Icon4} alt="" /> Dashboards and insights
                                  </li>
                                </ul>
                              </div>
                              <Link to="/account" className="btn btn--ripple ripple">
                                Join Workspace With eSoft
                              </Link>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </TabPane>
                ))}
              </TabContent>
            </Col>
          </Row>
        </TabContainer>
      </Container>
      <img className="shape1 shape-animaiton1" src={shape1} alt="" />
      <img className="shape2 shape-animaiton1" src={shape2} alt="" />
    </div>
  );
};

export default Feature;
