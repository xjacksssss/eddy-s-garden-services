import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';

/**
 * Hero Section with background image and CTA
 * Design: Minimal style with generous spacing
 */
export default function HeroSection() {
  return (
    <section 
      id="home" 
      className="position-relative d-flex align-items-center"
      style={{ 
        minHeight: '100vh',
        paddingTop: '80px',
        overflow: 'hidden'
      }}
    >
      {/* Background Image */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ zIndex: -1 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1734303023481-7508b5c9f1ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxMYXduJTIwTW93aW5nJTIwcHJvZmVzc2lvbmFsJTIwd29ya3xlbnwwfDB8fHwxNzY0Njg0Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Professional lawn mowing services"
          fill
          priority
          className="object-fit-cover"
          style={{ filter: 'brightness(0.4)' }}
        />
      </div>

      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={10} xl={8}>
            <div className="fade-in-up">
              <h1 
                className="display-3 fw-bold text-white mb-4"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                  letterSpacing: '2px'
                }}
              >
                Exceptional Garden Maintenance in Shepperton
              </h1>
              <p 
                className="lead text-white mb-5 fs-4"
                style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
              >
                Over 10 years of experience providing reliable and high-quality gardening services
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <a 
                  href="#contact" 
                  className="btn btn-primary btn-lg px-5 py-3"
                >
                  Get a Free Quote
                </a>
                <a 
                  href="tel:07706018168" 
                  className="btn btn-outline-light btn-lg px-5 py-3"
                  style={{ 
                    borderWidth: '2px',
                    fontWeight: '500'
                  }}
                >
                  Call Us Today
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Decorative Wave */}
      <div 
        className="position-absolute bottom-0 start-0 w-100"
        style={{ 
          height: '100px',
          background: 'var(--color-bg-primary)',
          clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 100%)'
        }}
      />
    </section>
  );
}