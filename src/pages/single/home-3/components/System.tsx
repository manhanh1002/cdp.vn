import bg from '@/assets/img/bg/system-bg.png';
import icon1 from '@/assets/img/icons/system-icon1.svg';
import icon2 from '@/assets/img/icons/system-icon2.svg';
import icon3 from '@/assets/img/icons/system-icon3.svg';
import icon4 from '@/assets/img/icons/system-icon4.svg';
import mainImg1 from '@/assets/img/others/system-main-image1.png';
import mainImg2 from '@/assets/img/others/system-main-image2.png';
import shape1 from '@/assets/img/shapes/system-shape1.png';
import shape2 from '@/assets/img/shapes/system-shape2.png';
import shape3 from '@/assets/img/shapes/system-shape3.png';
import shape4 from '@/assets/img/shapes/system-shape4.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

type SystemFeature = {
  title: string;
  desc: string;
  icon: string;
  className?: string;
};

const featuresLeft: SystemFeature[] = [
  {
    title: 'Trade Local Currency',
    desc: 'With our intuitive interface and robust features, you buy, sell.',
    icon: icon1,
  },
  {
    title: 'Largest Coin Offer',
    desc: 'Plus, our commitment to the security means that PayCoin.',
    icon: icon2,
    className: 'box-area-all2',
  },
];

const featuresRight: SystemFeature[] = [
  {
    title: 'Safe And Secure',
    desc: 'Trusted partner in the world of crypto trading Join us today.',
    icon: icon3,
    className: 'box-area-all3',
  },
  {
    title: 'Trade For Anywhere',
    desc: 'Resources designed to help navigate best the dynamic',
    icon: icon4,
    className: 'box-area-all4',
  },
];

const System = () => {
  return (
    <>
      <div className="buy-sell sp" style={{ backgroundImage: `url(${bg})` }} id="system">
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="heading7-w">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  Buy and Sell BITCOIN
                </span>
                <h2 className="text-anime-style-3">Business With Our All In-One POS System</h2>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="buy-sell-bottom">
        <Container>
          <div className="bg">
            <Row className="align-items-center">
              <Col lg={3}>
                {featuresLeft.map((feature, idx) => (
                  <div
                    key={idx}
                    className={`box-area-all ${feature.className || ''}`}
                    data-aos="flip-right"
                    data-aos-duration="900"
                  >
                    <div className="icon">
                      <img src={feature.icon} alt="" />
                    </div>
                    <div className="single-box heading7">
                      <h5>
                        <Link to="#">{feature.title}</Link>
                      </h5>
                      <div className="space10"></div>
                      <p>{feature.desc}</p>
                    </div>
                    {idx === 0 && <div className="space50" />}
                  </div>
                ))}
              </Col>

              <Col lg={6}>
                <div className="service1-main-images" data-aos="zoom-out" data-aos-duration="900">
                  <div className="main-img1">
                    <img src={mainImg1} alt="" />
                  </div>
                  <div className="main-img2 animate1">
                    <img src={mainImg2} alt="" />
                  </div>
                  <div className="shape1">
                    <img src={shape1} alt="" />
                  </div>
                  <div className="shape2">
                    <img src={shape2} alt="" />
                  </div>
                  <div className="shape3">
                    <img src={shape3} alt="" />
                  </div>
                  <div className="shape4">
                    <img src={shape4} alt="" />
                  </div>
                </div>
              </Col>

              <Col lg={3}>
                {featuresRight.map((feature, idx) => (
                  <div
                    key={idx}
                    className={`box-area-all ${feature.className || ''}`}
                    data-aos="flip-right"
                    data-aos-duration="900"
                  >
                    <div className="icon">
                      <img src={feature.icon} alt="" />
                    </div>
                    <div className="single-box heading7">
                      <h5>
                        <Link to="#">{feature.title}</Link>
                      </h5>
                      <div className="space10"></div>
                      <p>{feature.desc}</p>
                    </div>
                    {idx === 0 && <div className="space50" />}
                  </div>
                ))}
              </Col>
            </Row>
          </div>
        </Container>
      </div>

      <div className="space100"></div>
    </>
  );
};

export default System;
