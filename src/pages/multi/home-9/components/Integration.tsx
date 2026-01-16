import systemIcon1 from '@/assets/img/icons/system-icon5.svg';
import systemIcon2 from '@/assets/img/icons/system-icon6.svg';
import systemIcon3 from '@/assets/img/icons/system-icon7.svg';
import systemIcon4 from '@/assets/img/icons/system-icon8.svg';
import span9 from '@/assets/img/logo/span9.svg';
import systemImg1 from '@/assets/img/others/system9-img3.png';
import systemImg2 from '@/assets/img/others/system9-img4.png';
import shape1 from '@/assets/img/shapes/system-shape5.png';
import shape2 from '@/assets/img/shapes/system-shape6.png';
import shape4 from '@/assets/img/shapes/system-shape7.png';
import shape3 from '@/assets/img/shapes/system-shape8.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Integration = () => {
  return (
    <>
      <div className="buy-sell-bottom2" id="system">
        <Container>
          <div className="space100"></div>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="heading9">
                <h2 className="text-anime-style-3" style={{ color: '#1C2A57', fontWeight: '700', lineHeight: '1.5' , marginBottom: '10px'}}>Triển Khai <span style={{ color: '#1E40AF' }}>Nhanh Chóng</span> - Thấy Ngay <span style={{ color: '#1E40AF' }}>Hiệu Quả</span></h2>
                <p style={{ color: '#1B2A57' }}>Đội ngũ chuyên gia của Smax.ai sẽ đồng hành cùng doanh nghiệp trong suốt quá trình triển khai. </p>
              </div>
            </Col>
          </Row>
        </Container>
        <Container>
          <div className="bg">
            <Row className="align-items-center">
              <Col lg={3}>
                <div className="box-area-all" data-aos="flip-right" data-aos-duration="900">
                  <div className="icon">
                    <img src={systemIcon3} alt="" width="32" height="32" />
                  </div>
                  <div className="single-box heading7">
                    <h5 style={{ color: '#1E3A8A', fontWeight: '700', lineHeight: '1.5' }}>
                      <Link to="">Review Hệ Thống</Link>
                    </h5>
                    <div className="space10"></div>
                    <p style={{ color: '#1E3A8A' }}>Đánh giá hiện trạng để đưa ra giải pháp phù hợp <span style={{ fontWeight: '600' }}>(1 tuần)</span></p>
                  </div>
                </div>

                <div className="space50" />
                <div
                  className="box-area-all box-area-all2"
                  data-aos="flip-right"
                  data-aos-duration="900"
                >
                  <div className="icon">
                    <img src={systemIcon4} alt="" width="32" height="32"/>
                  </div>
                  <div className="single-box heading7">
                    <h5 style={{ color: '#1E3A8A', fontWeight: '700', lineHeight: '1.5' }}>
                      <Link to="">Đánh Giá & Tối Ưu</Link>
                    </h5>
                    <div className="space10"></div>
                    <p style={{ color: '#1E3A8A' }}>Nghiệm thu, đánh giá & lên kế hoạch giai đoạn sau <span style={{ fontWeight: '600' }}>(1 tuần)</span></p>
                  </div>
                </div>
              </Col>

              <Col lg={6}>
                <div className="service1-main-images" data-aos="zoom-out" data-aos-duration="900">
                  <div className="main-img1">
                    <img src={systemImg1} alt="" />
                  </div>

                  <div className="main-img2 animate1">
                    <img src={systemImg2} alt="" />
                  </div>

                  <div className="shape1">
                    <img src={shape1} alt="" />
                  </div>

                  <div className="shape2">
                    <img src={shape2} alt="" />
                  </div>

                  <div className="shape4">
                    <img src={shape4} alt="" />
                  </div>

                  <div className="shape3">
                    <img src={shape3} alt="" />
                  </div>
                </div>
              </Col>

              <Col lg={3}>
                <div
                  className="box-area-all box-area-all3"
                  data-aos="flip-right"
                  data-aos-duration="900"
                >
                  <div className="icon">
                    <img src={systemIcon1} alt="" width="32" height="32"/>
                  </div>
                  <div className="single-box heading7">
                    <h5 style={{ color: '#1E3A8A', fontWeight: '700', lineHeight: '1.5' }}>
                      <Link to="">Kết Nối Dữ Liệu</Link>
                    </h5>
                    <div className="space10"></div>
                    <p style={{ color: '#1E3A8A' }}>Tích hợp Smax với các nền tảng POS, Facebook, Zalo <span style={{ fontWeight: '600' }}>(2 tuần)</span></p>
                  </div>
                </div>

                <div className="space50" />
                <div
                  className="box-area-all box-area-all4"
                  data-aos="flip-right"
                  data-aos-duration="900"
                >
                  <div className="icon">
                    <img src={systemIcon2} alt="" width="32" height="32" />
                  </div>
                  <div className="single-box heading7">
                    <h5 style={{ color: '#1E3A8A', fontWeight: '700', lineHeight: '1.5' }}>
                      <Link to="">Triển Khai Giải Pháp</Link>
                    </h5>
                    <div className="space10"></div>
                    <p style={{ color: '#1E3A8A' }}>Triển khai kịch bản tự động & tối ưu theo thứ tự ưu tiên <span style={{ fontWeight: '600' }}>(4-8 tuần)</span></p>

                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </div>
      <div className="space100"></div>
    </>
  );
};

export default Integration;
