'use client';

import { Container, Row, Col } from 'react-bootstrap';
import ContactForm from './ContactForm';

/**
 * Contact Section with form and contact information
 * Design: Split layout with form and details
 */
export default function ContactSection() {
  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'eddysgardenservices@gmail.com',
      link: 'mailto:eddysgardenservices@gmail.com',
    },
    {
      icon: '📞',
      title: 'Phone',
      value: '07706018168',
      link: 'tel:07706018168',
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Shepperton',
      link: null,
    },
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  return (
    <>
      <style jsx>{`
        .contact-link {
          color: var(--color-secondary);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .contact-link:hover {
          color: var(--color-primary);
        }
      `}</style>
      <section id="contact" className="bg-secondary-light">
        <Container>
          <Row className="mb-5 text-center">
            <Col>
              <h2 
                className="display-4 mb-3"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-secondary)'
                }}
              >
                Get In Touch
              </h2>
              <p className="lead text-secondary fs-5">
                Ready to transform your garden? Contact us today for a free quote
              </p>
            </Col>
          </Row>

          <Row className="g-5">
            {/* Contact Form */}
            <Col lg={7}>
              <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm">
                <h3 
                  className="h2 mb-4"
                  style={{ 
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-secondary)'
                  }}
                >
                  Request a Free Quote
                </h3>
                <ContactForm />
              </div>
            </Col>

            {/* Contact Information */}
            <Col lg={5}>
              <div className="h-100 d-flex flex-column">
                {/* Contact Details */}
                <div className="bg-white p-4 rounded-4 shadow-sm mb-4">
                  <h3 
                    className="h3 mb-4"
                    style={{ 
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-secondary)'
                    }}
                  >
                    Contact Information
                  </h3>
                  {contactInfo.map((info, index) => (
                    <div key={index} className="d-flex align-items-start mb-3">
                      <span 
                        className="me-3"
                        style={{ fontSize: '1.5rem' }}
                      >
                        {info.icon}
                      </span>
                      <div>
                        <p className="mb-1 fw-bold text-dark">{info.title}</p>
                        {info.link ? (
                          <a 
                            href={info.link}
                            className="contact-link"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="mb-0 text-secondary">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Business Hours */}
                <div className="bg-white p-4 rounded-4 shadow-sm">
                  <h3 
                    className="h3 mb-4"
                    style={{ 
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-secondary)'
                    }}
                  >
                    Business Hours
                  </h3>
                  {businessHours.map((schedule, index) => (
                    <div 
                      key={index} 
                      className="d-flex justify-content-between mb-2 pb-2"
                      style={{ 
                        borderBottom: index < businessHours.length - 1 ? '1px solid #eee' : 'none'
                      }}
                    >
                      <span className="fw-bold text-dark">{schedule.day}</span>
                      <span className="text-secondary">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}