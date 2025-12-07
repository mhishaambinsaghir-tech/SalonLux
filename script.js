// ===================================
// SALONLUX - INTERACTIVE FEATURES
// All JavaScript functionality
// ===================================

// ==================
// UTILITY FUNCTIONS
// ==================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================
// HEADER / NAVBAR
// ==================

const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky header on scroll
window.addEventListener('scroll', debounce(() => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, 10));

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Active section highlighting
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', debounce(highlightActiveSection, 10));

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scroll for all anchor links (including buttons)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const targetSection = document.querySelector(href);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================
// HERO SLIDER
// ==================

const heroSlides = document.querySelectorAll('.hero-slide');
const sliderPrevBtn = document.querySelector('.slider-controls .prev');
const sliderNextBtn = document.querySelector('.slider-controls .next');
const sliderIndicators = document.querySelectorAll('.slider-indicators .indicator');

let currentSlide = 0;
const slideCount = heroSlides.length;
let slideInterval;

// Show specific slide
function showSlide(index) {
    // Remove active class from all slides and indicators
    heroSlides.forEach(slide => slide.classList.remove('active'));
    sliderIndicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Add active class to current slide and indicator
    heroSlides[index].classList.add('active');
    sliderIndicators[index].classList.add('active');
}

// Next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    showSlide(currentSlide);
}

// Previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    showSlide(currentSlide);
}

// Start auto-sliding
function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// Stop auto-sliding
function stopSlideshow() {
    clearInterval(slideInterval);
}

// Event listeners for slider controls
sliderNextBtn.addEventListener('click', () => {
    stopSlideshow();
    nextSlide();
    startSlideshow();
});

sliderPrevBtn.addEventListener('click', () => {
    stopSlideshow();
    prevSlide();
    startSlideshow();
});

// Event listeners for slider indicators
sliderIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        stopSlideshow();
        currentSlide = index;
        showSlide(currentSlide);
        startSlideshow();
    });
});

// Start the slideshow
startSlideshow();

// Pause slideshow on hover
const heroSection = document.querySelector('.hero');
heroSection.addEventListener('mouseenter', stopSlideshow);
heroSection.addEventListener('mouseleave', startSlideshow);

// ==================
// GALLERY LIGHTBOX
// ==================

const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');
const modalPrev = document.querySelector('.modal-prev');
const modalNext = document.querySelector('.modal-next');

let currentImageIndex = 0;
const galleryImages = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').src,
    alt: item.querySelector('img').alt
}));

// Open modal with clicked image
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openModal();
    });
});

// Open modal
function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateModalImage();
}

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Update modal image
function updateModalImage() {
    const image = galleryImages[currentImageIndex];
    modalImage.src = image.src;
    modalImage.alt = image.alt;
}

// Next image in modal
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateModalImage();
}

// Previous image in modal
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateModalImage();
}

// Event listeners for modal controls
modalClose.addEventListener('click', closeModal);
modalNext.addEventListener('click', nextImage);
modalPrev.addEventListener('click', prevImage);

// Close modal when clicking outside image
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// ==================
// TESTIMONIALS CAROUSEL
// ==================

const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialPrevBtn = document.querySelector('.testimonial-controls .prev');
const testimonialNextBtn = document.querySelector('.testimonial-controls .next');
const testimonialDots = document.querySelectorAll('.testimonial-indicators .dot');

let currentTestimonial = 0;
const testimonialCount = testimonialCards.length;
let testimonialInterval;

// Show specific testimonial
function showTestimonial(index) {
    // Remove active class from all cards and dots
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialDots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current card and dot
    testimonialCards[index].classList.add('active');
    testimonialDots[index].classList.add('active');
}

// Next testimonial
function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCount;
    showTestimonial(currentTestimonial);
}

// Previous testimonial
function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCount) % testimonialCount;
    showTestimonial(currentTestimonial);
}

// Start auto-sliding testimonials
function startTestimonialSlideshow() {
    testimonialInterval = setInterval(nextTestimonial, 6000); // Change every 6 seconds
}

// Stop auto-sliding testimonials
function stopTestimonialSlideshow() {
    clearInterval(testimonialInterval);
}

// Event listeners for testimonial controls
testimonialNextBtn.addEventListener('click', () => {
    stopTestimonialSlideshow();
    nextTestimonial();
    startTestimonialSlideshow();
});

testimonialPrevBtn.addEventListener('click', () => {
    stopTestimonialSlideshow();
    prevTestimonial();
    startTestimonialSlideshow();
});

// Event listeners for testimonial dots
testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        stopTestimonialSlideshow();
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
        startTestimonialSlideshow();
    });
});

// Start testimonial slideshow
startTestimonialSlideshow();

// Pause testimonial slideshow on hover
const testimonialsSection = document.querySelector('.testimonials-slider');
testimonialsSection.addEventListener('mouseenter', stopTestimonialSlideshow);
testimonialsSection.addEventListener('mouseleave', startTestimonialSlideshow);

