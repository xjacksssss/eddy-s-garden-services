'use client';

import Image from 'next/image';
import { Container, Row, Col, Card } from 'react-bootstrap';

/**
 * Services Section showcasing all garden services
 * Design: Grid layout with cards
 */
export default function ServicesSection() {
  const services = [
    {
      title: 'Lawn Mowing',
      description: 'Professional lawn mowing services to keep your grass perfectly trimmed and healthy. We use high-quality equipment for a pristine finish every time.',
      icon: '🌱',
      image: 'https://images.unsplash.com/photo-1652493860110-355a5385ff15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Hedge Trimming',
      description: 'Expert hedge trimming and shaping services to maintain the beauty and structure of your hedges. Precision cutting for a neat, professional appearance.',
      icon: '✂️',
      image: 'https://images.unsplash.com/photo-1684013382301-072d990fa6f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwyfHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'General Gardening',
      description: 'Comprehensive garden maintenance including weeding, planting, pruning, and seasonal care. We handle all aspects of garden upkeep with expertise.',
      icon: '🌿',
      image: 'https://images.unsplash.com/photo-1673948803674-a3abc646066f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHw1fHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <section id="services" className="bg-secondary-light">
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
              Our Services
            </h2>
            <p className="lead text-secondary fs-5">
              Professional garden maintenance solutions tailored to your needs
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {services.map((service, index) => (
            <Col key={index} md={6} lg={4}>
              <Card className="h-100 border-0 shadow-sm">
                <div 
                  className="position-relative"
                  style={{ height: '250px' }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-fit-cover"
                  />
                  <div 
                    className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ 
                      backgroundColor: 'rgba(141, 48, 17, 0.7)',
                    }}
                  >
                    <span style={{ fontSize: '4rem' }}>{service.icon}</span>
                  </div>
                </div>
                <Card.Body className="p-4">
                  <Card.Title 
                    className="h3 mb-3"
                    style={{ 
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-secondary)'
                    }}
                  >
                    {service.title}
                  </Card.Title>
                  <Card.Text className="text-secondary">
                    {service.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-5 text-center">
          <Col>
            <a 
              href="#contact" 
              className="btn btn-primary btn-lg px-5 py-3"
            >
              Request a Quote
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}