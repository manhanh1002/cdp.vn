import Logo from '@/assets/img/logo/header-logo1.png';
import Menu from '@/components/layout/Topbar/component/Menu';
import useScrollEvent from '@/hooks/useScrollEvent';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import MobileTop from './MobileTop';

const Navbar = () => {
  const { scrollY } = useScrollEvent();

  return (
    <>
      <header>
        <div
          className={`header-area header-area1 header-area-all d-none d-lg-block ${scrollY > 100 && 'sticky'}`}
          id="header"
        >
          <Container>
            <Row>
              <Col xs={12}>
                <div className="header-elements">
                  <div className="site-logo home1-site-logo">
                    <Link to="/multi/home-1">
                      <img src={Logo} alt="" />
                    </Link>
                  </div>
                  <div className="main-menu-ex main-menu-ex1">
                    <Menu />
                  </div>
                  <div className="header-buttons">
                    <Link to="/account" className="btn btn--ripple ripple">
                      Sign Up For Free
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
