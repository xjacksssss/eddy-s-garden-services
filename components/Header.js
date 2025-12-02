'use client';

import { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

/**
 * Header component with sticky navigation
 * Features: Transparent background on scroll, mobile-responsive menu
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    setExpanded(false);
  };

  return (
    <>
      <style jsx>{`
        .nav-link-custom {
          color: var(--color-text-primary);
          transition: color 0.3s ease;
        }
        .nav-link-custom:hover {
          color: var(--color-secondary);
        }
      `}</style>
      <Navbar
        expand="lg"
        fixed="top"
        expanded={expanded}
        onToggle={setExpanded}
        className={`transition-all ${
          scrolled ? 'bg-white shadow-sm' : 'bg-transparent'
        }`}
        style={{
          transition: 'all 0.3s ease',
          backdropFilter: scrolled ? 'none' : 'blur(10px)',
        }}
      >
        <Container>
          <Navbar.Brand 
            href="#home" 
            className="fw-bold"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: '1.8rem',
              color: 'var(--color-secondary)',
              letterSpacing: '1px'
            }}
          >
            Eddy's Garden Services
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              {navLinks.map((link) => (
                <Nav.Link
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="mx-2 fw-500 nav-link-custom"
                >
                  {link.label}
                </Nav.Link>
              ))}
              <Nav.Link
                href="tel:07706018168"
                className="btn btn-primary ms-lg-3 text-white"
                style={{ borderRadius: '0.5rem' }}
              >
                Call Now
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}