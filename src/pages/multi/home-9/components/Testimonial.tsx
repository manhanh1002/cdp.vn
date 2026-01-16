import tes4Icon from '@/assets/img/icons/tes4-icon.png';
import logo1 from '@/assets/img/logo/teas4-logo1.png';
import logo2 from '@/assets/img/logo/teas4-logo2.png';
import logo3 from '@/assets/img/logo/teas4-logo3.png';
import logo4 from '@/assets/img/logo/teas4-logo4.png';
import logo5 from '@/assets/img/logo/teas4-logo5.png';
import slider2Logo1 from '@/assets/img/logo/tes2-slider2-logo1.png';
import slider2Logo2 from '@/assets/img/logo/tes2-slider2-logo2.png';
import slider2Logo3 from '@/assets/img/logo/tes2-slider2-logo3.png';
import slider2Logo4 from '@/assets/img/logo/tes2-slider2-logo4.png';
import slider2Logo5 from '@/assets/img/logo/tes2-slider2-logo5.png';
import tes4Img from '@/assets/img/testimonial/tes4-img.png';
import { Link } from 'gatsby';
import React, { useRef } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowLeft, FaArrowRight, FaStar } from 'react-icons/fa6';
import Slider from 'react-slick';

const Testimonial = () => {
  const stars = Array(5).fill(null);

  const logos1 = [logo1, logo2, logo3, logo4, logo5, logo1, logo2, logo3, logo4, logo5];
  const logos2 = [
    slider2Logo1,
    slider2Logo2,
    slider2Logo3,
    slider2Logo4,
    slider2Logo5,
    slider2Logo1,
    slider2Logo2,
    slider2Logo3,
    slider2Logo4,
    slider2Logo5,
  ];

  const sliderRef = useRef<Slider | null>(null);

  const setting = {
    margin: '30',
    slidesToShow: 1,
    arrows: false,
    centerMode: false,
    loop: true,
    draggable: true,
    fade: false,
    responsive: [
      {
        breakpoint: 769,
        settings: {
          arrows: false,
          centerMode: false,
          centerPadding: '40px',
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: false,
          centerPadding: '40px',
          slidesToShow: 1,
        },
      },
    ],
  };

  const setting2 = {
    slidesToShow: 5,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1000, // wait 1 second
    speed: 2000, // 0.5 second scroll animation
    cssEase: 'ease-in-out', // smooth easing
    responsive: [
      {
        breakpoint: 769,
        settings: {
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 2,
        },
      },
    ],
  };

  const setting3 = {
    slidesToShow: 5,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1000, // wait 1 second
    speed: 1035, // 0.5 second scroll animation
    cssEase: 'ease-in-out', // smooth easing
    responsive: [
      {
        breakpoint: 769,
        settings: {
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className="testimonial4 sp" id="tes">
      <Container>
        <Row>
          <Col lg={6} className="m-auto text-center">
            <div className="headding4 pbmit-heading-subheading animation-style2">
              <h2 className="text-anime-style-3" style={{ color: '#1C2A57', lineHeight: '1.5' , marginBottom: '10px'}}>Khách Hàng <span style={{ color: '#1E40AF' }}> Tin Dùng</span></h2>
              <p style={{color:'#1b2a57'}}>Cùng với <span style={{ color: '#1E40AF' }}>50,000+</span> Doanh nghiệp/ Tổ chức/ Đội nhóm Tin chọn VIK </p>
            </div>
          </Col>
        </Row>

        {/* <div className="space60" /> 
        Spacer between heading and testimonial slider 
        <Row>
          <Col lg={10} className="m-auto _relative">
            <Slider
              ref={sliderRef}
              {...setting}
              className="tes4-big-slider"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              {[1, 2].map((_, idx) => (
                <div className="single-slider" key={idx}>
                  <Row>
                    <Col lg={12}>
                      <ul className="stars">
                        {stars.map((_, i) => (
                          <li key={i} style={{ marginRight: '3px' }}>
                            <FaStar />
                          </li>
                        ))}
                      </ul>
                      <p className="pera">
                        “As a small business owner, time is of the essence. eSoft has been a
                        lifesaver for me. The scheduling tools are intuitive, and I can easily plan
                        my posts for the week in just a few clicks. The consistency it brings to my
                        social media presence has significantly boosted my brand image. Plus, the
                        analytics help me understand what works and what doesn't. A must-have for
                        anyone juggling multiple responsibilities!”
                      </p>

                      <img src={tes4Icon} alt="" className="icon" />
                      <div className="bottom-headding">
                        <div className="image">
                          <img src={tes4Img} alt="" />
                        </div>
                        <div className="headding">
                          <h4>
                            <Link to="#">Pat Cummins</Link>
                          </h4>
                          <p>Ceo Biosynthesis</p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              ))}
            </Slider>

            <div className="testimonial-arrows">
              <button
                className="testimonial-prev-arrow"
                onClick={() => sliderRef.current?.slickPrev()}
              >
                <FaArrowLeft />
              </button>
              <button
                className="testimonial-next-arrow"
                onClick={() => sliderRef.current?.slickNext()}
              >
                <FaArrowRight />
              </button>
            </div>
          </Col>
        </Row>*/}

        <Row>
          <Col lg={8} className="m-auto text-center">
            <Slider {...setting2} className="tes4-logo-slider1">
              {logos1.map((logo, i) => (
                <div className="single-logo" key={`logo1-${i}`}>
                  <img src={logo} alt="" />
                </div>
              ))}
            </Slider>

            <Slider {...setting3} className="tes4-logo-slider2">
              {logos2.map((logo, i) => (
                <div className="single-logo" key={`logo2-${i}`}>
                  <img src={logo} alt="" />
                </div>
              ))}
            </Slider>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Testimonial;
