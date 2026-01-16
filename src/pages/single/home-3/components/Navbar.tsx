import Icon from '@/assets/img/icons/apple.svg';
import Logo6 from '@/assets/img/logo/header-logo7.png';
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
          className={`header-area header-area7 header-area-all d-none d-lg-block ${scrollY > 100 && 'sticky'}`}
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
                    <Link to="#" className="header7-btn">
                      <img src={Icon} alt="" />
                      Start Your Free trail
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
