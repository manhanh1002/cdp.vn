import main from '@/assets/img/logo/main-span8.png';
import { Link } from 'gatsby';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaCheck, FaXmark } from 'react-icons/fa6';

export type PricingFeature = {
  label: string;
  included: boolean;
};

export type PricingPlan = {
  title: string;
  description: string;
  price: string;
  duration: string;
  buttonText: string;
  features: PricingFeature[];
  animationDuration: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    title: 'Free',
    description: 'Reliable, secure and intuitive password management for 1 type of all device.',
    price: '$0',
    duration: 'All Time Free',
    buttonText: 'try for free now',
    animationDuration: '1100',
    features: [
      { label: 'No Password Limit', included: true },
      { label: 'Password Generator', included: true },
      { label: 'One (1) User Account', included: true },
      { label: 'Access 1 Type Devices', included: true },
      { label: 'Sharing With 1 Person', included: true },
      { label: 'Save & Autofill Password', included: true },
      { label: 'Login Within Password', included: true },
      { label: 'Strong Security Panel', included: true },
      { label: 'Dark Web Monitoring', included: true },
      { label: '1 Premium Account', included: false },
      { label: '1 GB File Storages', included: false },
      { label: 'Sharing Multiple People', included: false },
      { label: 'Access Of All Devices', included: false },
      { label: 'All Type Emergency Access', included: false },
      { label: 'Grouping & Sharing Folders', included: false },
      { label: 'User Management Security', included: false },
    ],
  },
  {
    title: 'Premium',
    description: 'Advanced password management and enhanced security from all your devices.',
    price: '$2.40',
    duration: 'For 1 Month',
    buttonText: 'Start your 30-Days trial',
    animationDuration: '900',
    features: [
      { label: 'No Password Limit', included: true },
      { label: 'Password Generator', included: true },
      { label: 'One (1) User Account', included: true },
      { label: 'Access 1 Type Devices', included: true },
      { label: 'Sharing With 1 Person', included: true },
      { label: 'Save & Autofill Password', included: true },
      { label: 'Login Within Password', included: true },
      { label: 'Strong Security Panel', included: true },
      { label: 'Dark Web Monitoring', included: true },
      { label: '1 Premium Account', included: true },
      { label: '1 GB File Storages', included: true },
      { label: 'Sharing Multiple People', included: true },
      { label: 'Access Of All Devices', included: false },
      { label: 'All Type Emergency Access', included: false },
      { label: 'Grouping & Sharing Folders', included: false },
      { label: 'User Management Security', included: false },
    ],
  },
  {
    title: 'Business',
    description: 'Secure password management for up to 6 users easy, unlimited password sharing.',
    price: '$6.99',
    duration: 'For 1 Yearly',
    buttonText: 'Start your 30-Days trial',
    animationDuration: '700',
    features: [
      { label: 'No Password Limit', included: true },
      { label: 'Password Generator', included: true },
      { label: 'One (1) User Account', included: true },
      { label: 'Access 1 Type Devices', included: true },
      { label: 'Sharing With 1 Person', included: true },
      { label: 'Save & Autofill Password', included: true },
      { label: 'Login Within Password', included: true },
      { label: 'Strong Security Panel', included: true },
      { label: 'Dark Web Monitoring', included: true },
      { label: '1 Premium Account', included: true },
      { label: '1 GB File Storages', included: true },
      { label: 'Sharing Multiple People', included: true },
      { label: 'Access Of All Devices', included: true },
      { label: 'All Type Emergency Access', included: true },
      { label: 'Grouping & Sharing Folders', included: true },
      { label: 'User Management Security', included: true },
    ],
  },
];


const Pricing = () => {
  return (
    <>
      <div className="pricing8 sp" id="pricing">
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="heading8">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700">
                  <img src={main} alt="" /> <span className="text">Pricing Plan</span>
                </span>
                <h2 className="text-anime-style-3">Choose The Plan That Best Suits Your Needs</h2>
              </div>
            </Col>
          </Row>
          <Row>
            {pricingPlans.map((plan, i) => (
              <Col lg={4} md={6} key={i}>
                <div
                  className="pricing-box"
                  data-aos="fade-up"
                  data-aos-duration={plan.animationDuration}
                >
                  <p className="class">{plan.title}</p>
                  <p className="pera">{plan.description}</p>
                  <h2 className="price">
                    {plan.price} <span>/ {plan.duration}</span>
                  </h2>
                  <Link to="#" className="theme-btn11">
                    {plan.buttonText}
                  </Link>

                  <div className="pricing-list">
                    <ul>
                      {plan.features.map((feature, idx) => (
                        <li key={idx}>
                          <span className={feature.included ? 'check' : 'check2'}>
                            {feature.included ? <FaCheck /> : <FaXmark />}
                          </span>
                          {feature.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Pricing;
