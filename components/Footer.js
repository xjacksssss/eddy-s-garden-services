'use client';

import { Container, Row, Col } from 'react-bootstrap';

/**
 * Footer component with company info, links, and social media
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/179LsrEYBh/',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/eddysgardenservices?igsh=bHBkbGV5ZGQ0aGhn',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      <style jsx>{`
        .footer-link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: var(--color-primary);
        }
        .social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .social-link:hover {
          background-color: var(--color-primary);
          color: var(--color-secondary);
          transform: translateY(-3px);
        }
      `}</style>
      <footer 
        className="text-white py-5"
        style={{ 
          backgroundColor: 'var(--color-secondary)',
        }}
      >
        <Container>
          <Row className="g-4">
            {/* Company Info */}
            <Col lg={4}>
              <h3 
                className="h2 mb-3"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '1px'
                }}
              >
                Eddy's Garden Services
              </h3>
              <p className="mb-3 opacity-75">
                Professional garden maintenance services in Shepperton with over 10 years of experience. Your trusted partner for all gardening needs.
              </p>
              <div className="d-flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </Col>

            {/* Quick Links */}
            <Col lg={4}>
              <h4 
                className="h4 mb-3"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '1px'
                }}
              >
                Quick Links
              </h4>
              <ul className="list-unstyled">
                {quickLinks.map((link) => (
                  <li key={link.href} className="mb-2">
                    <a
                      href={link.href}
                      className="footer-link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>

            {/* Contact Info */}
            <Col lg={4}>
              <h4 
                className="h4 mb-3"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '1px'
                }}
              >
                Contact Us
              </h4>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a 
                    href="tel:07706018168"
                    className="footer-link"
                  >
                    📞 07706018168
                  </a>
                </li>
                <li className="mb-2">
                  <a 
                    href="mailto:eddysgardenservices@gmail.com"
                    className="footer-link"
                  >
                    📧 eddysgardenservices@gmail.com
                  </a>
                </li>
                <li className="mb-2 opacity-75">
                  📍 Shepperton
                </li>
              </ul>
            </Col>
          </Row>

          <hr className="my-4 opacity-25" />

          {/* Copyright */}
          <Row>
            <Col className="text-center">
              <p className="mb-0 opacity-75">
                © {currentYear} Eddy's Garden Services. All rights reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
}