import Icon from '@/assets/img/icons/header4-user-icon.png';
import Logo6 from '@/assets/img/logo/header-logo1.png';
import useScrollEvent from '@/hooks/useScrollEvent';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import MobileTop from './MobileTop';
import NavMenu from './NavMenu';

const Navbar = () => {
  const { scrollY } = useScrollEvent();

  return (
    <>
      <header>
        <div
          className={`header-area header-area4 header-area-all d-none d-lg-block ${scrollY > 100 && 'sticky'}`}
          id="header"
        >
          <Container>
            <Row>
              <Col xs={12}>
                <div className="header-elements">
                  <div className="site-logo home1-site-logo">
                    <Link to="/multi/home-1">
                      <img src={Logo6} alt="" />
                    </Link>
                  </div>
                  <div className="main-menu-ex main-menu-ex1">
                    <NavMenu />
                  </div>
                  <div className="header4-buttons">
                    {/* Login link with user icon 
                    <Link to="/login" className="login-btn">
                      <img src={Icon} alt="" />
                    </Link>*/}
                    <a href="#cdp-form-modal" className="theme-btn4">
                      Tư Vấn Ngay 
                    </a>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </header>
      <MobileTop />
    </>
  );
};

export default Navbar;
