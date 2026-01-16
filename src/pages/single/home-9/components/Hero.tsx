import Header from '@/assets/img/bg/header4-bg.png';
import Img1 from '@/assets/img/hero/hero4-img1.png';
import Img2 from '@/assets/img/hero/hero4-img2.png';
import Img3 from '@/assets/img/hero/hero4-img3.png';
import Img4 from '@/assets/img/hero/hero4-img4.png';
import Img5 from '@/assets/img/hero/hero4-img5.png';
import Img6 from '@/assets/img/hero/hero4-img6.png';
import mobile from '@/assets/img/hero/hero4-mobilebg.png';
import span from '@/assets/img/icons/span4-icon.png';
import GlightBox from '@/components/GlightBox';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaPlay } from 'react-icons/fa6';

const Hero = () => {
  return (
    <>
      <div
        className="hero-area4"
        style={{
          '--bg-desktop': `url(${Header})`,
          '--bg-mobile': `url(${mobile})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'bottom center',
        } as React.CSSProperties}
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={7} className="m-auto text-center">
              <div className="main-headding pbmit-heading-subheading animation-style2">
                <span className="span">
                  <img src={span} alt="" />  Meta Busines Partner
                </span>
                <h1
                  className="text-anime-style-3"
                >
                  <span style={{ color: '#F1F5FA' }}>NextCDP with </span><span style={{ color: '#051c42ff' }}>Social & AI</span>
                </h1>
                <h3 className="text-anime-style-3" style={{ color: 'white' }}>
                 Tối Ưu Hiệu Quả Bán Hàng - Tự Động Hóa Chăm Sóc Khách Hàng
                </h3>
                <p data-aos="fade-up" data-aos-duration="800">
                  Kết nối mọi điểm chạm dữ liệu, tối ưu toàn bộ hành trình khách hàng,
giúp doanh nghiệp tăng trưởng bứt phá và bền vững.
                </p>

                <div className="butons" data-aos="fade-up" data-aos-duration="1000">
                  <a href="#cdp-form-modal" className="theme-btn4">
                    Yêu cầu tư vấn lộ trình
                  </a>
                  <div className="video-btn">
                    <GlightBox>
                      <a
                        href="https://www.youtube.com/watch?v=UZIPdsQARXU"
                        className="glightbox play-btn glightbox-video"
                      >
                        <span>
                          <FaPlay />
                        </span>{' '}
                        Xem giới thiệu chi tiết
                      </a>
                    </GlightBox>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="hero4-images-all">
                {/* Hero image 1 placeholder 
                <div className="image2">
                  <img src={Img2} alt="" />
                </div>
                <div className="image3 shape-animaiton3">
                  <img src={Img3} alt="" />
                </div>
                <div className="image4 shape-animaiton3">
                  <img src={Img4} alt="" />
                </div>
                <div className="image5 shape-animaiton2">
                  <img src={Img5} alt="" />
                </div>*/}
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Hero;
