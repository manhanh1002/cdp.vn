import Home5 from '@/assets/img/icons/home5-btn-icon1.svg';
import CTA5 from '@/assets/img/others/cta5-main-img.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const CTA = () => {
  return (
    <>
      <div className="space60"></div>
      <div className="cta5">
        <Container>
          <div className="cta5-bg">
            <Row>
              <Col lg={6}>
                <div className="heading5-w">
                  <h2>Yêu Cầu Lộ Trình Riêng cho Doanh nghiệp Bạn</h2>
                  <div className="space16"></div>
                  <p>
                    Hãy để lại thông tin, các chuyên gia giải pháp thực chiến của chúng tôi sẽ liên hệ để phân tích mô hình kinh doanh và tư vấn miễn phí cho bạn.
                  </p>
                  <div className="space30" />
                  <Link to="/account" className="theme-btn12" style={{ textDecoration: 'none', textEmphasisColor: '#1e40af' }}>
                    <span className="arrow">
                      <img src={Home5} alt="" />
                    </span>{' '}
                    Nhận Tư Vấn Ngay
                  </Link>
                </div>
              </Col>
              <Col lg={6}>
                <div className="main-image">
                  <img src={CTA5} alt="" />
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </div>
    </>
  );
};

export default CTA;
