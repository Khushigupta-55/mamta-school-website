/* ============================================
   Contact Page JavaScript - Vanilla JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  const contactForm = document.getElementById('contactForm');
  const newsletterForm = document.getElementById('newsletterForm');

  // ============================================
  // Contact Form Validation & Submission
  // ============================================
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form fields
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');

      // Validation flags
      let isValid = true;
      let errorMessage = '';

      // Validate Name
      if (!name || name.value.trim() === '') {
        isValid = false;
        errorMessage += 'Please enter your full name.\n';
        if (name) name.style.borderColor = '#dc3545';
      } else if (name) {
        name.style.borderColor = '';
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || email.value.trim() === '') {
        isValid = false;
        errorMessage += 'Please enter your email address.\n';
        if (email) email.style.borderColor = '#dc3545';
      } else if (!emailPattern.test(email.value.trim())) {
        isValid = false;
        errorMessage += 'Please enter a valid email address.\n';
        if (email) email.style.borderColor = '#dc3545';
      } else if (email) {
        email.style.borderColor = '';
      }

      // Validate Subject
      if (!subject || subject.value.trim() === '') {
        isValid = false;
        errorMessage += 'Please enter a subject.\n';
        if (subject) subject.style.borderColor = '#dc3545';
      } else if (subject) {
        subject.style.borderColor = '';
      }

      // Validate Message
      if (!message || message.value.trim() === '') {
        isValid = false;
        errorMessage += 'Please enter your message.\n';
        if (message) message.style.borderColor = '#dc3545';
      } else if (message.value.trim().length < 10) {
        isValid = false;
        errorMessage += 'Message must be at least 10 characters.\n';
        if (message) message.style.borderColor = '#dc3545';
      } else if (message) {
        message.style.borderColor = '';
      }

      // If validation fails, show error and stop
      if (!isValid) {
        alert('Please fix the following errors:\n\n' + errorMessage);
        return;
      }

      // If validation passes, show success message
      alert('Thank you for your message! We will get back to you soon.');
      
      // Reset form
      contactForm.reset();
      
      // Reset border colors
      [name, email, subject, message].forEach(function(field) {
        if (field) field.style.borderColor = '';
      });
    });

    // Real-time validation on input
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(function(input) {
      input.addEventListener('input', function() {
        if (this.value.trim() !== '') {
          this.style.borderColor = '';
        }
      });
      
      input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && this.value.trim() === '') {
          this.style.borderColor = '#dc3545';
        } else if (this.type === 'email' && this.value.trim() !== '') {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(this.value.trim())) {
            this.style.borderColor = '#dc3545';
          } else {
            this.style.borderColor = '';
          }
        } else {
          this.style.borderColor = '';
        }
      });
    });
  }

  // ============================================
  // Newsletter Form
  // ============================================
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput ? emailInput.value.trim() : '';
      
      // Validate email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === '') {
        alert('Please enter your email address.');
        if (emailInput) emailInput.style.borderColor = '#dc3545';
        return;
      } else if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        if (emailInput) emailInput.style.borderColor = '#dc3545';
        return;
      }
      
      // Success
      alert('Thank you for subscribing to our newsletter!');
      if (emailInput) {
        emailInput.value = '';
        emailInput.style.borderColor = '';
      }
    });
    
    // Real-time validation for newsletter
    const newsletterInput = newsletterForm.querySelector('input[type="email"]');
    if (newsletterInput) {
      newsletterInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
          this.style.borderColor = '';
        }
      });
      
      newsletterInput.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(this.value.trim())) {
            this.style.borderColor = '#dc3545';
          } else {
            this.style.borderColor = '';
          }
        }
      });
    }
  }

  // ============================================
  // Google Map Placeholder - Optional loading
  // ============================================
  const mapIframe = document.querySelector('.map-wrapper iframe');
  if (mapIframe) {
    // Lazy load map iframe
    const mapWrapper = mapIframe.closest('.map-wrapper');
    if (mapWrapper && 'IntersectionObserver' in window) {
      const mapObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            const iframe = entry.target.querySelector('iframe');
            if (iframe) {
              const src = iframe.getAttribute('data-src');
              if (src) {
                iframe.src = src;
              }
            }
            mapObserver.unobserve(entry.target);
          }
        });
      }, {
        rootMargin: '100px 0px'
      });
      
      mapObserver.observe(mapWrapper);
    }
  }

  // ============================================
  // Console info
  // ============================================
  console.log('📞 Contact page initialized');
  if (contactForm) console.log('📝 Contact form ready');
  if (newsletterForm) console.log('📧 Newsletter form ready');

}); // End DOMContentLoaded