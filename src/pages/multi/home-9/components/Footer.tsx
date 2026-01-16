import footerIcon1 from '@/assets/img/icons/footer-icon1.png';
import footerIcon2 from '@/assets/img/icons/footer-icon2.png';
import footerIcon3 from '@/assets/img/icons/footer-icon3.png';
import footerLogo from '@/assets/img/logo/header-logo8.png';
import { currentYear } from '@/components/CurrentYear';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6';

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
      <div className="footer2 _relative">
        <Container>
          <Row>
            <div className="footer-icon-box-all">
              <div className="footer-icon-box">
                <div className="icon">
                  <img src={footerIcon1} alt="" />
                </div>
                <div className="headding">
                  <p style={{color: '#1C2A57'}}>Miễn phí tư vấn 1-1 với chuyên gia</p>
                </div>
              </div>

              <div className="footer-icon-box">
                <div className="icon">
                  <img src={footerIcon2} alt="" />
                </div>
                <div className="headding" >
                  <p style={{color: '#1C2A57'}}>Ưu tiên bảo mật dữ liệu & riêng tư</p>
                </div>
              </div>

              <div className="footer-icon-box">
                <div className="icon">
                  <img src={footerIcon3} alt="" />
                </div>
                <div className="headding">
                  <p style={{color: '#1C2A57'}}>Tập trung vào hiệu quả triển khai thực tế</p>
                </div>
              </div>
            </div>
          </Row>

          <div className="space50" />
          <Row>
            {footerData.map((section, idx) => (
              <Col lg md={6} xs={12} key={idx}>
                <div className="single-footer-items">
                  <h3>{section.title}</h3>
                  <ul className="menu-list">
                    {section.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <Link to="">{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Col>
            ))}

            <Col lg={3} md={6} xs={12}>
              <div className="single-footer-items">
                <h3>Product</h3>

                <ul className="social-icons">
                  <li>
                    <Link to="#">
                      <FaLinkedinIn />
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <FaXTwitter />
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <FaYoutube />
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <FaInstagram />
                    </Link>
                  </li>
                </ul>
              </div>
            </Col>
          </Row>

          <div className="space40" />

          <div className="copyright-area">
            <Row className="align-items-center">
              <Col md={5}>
                <div className="logo">
                  <Link to="/multi/home-1">
                    <img src={footerLogo} alt="" />
                  </Link>
                </div>
              </Col>
              <Col md={7}>
                <div className="coppyright text-right">
                  <Link to="#">@{currentYear} CDP.vn</Link>
                  <Link to="https://vik.group">1 sản phẩm của Vik.group</Link>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Footer;
