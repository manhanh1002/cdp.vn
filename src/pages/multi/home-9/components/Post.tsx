import postImage1 from '@/assets/img/blog/post-image1.png';
import postImage2 from '@/assets/img/blog/post-image2.png';
import postRightImg from '@/assets/img/blog/post-rihgt-area-img.png';
import leftimg from '@/assets/img/blog/left-image1.png';
import centerimg from '@/assets/img/blog/center-image2.png';
import rightimg from '@/assets/img/blog/right-image3.png';
import shape1 from '@/assets/img/shapes/home4-shape2.png';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Post = () => {
  return (
    <div className="post-area sp _relative" id="post">
      <Container>
        <Row>
          <Col lg={5} className="m-auto text-center">
            <div className="headding4 pbmit-heading-subheading animation-style2">
              <h2 className="text-anime-style-3" style={{color: '#1C2A57', marginBottom: '10px'}}>Một Nền Tảng Cho Mọi <span style={{ color: '#1E40AF' }}>Nhu Cầu Tăng Trưởng</span></h2>
              <div className="space16"></div>
              <p data-aos="fade-up" data-aos-duration="900" style={{color: '#1C2A57'}}>
                Thay vì sử dụng hàng chục công cụ rời rạc, CDP.vn cung cấp hệ sinh thái đồng bộ, nơi dữ liệu được hợp nhất và làm giàu liên tục.
              </p>
            </div>
          </Col>
        </Row>

        <div className="space30" />

        <Row className="align-items-center justify-content-center">
          <Col lg={4} md={4} className="mb-4 mb-md-0">
            <div className="image-box text-center" data-aos="zoom-out" data-aos-duration="800">
              <img src={leftimg} alt="Social CDP" className="img-fluid rounded" />
            </div>
          </Col>
          <Col lg={4} md={4} className="mb-4 mb-md-0">
            <div className="image-box text-center" data-aos="zoom-out" data-aos-duration="900">
              <img src={centerimg} alt="Platform Hub" className="img-fluid rounded" />
            </div>
          </Col>
          <Col lg={4} md={4}>
            <div className="image-box text-center" data-aos="zoom-out" data-aos-duration="1000">
              <img src={rightimg} alt="Ecom CDP" className="img-fluid rounded" />
            </div>
          </Col>
        </Row>

        <div className="space30" />

        <Row className="justify-content-center g-4">
          <Col lg={6} md={6}>
            <div 
              className="content-box p-4 h-100 rounded-4" 
              style={{ backgroundColor: '#EFF6FF' }}
              data-aos="fade-up" 
              data-aos-duration="800"
            >
              <h3 className="fw-bold mb-3" style={{ color: '#1E40AF' }}>Social CDP</h3>
              <p className="mb-0 text-dark" style={{color: '#1C2A57'}}>
                Chuyên gia thu thập và chuyển đổi dữ liệu từ các kênh hội thoại (Messenger, Zalo, TikTok), tự động hóa tương tác và tối ưu quảng cáo.
              </p>
            </div>
          </Col>
          <Col lg={6} md={6}>
            <div 
              className="content-box p-4 h-100 rounded-4" 
              style={{ backgroundColor: '#EFF6FF' }}
              data-aos="fade-up" 
              data-aos-duration="900"
            >
              <h3 className="fw-bold mb-3" style={{ color: '#1E40AF' }}>Ecom CDP</h3>
              <p className="mb-0 text-dark" style={{color: '#1C2A57'}}>
                Trái tim của dữ liệu bán hàng, đồng bộ đơn hàng, loyalty, hành vi mua sắm từ Website, Sàn TMĐT và hệ thống POS (Sapo, KiotViet...).
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      <img className="shape1" src={shape1} alt="" />
    </div>
  );
};

export default Post;
