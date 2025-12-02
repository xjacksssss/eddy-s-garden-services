'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Container, Row, Col, Modal } from 'react-bootstrap';

/**
 * Gallery Section showcasing past work
 * Design: Grid layout with lightbox functionality
 */
export default function GallerySection() {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1652493860110-355a5385ff15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Garden maintenance work 1',
      title: 'Lawn Care Excellence',
    },
    {
      src: 'https://images.unsplash.com/photo-1684013382301-072d990fa6f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwyfHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Garden maintenance work 2',
      title: 'Hedge Trimming',
    },
    {
      src: 'https://images.unsplash.com/photo-1602883870544-4fa7664c0d26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwzfHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Garden maintenance work 3',
      title: 'Garden Design',
    },
    {
      src: 'https://images.unsplash.com/photo-1581166418878-11f0dde922c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHw0fHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Garden maintenance work 4',
      title: 'Professional Tools',
    },
    {
      src: 'https://images.unsplash.com/photo-1673948803674-a3abc646066f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHw1fHxMYXduJTIwTW93aW5nJTIwdG9vbHMlMjBlcXVpcG1lbnR8ZW58MHwwfHx8MTc2NDY4NDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Garden maintenance work 5',
      title: 'Beautiful Gardens',
    },
    {
      src: 'https://images.unsplash.com/photo-1734303023481-7508b5c9f1ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxMYXduJTIwTW93aW5nJTIwcHJvZmVzc2lvbmFsJTIwd29ya3xlbnwwfDB8fHwxNzY0Njg0Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Garden maintenance work 6',
      title: 'Professional Service',
    },
  ];

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  return (
    <section id="gallery" className="bg-secondary-light">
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
              Our Work
            </h2>
            <p className="lead text-secondary fs-5">
              See the quality and care we bring to every garden
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {galleryImages.map((image, index) => (
            <Col key={index} sm={6} lg={4}>
              <div 
                className="position-relative overflow-hidden rounded-3 shadow-sm cursor-pointer"
                style={{ 
                  height: '300px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease'
                }}
                onClick={() => handleImageClick(image)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-fit-cover"
                />
                <div 
                  className="position-absolute bottom-0 start-0 w-100 p-3"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
                  }}
                >
                  <p className="text-white mb-0 fw-bold">
                    {image.title}
                  </p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Lightbox Modal */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        size="lg" 
        centered
      >
        <Modal.Body className="p-0">
          {selectedImage && (
            <div className="position-relative" style={{ height: '80vh' }}>
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-fit-contain"
              />
            </div>
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
}