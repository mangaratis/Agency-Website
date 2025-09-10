// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Handle form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            if (!data.name || !data.phone || !data.email || !data.service) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Phone validation (basic)
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(data.phone.replace(/\D/g, ''))) {
                alert('Please enter a valid phone number.');
                return;
            }
            
            // Submit button loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual endpoint)
            setTimeout(() => {
                alert('Thank you! We\'ll contact you within 24 hours to schedule your free audit.');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
            
            // In a real implementation, you would send data to your backend:
            // fetch('/submit-form', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(data)
            // })
            // .then(response => response.json())
            // .then(result => {
            //     if (result.success) {
            //         alert('Thank you! We\'ll contact you within 24 hours.');
            //         this.reset();
            //     } else {
            //         alert('Sorry, there was an error. Please try again.');
            //     }
            //     submitBtn.textContent = originalText;
            //     submitBtn.disabled = false;
            // })
            // .catch(error => {
            //     console.error('Error:', error);
            //     alert('Sorry, there was an error. Please try again.');
            //     submitBtn.textContent = originalText;
            //     submitBtn.disabled = false;
            // });
        });
    }
    
    // Smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80; // Account for sticky header
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // CTA button click tracking (for analytics)
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            const section = this.closest('section')?.className || 'unknown';
            
            // Track button clicks (replace with your analytics)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'cta_click', {
                    'button_text': buttonText,
                    'section': section
                });
            }
            
            console.log('CTA clicked:', buttonText, 'in section:', section);
        });
    });
    
    // Phone number click tracking
    document.querySelectorAll('a[href^="tel:"]').forEach(phoneLink => {
        phoneLink.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_click', {
                    'phone_number': this.getAttribute('href')
                });
            }
            
            console.log('Phone number clicked:', this.getAttribute('href'));
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    document.querySelectorAll('.service-card, .review-card, .pricing-card, .faq-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Sticky header background opacity on scroll
    const stickyHeader = document.querySelector('.sticky-header');
    if (stickyHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                stickyHeader.style.background = 'rgba(255, 255, 255, 0.98)';
                stickyHeader.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            } else {
                stickyHeader.style.background = 'rgba(255, 255, 255, 0.95)';
                stickyHeader.style.boxShadow = 'none';
            }
        });
    }
    
    // FAQ toggle functionality (if you want to make them expandable)
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('h4');
        if (question) {
            question.style.cursor = 'pointer';
            question.addEventListener('click', function() {
                const answer = item.querySelector('p');
                if (answer.style.display === 'none') {
                    answer.style.display = 'block';
                    question.textContent += ' ▼';
                } else {
                    answer.style.display = 'none';
                    question.textContent = question.textContent.replace(' ▼', '');
                }
            });
        }
    });
    
    // Auto-format phone number input
    const phoneInput = document.querySelector('input[name="phone"]');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
            }
            e.target.value = value;
        });
    }
    
    // Simple lazy loading for images (if you add images later)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Page load performance tracking
window.addEventListener('load', function() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_load_time', {
            'value': Math.round(performance.now())
        });
    }
    
    console.log('Page loaded in:', Math.round(performance.now()), 'ms');
});

// Exit intent popup (optional - uncomment if you want to use it)
/*
let exitIntentShown = false;

document.addEventListener('mouseleave', function(e) {
    if (e.clientY <= 0 && !exitIntentShown) {
        exitIntentShown = true;
        
        // Show exit intent offer
        if (confirm('Wait! Before you go, would you like to schedule a FREE 15-minute audit to see how we can get you more calls?')) {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        }
    }
});
*/