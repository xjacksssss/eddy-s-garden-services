'use client';

import { useState } from 'react';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';

/**
 * Contact Form Component with client-side validation
 * Submits to API route for email delivery via SMTP
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  const services = ['Lawn Mowing', 'Hedge Trimming', 'General Gardening', 'Other'];

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Validate form
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setLoading(true);
    setAlert({ show: false, type: '', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setAlert({
          show: true,
          type: 'success',
          message: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.',
        });
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });
        setValidated(false);
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      setAlert({
        show: true,
        type: 'danger',
        message: error.message || 'Failed to send message. Please try again or call us directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {alert.show && (
        <Alert 
          variant={alert.type} 
          onClose={() => setAlert({ show: false, type: '', message: '' })}
          dismissible
          className="mb-4"
        >
          {alert.message}
        </Alert>
      )}

      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        {/* Name Field */}
        <Form.Group className="mb-3" controlId="formName">
          <Form.Label className="fw-bold">Full Name *</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="py-2"
          />
          <Form.Control.Feedback type="invalid">
            Please provide your name.
          </Form.Control.Feedback>
        </Form.Group>

        {/* Email Field */}
        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label className="fw-bold">Email Address *</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            required
            className="py-2"
          />
          <Form.Control.Feedback type="invalid">
            Please provide a valid email address.
          </Form.Control.Feedback>
        </Form.Group>

        {/* Phone Field */}
        <Form.Group className="mb-3" controlId="formPhone">
          <Form.Label className="fw-bold">Phone Number *</Form.Label>
          <Form.Control
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="07700 000000"
            required
            pattern="[0-9\s\-\+\(\)]+"
            className="py-2"
          />
          <Form.Control.Feedback type="invalid">
            Please provide a valid phone number.
          </Form.Control.Feedback>
        </Form.Group>

        {/* Service Field */}
        <Form.Group className="mb-3" controlId="formService">
          <Form.Label className="fw-bold">Service Needed *</Form.Label>
          <Form.Select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="py-2"
          >
            <option value="">Select a service...</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            Please select a service.
          </Form.Control.Feedback>
        </Form.Group>

        {/* Message Field */}
        <Form.Group className="mb-4" controlId="formMessage">
          <Form.Label className="fw-bold">Message *</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your garden and what you need help with..."
            required
            className="py-2"
          />
          <Form.Control.Feedback type="invalid">
            Please provide a message.
          </Form.Control.Feedback>
        </Form.Group>

        {/* Submit Button */}
        <Button
          variant="primary"
          type="submit"
          disabled={loading}
          className="w-100 py-3 fw-bold"
          style={{ 
            fontSize: '1.1rem',
            letterSpacing: '1px'
          }}
        >
          {loading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
                className="me-2"
              />
              Sending...
            </>
          ) : (
            'Send Message'
          )}
        </Button>
      </Form>
    </>
  );
}