import Logo6 from '@/assets/img/logo/header-logo8.png';
import useScrollEvent from '@/hooks/useScrollEvent';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import NavMenu from './NavMenu';
import MobileTop from './MobileTop';

const Navbar = () => {
  const { scrollY } = useScrollEvent();

  return (
    <>
      <header>
        <div
          className={`header-area header-area8 header-area-all d-none d-lg-block ${scrollY > 100 && 'sticky'}`}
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
                  <div className="header-buttons">
                    <Link to="/login" className="theme-btn12">
                      Log In
                    </Link>
                    <Link to="" className="theme-btn11">
                      Get quip free now
                    </Link>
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
