import footerBg from '@/assets/img/bg/footer3-sebscribe-bg.png';
import footerLogo from '@/assets/img/logo/header-logo3.png';
import { currentYear } from '@/components/CurrentYear';
import { Link } from 'gatsby';
import React, { type JSX } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6';

export type FooterLinkSection = {
  title: string;
  links: string[];
};

export type SocialLink = {
  icon: JSX.Element;
  href: string;
};

const footerLinks: FooterLinkSection[] = [
  {
    title: 'Resources',
    links: ['Community', 'Affiliates', 'Partnerships', 'Perks & Benefits', 'Api docs'],
  },
  {
    title: 'Company',
    links: ['About', 'Our blog', 'In the press', 'Brand assets', 'Work with us'],
  },
  {
    title: 'Download',
    links: ['iPhone & iPad', 'Android', 'MacOS', 'Window'],
  },
];

const socialLinks: SocialLink[] = [
  { icon: <FaLinkedinIn />, href: '#' },
  { icon: <FaXTwitter />, href: '#' },
  { icon: <FaYoutube />, href: '#' },
  { icon: <FaInstagram />, href: '#' },
];

const Footer = () => {
  return (
    <div className="footer3 _relative">
      <Container>
        <Row>
          <Col lg={4}>
            <div
              className="subscribe-area"
              style={{
                backgroundImage: `url(${footerBg})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <h5>Subscribe to our newsletter</h5>
              <p>
                eSoft has exceeded our expectations every way. The ease with & which Search Engine
              </p>
              <div className="input-area">
                <input type="email" placeholder="Email" />
                <div className="button">
                  <button type="submit" className="immiPressBtn">
                    <span>Subscribe</span>{' '}
                    <span className="arrow">
                      <FaArrowRight />
                    </span>{' '}
                  </button>
                </div>
              </div>
            </div>
          </Col>

          {footerLinks.map((section, index) => (
            <Col key={index} lg md={6} xs={6}>
              <div className="single-footer-items">
                <h3>{section.title}</h3>
                <ul className="menu-list">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <Link to="">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          ))}

          <Col lg={3} md={6} xs={7}>
            <div className="single-footer-items">
              <h3>Social Links</h3>
              <ul className="social-icons">
                {socialLinks.map((item, index) => (
                  <li key={index}>
                    <Link to={item.href}>{item.icon}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>

        <div className="space40" />

        <div className="copyright-area">
          <Row className="align-items-center">
            <Col md={5}>
              <div className="logo">
                <Link to="/">
                  <img src={footerLogo} alt="footer logo" />
                </Link>
              </div>
            </Col>
            <Col md={7}>
              <div className="coppyright text-right">
                <Link to="">@{currentYear} eSoft</Link>
                <Link to="">Security</Link>
                <Link to="">Your Privacy</Link>
                <Link to="">Terms</Link>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default Footer;
