import { FaArrowRight } from 'react-icons/fa6';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const CTA = () => {
  return (
    <>
      
      <div className="cta5" id="contact">
        <Container>
          <div className="cta5-bg">
            <Row className="justify-content-center">
              <Col lg={10} md={11} xs={12}>
                <div className="heading5-w cta5-centered">
                  <h2 style={{color:'#1B2A57'}}>Yêu Cầu Lộ Trình Tăng Trưởng <span style={{color: '#1E40AF'}}> Cho Riêng Bạn</span></h2>
                  <div className="space16"></div>
                  <p style={{color:'#1B2A57',fontWeight:'400'}}>
                    Hãy để lại thông tin, các chuyên gia giải pháp thực chiến của chúng tôi sẽ liên hệ để phân tích mô hình kinh doanh và tư vấn miễn phí cho bạn.
                  </p>
                  <div className="space20" />
                  <div className="cta5-action">
                    <a
                      href="#cdp-form-modal"
                      className="theme-btn12"
                      style={{ textDecoration: 'none' }}
                    >
                      Nhận Tư Vấn Ngay
                      <span className="arrow">
                        <FaArrowRight />
                      </span>
                    </a>
                  </div>
                  <div className="space10" />
                  <p className="cta5-sub">Từ Đội Ngũ Chuyên Gia Thực Chiến</p>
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