// ==================
// CONTACT FORM VALIDATION
// ==================

const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

// Form field selectors
const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const phoneField = document.getElementById('phone');
const serviceField = document.getElementById('service');
const dateField = document.getElementById('date');

// Error message selectors
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const serviceError = document.getElementById('serviceError');
const dateError = document.getElementById('dateError');

// Validation functions
function validateName() {
    const name = nameField.value.trim();
    if (name === '') {
        nameError.textContent = 'Name is required';
        return false;
    }
    if (name.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        return false;
    }
    nameError.textContent = '';
    return true;
}

function validateEmail() {
    const email = emailField.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailError.textContent = 'Email is required';
        return false;
    }
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        return false;
    }
    emailError.textContent = '';
    return true;
}

function validatePhone() {
    const phone = phoneField.value.trim();
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    
    if (phone === '') {
        phoneError.textContent = 'Phone number is required';
        return false;
    }
    if (phone.length < 10) {
        phoneError.textContent = 'Please enter a valid phone number';
        return false;
    }
    if (!phoneRegex.test(phone)) {
        phoneError.textContent = 'Phone number can only contain numbers, spaces, and ()+-';
        return false;
    }
    phoneError.textContent = '';
    return true;
}

function validateService() {
    const service = serviceField.value;
    if (service === '') {
        serviceError.textContent = 'Please select a service';
        return false;
    }
    serviceError.textContent = '';
    return true;
}

function validateDate() {
    const date = dateField.value;
    if (date === '') {
        dateError.textContent = 'Please select a preferred date';
        return false;
    }
    
    // Check if date is in the future
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        dateError.textContent = 'Please select a future date';
        return false;
    }
    
    dateError.textContent = '';
    return true;
}

// Real-time validation
nameField.addEventListener('blur', validateName);
emailField.addEventListener('blur', validateEmail);
phoneField.addEventListener('blur', validatePhone);
serviceField.addEventListener('blur', validateService);
dateField.addEventListener('blur', validateDate);

// Form submission
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isServiceValid = validateService();
    const isDateValid = validateDate();
    
    // If all fields are valid
    if (isNameValid && isEmailValid && isPhoneValid && isServiceValid && isDateValid) {
        // In a real application, you would send the form data to a server
        // For this demo, we'll just show a success message
        
        // Hide the form
        bookingForm.style.display = 'none';
        
        // Show success message
        formSuccess.classList.add('show');
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Reset form after a delay (optional)
        setTimeout(() => {
            bookingForm.reset();
            bookingForm.style.display = 'block';
            formSuccess.classList.remove('show');
        }, 5000);
        
        // Example: Send to Formspree (uncomment and add your Formspree endpoint)
        // const formData = new FormData(bookingForm);
        // fetch('https://formspree.io/f/YOUR_FORM_ID', {
        //     method: 'POST',
        //     body: formData,
        //     headers: {
        //         'Accept': 'application/json'
        //     }
        // })
        // .then(response => {
        //     if (response.ok) {
        //         formSuccess.classList.add('show');
        //         bookingForm.reset();
        //     }
        // })
        // .catch(error => {
        //     console.error('Error:', error);
        // });
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// ==================
// SCROLL ANIMATIONS
// ==================

const animatedElements = document.querySelectorAll('.animate-on-scroll');

// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all animated elements
animatedElements.forEach(element => {
    observer.observe(element);
});

// ==================
// SCROLL TO TOP BUTTON
// ==================

const scrollTopBtn = document.getElementById('scrollTop');

// Show/hide scroll to top button
window.addEventListener('scroll', debounce(() => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}, 10));

// Scroll to top on click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================
// LOADING OPTIMIZATION
// ==================

// Lazy load images (for better performance with many images)
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==================
// PREVENT LAYOUT SHIFT
// ==================

// Set minimum date for date picker to today
const today = new Date().toISOString().split('T')[0];
dateField.setAttribute('min', today);

// ==================
// ACCESSIBILITY ENHANCEMENTS
// ==================

// Add focus visible class for better keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Trap focus in mobile menu when open
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    });
}

// Apply focus trap to mobile nav when active
const navElement = document.getElementById('nav');
if (navElement) {
    trapFocus(navElement);
}

// ==================
// CONSOLE MESSAGE
// ==================

console.log('%c✨ Welcome to SalonLux ✨', 
    'font-size: 20px; font-weight: bold; color: #E8B4B8; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);');
console.log('%cExperience luxury and elegance at its finest!', 
    'font-size: 14px; color: #6B6158; font-style: italic;');

// ==================
// INITIALIZATION
// ==================

// Initialize on page load
window.addEventListener('load', () => {
    // Trigger initial active section highlighting
    highlightActiveSection();
    
    // Ensure hero slider is showing first slide
    showSlide(0);
    
    // Ensure testimonial carousel is showing first testimonial
    showTestimonial(0);
    
    console.log('✅ SalonLux website initialized successfully!');
});
