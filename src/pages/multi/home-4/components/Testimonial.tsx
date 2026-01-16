import main from '@/assets/img/logo/main-span8.png';
import mainImg from '@/assets/img/testimonial/tes8-main-image.png';
import { Link } from 'gatsby';
import React, { useRef } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp, FaStar } from 'react-icons/fa6';
import Slider from 'react-slick';

type TestimonialType = {
  name: string;
  position: string;
  des: string;
};

const TestimonialData: TestimonialType[] = [
  {
    name: 'Thomas Muller',
    position: 'Amazon Market',
    des: `"We've integrated the POS software with our online store, and it's made managing both so much easier. The synchronization between our physical and online inventory is seamless, & the centralized data helps"`,
  },
  {
    name: 'Thomas Muller',
    position: 'Amazon Market',
    des: `"We've integrated the POS software with our online store, and it's made managing both so much easier. The synchronization between our physical and online inventory is seamless, & the centralized data helps"`,
  },
];

const Testimonial = () => {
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

  return (
    <>
      <div className="testimonial8 sp" id="tes">
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="heading8">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={main} alt="" /> <span className="text">Our Testimonials</span>
                </span>
                <h2 className="text-anime-style-3">Our Satisfied Client Says</h2>
              </div>
            </Col>
          </Row>
          <div className="space60" /> 
          <Row className="align-items-center">
            <Col lg={5}>
              <div className="main-image" data-aos="fade-up" data-aos-duration="700">
                <img src={mainImg} alt="" />
              </div>
            </Col>

            <Col lg={7}>
              <div className="testimonial7-all" data-aos="fade-up" data-aos-duration="900">
                <Slider ref={sliderRef} {...setting} className="tes7-slider">
                  {TestimonialData.map((item, idx) => (
                    <div key={idx} className="swiper-slide">
                      <div className="testimonials-box-2">
                        <div className="star">
                          <ul>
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
                        </div>
                        <p className="text">{item.des}</p>
                        <div className="bottom">
                          <div className="info">
                            <div className="content">
                              <h6 className="name">
                                <Link to="#">{item.name}</Link>
                              </h6>
                              <p className="position">{item.position}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>

                <div className="pagination-buttons">
                  <div
                    className="testimonial7-prev-arrow"
                    onClick={() => sliderRef.current?.slickPrev()}
                  >
                    <button>
                      <FaAngleUp />
                    </button>
                  </div>
                  <div
                    className="testimonial7-next-arrow"
                    onClick={() => sliderRef.current?.slickNext()}
                  >
                    <button>
                      <FaAngleDown />
                    </button>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Testimonial;
