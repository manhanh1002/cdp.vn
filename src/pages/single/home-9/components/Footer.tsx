import footerLogo from '@/assets/img/logo/footer-logo1.png';
import meta from '@/assets/img/others/meta.png';
import zalo from '@/assets/img/others/zalominiapp.png';
import { currentYear } from '@/components/CurrentYear';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6';

type FooterLink = {
  title: string;
  links: {
    label: string;
  }[];
};

export const footerData: FooterLink[] = [
  {
    title: 'Product',
    links: [
      { label: 'Pricing' },
      { label: 'Integration' },
      { label: 'Features' },
      { label: 'Templates' },
      { label: 'Changelog' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'On-boarding' },
      { label: 'Help center' },
      { label: 'Contact us' },
      { label: 'Experts' },
      { label: 'Status' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Community' },
      { label: 'Affiliates' },
      { label: 'Partnerships' },
      { label: 'Perks & Benefits' },
      { label: 'Api docs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About' },
      { label: 'Our blog' },
      { label: 'In the press' },
      { label: 'Brand assets' },
      { label: 'Work with us' },
    ],
  },
  {
    title: 'Download',
    links: [
      { label: 'iPhone & iPad' },
      { label: 'Android' },
      { label: 'MacOS' },
      { label: 'Window' },
    ],
  },
];

const Footer = () => {
  return (
    <>
      <div className="footer2 footer-home9">
        <div className="footer-home9-top">
          <Container>
            <Row className="align-items-start">
              <Col lg={8} md={12}>
                <div className="footer-home9-left">
                  <div className="footer-home9-logo">
                    <img src={footerLogo} alt="CDP.vn" />
                  </div>
                  <p className="footer-home9-company">
                    CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ VIK SOLUTION - GIẢI PHÁP TỰ ĐỘNG HÓA DOANH
                    NGHIỆP
                  </p>
                  <p className="footer-home9-label">Trụ sở:</p>
                  <p className="footer-home9-text">
                    Tòa A Việt Đức Complex - Thanh Xuân - Hà Nội.
                  </p>
                  <p className="footer-home9-label">Chi nhánh:</p>
                  <p className="footer-home9-text">
                    Tầng 4, Tòa nhà IELTS Mentor - 179 Lạc Long Quân, Phường Hạc Thành, TP Thanh
                    Hoá.
                  </p>
                  <p className="footer-home9-text">
                    Tầng 7, Tòa A Sky Center - 5B Phổ Quang, Phường 2, Quận Tân Bình, TP Hồ Chí
                    Minh.
                  </p>
                </div>
              </Col>
              <Col lg={4} md={12}>
                <div className="footer-home9-right">
                  <div className="footer-home9-badges">
                    <img src={meta} alt="Meta Business Partner" />
                    <img src={zalo} alt="Certified Partner" />
                  </div>
                  <ul className="footer-home9-social">
                    <li>
                      <Link to="#">
                        <FaFacebookF />
                      </Link>
                    </li>
                    <li>
                      <Link to="#">
                        <FaXTwitter />
                      </Link>
                    </li>
                    <li>
                      <Link to="#">
                        <FaLinkedinIn />
                      </Link>
                    </li>
                    <li>
                      <Link to="#">
                        <FaYoutube />
                      </Link>
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Container>
        </div>

        <div className="footer-home9-bottom">
          <Container>
            <Row className="align-items-center">
              <Col md={6} xs={12}>
                <div className="footer-home9-links">
                  <Link to="#">Điều Khoản Dịch Vụ</Link>
                  <span className="divider">|</span>
                  <Link to="#">Chính Sách Bảo Mật</Link>
                </div>
              </Col>
              <Col md={6} xs={12}>
                <div className="footer-home9-copy text-md-end text-start">
                  <span>
                    ©{currentYear} CDP.vn, All Right Reserved.
                  </span>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  );
};

export default Footer;
