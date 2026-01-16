import icon1 from '@/assets/img/icons/service3-icon1.png';
import icon2 from '@/assets/img/icons/service3-icon2.png';
import icon3 from '@/assets/img/icons/service3-icon3.png';
import icon4 from '@/assets/img/icons/service3-icon4.png';
import icon5 from '@/assets/img/icons/service3-icon5.png';
import img1 from '@/assets/img/service/service3-img1.png';
import img2 from '@/assets/img/service/service3-img2.png';
import { Link } from 'gatsby';
import React from 'react';
import {
  Col,
  Container,
  Nav,
  NavItem,
  NavLink,
  Row,
  TabContainer,
  TabContent,
  TabPane,
} from 'react-bootstrap';
import { FaArrowRight, FaCheck } from 'react-icons/fa6';

type ServiceTab = {
  id: string;
  title: string;
  icon: string;
  heading: string;
};

const services: ServiceTab[] = [
  { id: 'service-items1', title: 'SEO', icon: icon1, heading: 'Elevate SEO Rankings with eSoft' },
  {
    id: 'service-items2',
    title: 'Content Marketing',
    icon: icon2,
    heading: 'Elevate Content Marketing Rankings with eSoft',
  },
  {
    id: 'service-items3',
    title: 'Market Research',
    icon: icon3,
    heading: 'Make Smarter Decisions with Market Research',
  },
  {
    id: 'service-items4',
    title: 'Advertising',
    icon: icon4,
    heading: 'Scale with Effective Advertising Solutions',
  },
  {
    id: 'service-items5',
    title: 'Social Media',
    icon: icon5,
    heading: 'Grow with Social Media Marketing',
  },
];

const Services = () => {
  return (
    <div className="service3 sp" id="service">
      <Container>
        <Row>
          <Col lg={4} className="m-auto text-center">
            <div className="headding3">
              <h2 data-aos="fade-up" data-aos-duration="800">
                Your SEO & Digital Marketing Solution
              </h2>
            </div>
          </Col>
        </Row>
        <div className="space30" />
        <TabContainer defaultActiveKey={'SEO'}>
          <Row>
            <Col lg={12}>
              <div className="service-tabs-area">
                <div className="tabs-boxs">
                  <Nav as={'ul'} className="nav-pills mb-3" id="pills-tab" role="tablist">
                    {services.map((item, idx) => (
                      <NavItem
                        as={'li'}
                        key={idx}
                        role="presentation"
                        data-aos="fade-up"
                        data-aos-duration={800}
                      >
                        <NavLink
                          as={'button'}
                          eventKey={item.title}
                          id={item.id}
                          data-bs-toggle="pill"
                          data-bs-target="#service-items1"
                          type="button"
                          role="tab"
                          aria-controls="service-items1"
                          aria-selected="true"
                        >
                          <img src={item.icon} alt="" /> <br /> <span>{item.title}</span>
                        </NavLink>
                      </NavItem>
                    ))}
                  </Nav>
                </div>
                <div className="space60" />
                <div className="tabs-item-area" data-aos="fade-up" data-aos-duration={900}>
                  <TabContent id="pills-tabContent">
                    {services.map((item, idx) => (
                      <TabPane
                        eventKey={item.title}
                        key={idx}
                        className="fade"
                        id={item.id}
                        role="tabpanel"
                        aria-labelledby="service-items1-tab"
                      >
                        <div className="service-3-bottom-area">
                          <Row>
                            <Col lg={6}>
                              <div className="tab-bottom-headding">
                                <h3>{item.heading}</h3>
                                <div className="space16" />
                                <p>
                                  Elevate your online presence effortlessly as our advanced tools an
                                  empower you to improve search engine rankings, driving a surge.
                                </p>
                                <div className="space30" />
                                <ul className="list">
                                  <li>
                                    <span>
                                      <FaCheck />
                                    </span>
                                    Increased Organic Traffic
                                  </li>
                                  <li>
                                    <span>
                                      <FaCheck />
                                    </span>
                                    Content Optimization Tools
                                  </li>
                                  <li>
                                    <span>
                                      <FaCheck />
                                    </span>
                                    Regular Performance Monitoring
                                  </li>
                                  <li>
                                    <span>
                                      <FaCheck />
                                    </span>
                                    Improved Search Engine Rankings
                                  </li>
                                </ul>
                                <div className="space30" />
                                <Link className="immiPressBtn" to="/contact">
                                  <span>Boost My Rankings</span>
                                  <span className="arrow">
                                    <FaArrowRight />
                                  </span>
                                </Link>
                              </div>
                            </Col>
                            <Col lg={6}>
                              <div className="tab-bottom-images">
                                <div className="img1">
                                  <img src={img1} alt="" />
                                </div>
                                <div className="img2 shape-animaiton3">
                                  <img src={img2} alt="" />
                                </div>
                              </div>
                            </Col>
                          </Row>
                        </div>
                      </TabPane>
                    ))}
                  </TabContent>
                </div>
              </div>
            </Col>
          </Row>
        </TabContainer>
      </Container>
    </div>
  );
};

export default Services;
