'use client';

import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';

/**
 * About Section with company information
 * Design: Split layout with image and text
 */
export default function AboutSection() {
  const features = [
    {
      icon: '✓',
      title: 'Experienced & Qualified',
      description: 'Our team consists of skilled and certified gardeners with over 10 years of expertise',
    },
    {
      icon: '✓',
      title: 'Reliable & Timely',
      description: 'We pride ourselves on punctuality and consistent service delivery',
    },
    {
      icon: '✓',
      title: 'Competitive Pricing',
      description: 'High-quality work at fair and transparent prices with no hidden fees',
    },
  ];

  return (
    <section id="about" className="bg-white">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <div className="position-relative">
              <Image
                src="https://images.unsplash.com/photo-1620388161972-bcd9ea525757?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxMYXduJTIwTW93aW5nJTIwdGVhbXxlbnwwfDB8fHwxNzY0Njg0Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Eddy's Garden Services team"
                width={600}
                height={500}
                className="rounded-4 shadow-lg w-100 h-auto"
                style={{ objectFit: 'cover' }}
              />
              <div 
                className="position-absolute bottom-0 end-0 bg-primary-light p-4 rounded-3 shadow-lg"
                style={{ 
                  transform: 'translate(-2rem, -2rem)',
                  maxWidth: '200px'
                }}
              >
                <h3 
                  className="display-4 fw-bold mb-0"
                  style={{ 
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-secondary)'
                  }}
                >
                  10+
                </h3>
                <p className="mb-0 fw-bold" style={{ color: 'var(--color-secondary)' }}>
                  Years Experience
                </p>
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <h2 
              className="display-4 mb-4"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-secondary)'
              }}
            >
              About Us
            </h2>
            <p className="lead mb-4">
              At Eddy's Garden Services, we take pride in our commitment to delivering exceptional garden maintenance solutions to homeowners and property managers in the Shepperton area.
            </p>
            <p className="text-secondary mb-4">
              With over a decade of experience, our team of skilled and certified gardeners ensures that your outdoor spaces are always well-maintained and looking their best. We combine traditional craftsmanship with modern techniques to deliver outstanding results.
            </p>

            <div className="mt-4">
              {features.map((feature, index) => (
                <div key={index} className="d-flex align-items-start mb-4">
                  <div 
                    className="me-3 d-flex align-items-center justify-content-center rounded-circle bg-primary-light"
                    style={{ 
                      width: '50px',
                      height: '50px',
                      minWidth: '50px',
                      fontSize: '1.5rem',
                      color: 'var(--color-secondary)',
                      fontWeight: 'bold'
                    }}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h4 
                      className="h5 mb-2"
                      style={{ 
                        fontFamily: 'var(--font-heading)',
                        color: 'var(--color-secondary)'
                      }}
                    >
                      {feature.title}
                    </h4>
                    <p className="text-secondary mb-0">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <a 
                href="#contact" 
                className="btn btn-primary btn-lg px-4 py-3"
              >
                Get Started Today
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}