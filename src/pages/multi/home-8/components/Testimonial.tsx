import Tes3 from '@/assets/img/bg/tes3-bg.png';
import TestIcon from '@/assets/img/icons/tes-icon3.png';
import Test2Logo1 from '@/assets/img/logo/tes2-logo1.png';
import Test2Logo2 from '@/assets/img/logo/tes2-logo2.png';
import TestImg from '@/assets/img/testimonial/tes2-img1.png';
import TestImg2 from '@/assets/img/testimonial/tes2-img2.png';
import { Link } from 'gatsby';
import React, { useRef } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowLeft, FaArrowRight, FaStar } from 'react-icons/fa6';
import Slider from 'react-slick';

export type TestimonialType = {
  des: string;
  image: string;
  logo: string;
};

export const TestimonialData = [
  {
    des: `"I can't imagine managing our email campaigns a without eSoft. The simplicity of creating visually stunning emails combined with powerful automation tools has been a game-changer for our marketing team. Our engagement rates have soared."`,
    image: TestImg,
    logo: Test2Logo1,
  },
  {
    des: `"eSoft has exceeded our expectations in every way. The ease with which we can target specific audience segments has an transformed our approach to email marketing. The automation features have saved us countless hours, allowing us to focus"`,
    image: TestImg2,
    logo: Test2Logo2,
  },
  {
    des: `"I can't imagine managing our email campaigns a without eSoft. The simplicity of creating visually stunning emails combined with powerful automation tools has been a game-changer for our marketing team. Our engagement rates have soared."`,
    image: TestImg,
    logo: Test2Logo1,
  },
  {
    des: `"eSoft has exceeded our expectations in every way. The ease with which we can target specific audience segments has an transformed our approach to email marketing. The automation features have saved us countless hours, allowing us to focus"`,
    image: TestImg2,
    logo: Test2Logo2,
  },
];

const Testimonial = () => {
  const sliderRef = useRef<Slider | null>(null);

  const setting = {
    slidesToShow: 2,
    margin: 30,
    slidesToScroll: 1,
    dots: true,
    arrows: false,
    loop: true,
    centerPadding: '40px',
    responsive: [
      {
        breakpoint: 769,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <div
        className="tes3 sp"
        id="tes"
        style={{
          backgroundImage: `url(${Tes3})`,
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="headding2">
                <h2 data-aos="fade-right" data-aos-duration="900">
                  Why Our Users Love Us
                </h2>
              </div>
            </Col>

            <Col lg={6}>
              <div className="testimonial-arrows" data-aos="fade-left" data-aos-duration="1000">
                <button
                  className="testimonial-prev-arrow2"
                  onClick={() => sliderRef.current?.slickPrev()}
                >
                  <FaArrowLeft />
                </button>
                <button
                  className="testimonial-next-arrow2"
                  onClick={() => sliderRef.current?.slickNext()}
                >
                  <FaArrowRight />
                </button>
              </div>
            </Col>
          </Row>

          <div className="space60" /> 

          <Row>
            <Col lg={12}>
              <Slider
                ref={sliderRef}
                {...setting}
                className="tes2-slider-all"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                {TestimonialData.map((item, idx) => (
                  <div className="px-1">
                    <div key={idx} className="single-slider">
                      <ul className="stars">
                        <li style={{ marginRight: '5px' }}>
                          <FaStar size={18} />
                        </li>
                        <li style={{ marginRight: '5px' }}>
                          <FaStar size={18} />
                        </li>
                        <li style={{ marginRight: '5px' }}>
                          <FaStar size={18} />
                        </li>
                        <li style={{ marginRight: '5px' }}>
                          <FaStar size={18} />
                        </li>
                        <li>
                          <FaStar size={18} />
                        </li>
                      </ul>

                      <div className="icon">
                        <img src={TestIcon} alt="" />
                      </div>

                      <p>{item.des}</p>

                      <div className="single-slider-bottom">
                        <div className="headdding-area">
                          <div className="image">
                            <img src={item.image} alt="" />
                          </div>
                          <div className="headding">
                            <h5>
                              <Link to="">Pat Cummins</Link>
                            </h5>
                            <p>Ceo Biosynthesis</p>
                          </div>
                        </div>
                        <div className="logo">
                          <img src={item.logo} alt="" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Testimonial;
