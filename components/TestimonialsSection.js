'use client';

import { Carousel, Container, Row, Col, Card } from 'react-bootstrap';

/**
 * Testimonials Section with customer reviews
 * Design: Carousel layout
 */
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'Shepperton',
      rating: 5,
      text: 'Eddy\'s Garden Services transformed my overgrown garden into a beautiful outdoor space. Their attention to detail and professionalism is outstanding. Highly recommended!',
      service: 'General Gardening',
    },
    {
      name: 'Michael Thompson',
      location: 'Shepperton',
      rating: 5,
      text: 'I\'ve been using Eddy\'s services for lawn mowing for over a year now. They are always punctual, reliable, and do an excellent job. My lawn has never looked better!',
      service: 'Lawn Mowing',
    },
    {
      name: 'Emma Davies',
      location: 'Shepperton',
      rating: 5,
      text: 'The hedge trimming service was fantastic. Eddy and his team were professional, efficient, and left everything tidy. Great value for money and excellent results.',
      service: 'Hedge Trimming',
    },
  ];

  return (
    <section id="testimonials" className="bg-white">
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
              What Our Customers Say
            </h2>
            <p className="lead text-secondary fs-5">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={10}>
            <Carousel 
              indicators={true}
              controls={true}
              interval={5000}
              className="testimonial-carousel"
            >
              {testimonials.map((testimonial, index) => (
                <Carousel.Item key={index}>
                  <Card className="border-0 shadow-lg mx-auto" style={{ maxWidth: '800px' }}>
                    <Card.Body className="p-5 text-center">
                      {/* Star Rating */}
                      <div className="mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span 
                            key={i} 
                            style={{ 
                              color: 'var(--color-accent)',
                              fontSize: '1.5rem'
                            }}
                          >
                            ★
                          </span>
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p 
                        className="lead mb-4 fst-italic"
                        style={{ 
                          fontSize: '1.25rem',
                          lineHeight: '1.8'
                        }}
                      >
                        "{testimonial.text}"
                      </p>

                      {/* Customer Info */}
                      <div>
                        <h4 
                          className="mb-1"
                          style={{ 
                            fontFamily: 'var(--font-heading)',
                            color: 'var(--color-secondary)'
                          }}
                        >
                          {testimonial.name}
                        </h4>
                        <p className="text-secondary mb-1">
                          {testimonial.location}
                        </p>
                        <p 
                          className="small mb-0"
                          style={{ color: 'var(--color-accent)' }}
                        >
                          {testimonial.service}
                        </p>
                      </div>
                    </Card.Body>
                  </Card>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>

        {/* Trust Indicators */}
        <Row className="mt-5 text-center g-4">
          <Col md={4}>
            <div className="p-4">
              <h3 
                className="display-4 fw-bold mb-2"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-secondary)'
                }}
              >
                10+
              </h3>
              <p className="text-secondary mb-0">Years of Experience</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4">
              <h3 
                className="display-4 fw-bold mb-2"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-secondary)'
                }}
              >
                500+
              </h3>
              <p className="text-secondary mb-0">Happy Customers</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4">
              <h3 
                className="display-4 fw-bold mb-2"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-secondary)'
                }}
              >
                100%
              </h3>
              <p className="text-secondary mb-0">Satisfaction Guaranteed</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}