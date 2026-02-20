// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========================================
    // GSAP REGISTRATION
    // ========================================
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // ========================================
    // PRELOADER
    // ========================================
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 2500);
    }

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ========================================
    // SMOOTH SCROLLING
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: target,
                        offsetY: 80
                    },
                    ease: "power4.inOut"
                });
            }
        });
    });

    // ========================================
    // STATS COUNTER ANIMATION
    // ========================================
    const stats = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-target'));
                let currentValue = 0;
                
                const increment = targetValue / 50;
                
                const updateCounter = () => {
                    if (currentValue < targetValue) {
                        currentValue += increment;
                        target.textContent = Math.ceil(currentValue);
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.textContent = targetValue;
                    }
                };
                
                updateCounter();
                statsObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));

    // ========================================
    // HERO ANIMATIONS
    // ========================================
    const heroTl = gsap.timeline();
    
    heroTl.from('.hero-badge', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)"
    })
    .from('.hero-title-line', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
    }, "-=0.5")
    .from('.hero-title-green', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    }, "-=0.8")
    .from('.hero-title-yellow', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    }, "-=0.8")
    .from('.hero-description', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    }, "-=0.5")
    .from('.hero-buttons', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)"
    }, "-=0.5")
    .from('.hero-stats', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    }, "-=0.3");

    // ========================================
    // SPLINE BACKGROUND SETUP
    // ========================================
    const splineViewer = document.querySelector('spline-viewer');
    if (splineViewer) {
        splineViewer.addEventListener('load', () => {
            console.log('Spline background loaded');
            gsap.to(splineViewer, {
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                },
                scale: 1.1,
                opacity: 0.8,
                ease: 'none'
            });
        });
    }

    // ========================================
    // SECTION ANIMATIONS
    // ========================================
    gsap.utils.toArray('.section').forEach((section, i) => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'top 20%',
                toggleActions: 'play none none reverse'
            },
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: 'power4.out'
        });
    });

    // Feature items stagger
    gsap.from('.feature-item', {
        scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%'
        },
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    });

    // Talent items stagger
    gsap.from('.talent-item', {
        scrollTrigger: {
            trigger: '.talent-list',
            start: 'top 80%'
        },
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    });

    // Skill cards stagger with rotation
    gsap.from('.skill-card', {
        scrollTrigger: {
            trigger: '#softskills .row',
            start: 'top 80%'
        },
        scale: 0.8,
        rotation: 5,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        transformOrigin: 'center center'
    });

    // Benefit cards stagger
    gsap.from('.benefit-card', {
        scrollTrigger: {
            trigger: '#benefits .row',
            start: 'top 80%'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out'
    });

    // Why grid items stagger
    gsap.from('.why-grid-item', {
        scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 80%'
        },
        scale: 0.5,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });

    // ========================================
    // PARALLAX EFFECTS
    // ========================================
    gsap.utils.toArray('.floating-card').forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: '.image-wrapper',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: i % 2 === 0 ? 100 : -100,
            x: i % 2 === 0 ? 50 : -50,
            rotation: i % 2 === 0 ? 10 : -10,
            ease: 'none'
        });
    });

    // ========================================
    // TESTIMONIAL SLIDER
    // ========================================
    class TestimonialSlider {
        constructor() {
            this.track = document.querySelector('.testimonial-track');
            this.cards = document.querySelectorAll('.testimonial-card');
            this.prevBtn = document.querySelector('.slider-prev');
            this.nextBtn = document.querySelector('.slider-next');
            this.dotsContainer = document.querySelector('.slider-dots');
            this.currentIndex = 0;
            this.cardsPerView = window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1;
            this.totalSlides = Math.ceil(this.cards.length / this.cardsPerView);
            
            this.init();
        }
        
        init() {
            this.createDots();
            this.updateSlider();
            this.addEventListeners();
            this.startAutoPlay();
        }
        
        createDots() {
            this.dotsContainer.innerHTML = '';
            for (let i = 0; i < this.totalSlides; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                dot.addEventListener('click', () => this.goToSlide(i));
                this.dotsContainer.appendChild(dot);
            }
            this.updateDots();
        }
        
        updateSlider() {
            const slideWidth = 100 / this.cardsPerView;
            this.track.style.transform = `translateX(-${this.currentIndex * slideWidth}%)`;
            this.updateDots();
        }
        
        updateDots() {
            const dots = document.querySelectorAll('.dot');
            const activeDotIndex = Math.floor(this.currentIndex / this.cardsPerView);
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === activeDotIndex);
            });
        }
        
        goToSlide(index) {
            this.currentIndex = index * this.cardsPerView;
            if (this.currentIndex >= this.cards.length) {
                this.currentIndex = 0;
            }
            this.updateSlider();
        }
        
        nextSlide() {
            const maxIndex = this.cards.length - this.cardsPerView;
            if (this.currentIndex < maxIndex) {
                this.currentIndex++;
            } else {
                this.currentIndex = 0;
            }
            this.updateSlider();
        }
        
        prevSlide() {
            const maxIndex = this.cards.length - this.cardsPerView;
            if (this.currentIndex > 0) {
                this.currentIndex--;
            } else {
                this.currentIndex = maxIndex;
            }
            this.updateSlider();
        }
        
        addEventListeners() {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
            this.nextBtn.addEventListener('click', () => this.nextSlide());
            
            window.addEventListener('resize', () => {
                this.cardsPerView = window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1;
                this.totalSlides = Math.ceil(this.cards.length / this.cardsPerView);
                this.currentIndex = Math.min(this.currentIndex, this.cards.length - this.cardsPerView);
                this.createDots();
                this.updateSlider();
            });
        }
        
        startAutoPlay() {
            setInterval(() => this.nextSlide(), 5000);
        }
    }

    if (document.querySelector('.testimonial-track')) {
        new TestimonialSlider();
    }

    // ========================================
    // FORM HANDLING
    // ========================================
    const enrollmentForm = document.getElementById('enrollmentForm');
    
    if (enrollmentForm) {
        enrollmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const inputs = this.querySelectorAll('[required]');
            
            inputs.forEach(input => {
                if (!input.value) {
                    isValid = false;
                    input.style.borderColor = 'red';
                    
                    gsap.to(input, {
                        x: [-10, 10, -10, 10, 0],
                        duration: 0.5,
                        ease: 'power4.out'
                    });
                    
                    setTimeout(() => {
                        input.style.borderColor = '';
                    }, 2000);
                } else {
                    input.style.borderColor = 'var(--green)';
                }
            });
            
            if (isValid) {
                const btn = this.querySelector('.btn-submit');
                const originalText = btn.innerHTML;
                
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                btn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> Success!';
                    btn.style.background = 'var(--green)';
                    
                    this.reset();
                    
                    // Show success message
                    const footer = document.querySelector('.enroll-footer span');
                    const originalFooterText = footer.textContent;
                    footer.textContent = '✓ Application submitted successfully!';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                        btn.style.background = '';
                        footer.textContent = originalFooterText;
                    }, 3000);
                    
                    // Reset border colors
                    inputs.forEach(input => {
                        input.style.borderColor = '';
                    });
                    
                }, 2000);
            }
        });
        
        // Input focus effects
        document.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('focus', () => {
                gsap.to(input, {
                    scale: 1.02,
                    duration: 0.3,
                    ease: 'power4.out'
                });
            });
            
            input.addEventListener('blur', () => {
                gsap.to(input, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power4.out'
                });
            });
        });
    }

    // ========================================
    // BACK TO TOP
    // ========================================
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        gsap.to(window, {
            duration: 1.5,
            scrollTo: 0,
            ease: 'power4.inOut'
        });
    });

    // ========================================
    // CARD HOVER ANIMATIONS
    // ========================================
    document.querySelectorAll('.skill-card, .benefit-card, .why-grid-item, .feature-item, .talent-item, .tip-item').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.05,
                y: -10,
                duration: 0.3,
                ease: 'back.out(1.7)'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                y: 0,
                duration: 0.3,
                ease: 'power4.out'
            });
        });
    });

    // ========================================
    // LAZY LOAD IMAGES
    // ========================================
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('fade-in');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));

    // ========================================
    // TEXT REVEAL ANIMATION
    // ========================================
    const revealText = document.querySelectorAll('.section-title, .section-text');
    
    revealText.forEach(text => {
        ScrollTrigger.create({
            trigger: text,
            start: 'top 80%',
            onEnter: () => {
                gsap.from(text, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power4.out'
                });
            }
        });
    });

    // ========================================
    // MOUSE MOVE PARALLAX
    // ========================================
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        gsap.to('.floating-card', {
            x: moveX,
            y: moveY,
            duration: 1,
            ease: 'power4.out',
            overwrite: true
        });
    });

    // ========================================
    // SCROLL DIRECTION DETECTION
    // ========================================
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop) {
            document.body.classList.add('scrolling-down');
            document.body.classList.remove('scrolling-up');
        } else {
            document.body.classList.add('scrolling-up');
            document.body.classList.remove('scrolling-down');
        }
        
        lastScrollTop = scrollTop;
    });

    // ========================================
    // INITIALIZATION COMPLETE
    // ========================================
    console.log('Famous Recruiter - Premium Landing Page Loaded Successfully');
});



// ========================================
// FAQ SECTION - PROPER ACCORDION FUNCTIONALITY
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========================================
    // FAQ ACCORDION - FIXED OPEN/CLOSE FUNCTIONALITY
    // ========================================
    
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Initialize all FAQs
    function initFaqs() {
        faqItems.forEach((item, index) => {
            // Set initial state - all closed
            item.classList.remove('active');
            
            // Get elements
            const question = item.querySelector('.faq-question');
            const toggleIcon = item.querySelector('.faq-toggle i');
            const answer = item.querySelector('.faq-answer');
            
            // Store initial max-height
            if (answer) {
                answer.style.maxHeight = '0';
            }
            
            // Set toggle icon to plus
            if (toggleIcon) {
                toggleIcon.className = 'fas fa-plus';
            }
            
            // Add click event listener
            if (question) {
                // Remove any existing listeners
                question.removeEventListener('click', toggleFaq);
                // Add new listener
                question.addEventListener('click', toggleFaq);
                
                // Accessibility attributes
                question.setAttribute('tabindex', '0');
                question.setAttribute('role', 'button');
                question.setAttribute('aria-expanded', 'false');
            }
            
            // Add keyboard support
            if (question) {
                question.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFaq.call(this, e);
                    }
                });
            }
        });
    }
    
    // Toggle FAQ function
    function toggleFaq(event) {
        // Get the FAQ item
        const faqItem = this.closest('.faq-item');
        if (!faqItem) return;
        
        const isActive = faqItem.classList.contains('active');
        const toggleIcon = faqItem.querySelector('.faq-toggle i');
        const answer = faqItem.querySelector('.faq-answer');
        
        // If you want to allow multiple FAQs open at once, remove this section
        // For single open FAQ at a time, uncomment below:
        /*
        // Close all other FAQs
        faqItems.forEach(otherItem => {
            if (otherItem !== faqItem && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
                const otherIcon = otherItem.querySelector('.faq-toggle i');
                if (otherIcon) {
                    otherIcon.className = 'fas fa-plus';
                }
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherAnswer) {
                    otherAnswer.style.maxHeight = '0';
                }
                otherItem.setAttribute('aria-expanded', 'false');
            }
        });
        */
        
        // Toggle current FAQ
        if (isActive) {
            // Close current FAQ
            faqItem.classList.remove('active');
            if (toggleIcon) {
                toggleIcon.className = 'fas fa-plus';
            }
            if (answer) {
                answer.style.maxHeight = '0';
            }
            faqItem.setAttribute('aria-expanded', 'false');
        } else {
            // Open current FAQ
            faqItem.classList.add('active');
            if (toggleIcon) {
                toggleIcon.className = 'fas fa-minus';
            }
            if (answer) {
                // Get the scroll height and set max-height for animation
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
            faqItem.setAttribute('aria-expanded', 'true');
            
            // Animate answer content items
            animateAnswerContent(faqItem);
        }
    }
    
    // Animate answer content when opened
    function animateAnswerContent(faqItem) {
        const animatedItems = faqItem.querySelectorAll('.answer-list li, .time-item, .fresher-card, .hike-stat-card, .access-item');
        
        animatedItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 50 + (index * 50));
        });
    }
    
    // ========================================
    // HOVER ANIMATIONS
    // ========================================
    
    // Question icon hover
    document.querySelectorAll('.question-icon').forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(360deg) scale(1.1)';
            this.style.transition = 'all 0.5s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0) scale(1)';
        });
    });
    
    // Toggle icon hover
    document.querySelectorAll('.faq-toggle').forEach(toggle => {
        toggle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.transition = 'all 0.3s ease';
        });
        
        toggle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // ========================================
    // NUMBER COUNTER ANIMATION
    // ========================================
    
    function animateNumbers() {
        const statNumbers = document.querySelectorAll('.guarantee-stat .stat-number, .hike-percent');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const originalText = target.textContent;
                    
                    // Extract number from text
                    const numberMatch = originalText.match(/(\d+\.?\d*)/);
                    if (!numberMatch) return;
                    
                    const targetNumber = parseFloat(numberMatch[0]);
                    let currentNumber = 0;
                    
                    // Store original text for later
                    target.setAttribute('data-original', originalText);
                    
                    const increment = targetNumber / 50;
                    
                    function updateNumber() {
                        if (currentNumber < targetNumber) {
                            currentNumber += increment;
                            
                            if (originalText.includes('%')) {
                                target.textContent = Math.ceil(currentNumber) + '%';
                            } else if (originalText.includes('L')) {
                                target.textContent = Math.ceil(currentNumber) + 'L';
                            } else {
                                target.textContent = Math.ceil(currentNumber);
                            }
                            
                            requestAnimationFrame(updateNumber);
                        } else {
                            target.textContent = originalText;
                        }
                    }
                    
                    updateNumber();
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(number => observer.observe(number));
    }
    
    // ========================================
    // CONTACT BUTTON HOVER EFFECTS
    // ========================================
    
    function initContactButtons() {
        const contactBtns = document.querySelectorAll('.contact-btn');
        
        contactBtns.forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.transition = 'all 0.3s ease';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }
    
    // ========================================
    // SCROLL TO FAQ FROM HASH
    // ========================================
    
    function handleUrlHash() {
        if (window.location.hash && window.location.hash === '#faq') {
            const faqSection = document.querySelector('#faq');
            if (faqSection) {
                setTimeout(() => {
                    faqSection.scrollIntoView({ behavior: 'smooth' });
                }, 500);
            }
        }
    }
    
    // ========================================
    // RESET MAX-HEIGHT ON WINDOW RESIZE
    // ========================================
    
    function handleResize() {
        const activeFaqs = document.querySelectorAll('.faq-item.active');
        
        activeFaqs.forEach(faq => {
            const answer = faq.querySelector('.faq-answer');
            if (answer) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    }
    
    // ========================================
    // KEYBOARD SHORTCUTS
    // ========================================
    
    function initKeyboardShortcuts() {
        document.addEventListener('keydown', function(e) {
            // Press 'E' to expand all
            if (e.key === 'e' && e.ctrlKey) {
                e.preventDefault();
                expandAllFaqs();
            }
            
            // Press 'C' to collapse all
            if (e.key === 'c' && e.ctrlKey) {
                e.preventDefault();
                collapseAllFaqs();
            }
        });
    }
    
    function expandAllFaqs() {
        faqItems.forEach(item => {
            if (!item.classList.contains('active')) {
                item.classList.add('active');
                const icon = item.querySelector('.faq-toggle i');
                if (icon) icon.className = 'fas fa-minus';
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
                item.setAttribute('aria-expanded', 'true');
            }
        });
    }
    
    function collapseAllFaqs() {
        faqItems.forEach(item => {
            if (item.classList.contains('active')) {
                item.classList.remove('active');
                const icon = item.querySelector('.faq-toggle i');
                if (icon) icon.className = 'fas fa-plus';
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = '0';
                }
                item.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // ========================================
    // INITIALIZATION
    // ========================================
    
    // Initialize FAQ accordion
    initFaqs();
    
    // Initialize number animations
    animateNumbers();
    
    // Initialize contact buttons
    initContactButtons();
    
    // Handle URL hash
    handleUrlHash();
    
    // Add resize event listener
    window.addEventListener('resize', handleResize);
    
    // Initialize keyboard shortcuts
    initKeyboardShortcuts();
    
    // Log success
    console.log('FAQ Section initialized with proper open/close functionality');
});

// ========================================
// OPTIONAL: ADD EXPAND/COLLAPSE ALL BUTTONS
// ========================================

function addExpandCollapseButtons() {
    const faqHeader = document.querySelector('.faq-header');
    if (!faqHeader) return;
    
    // Check if buttons already exist
    if (document.querySelector('.faq-controls')) return;
    
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'faq-controls';
    buttonContainer.innerHTML = `
        <button class="expand-all-btn">
            <i class="fas fa-expand-alt"></i> Expand All
        </button>
        <button class="collapse-all-btn">
            <i class="fas fa-compress-alt"></i> Collapse All
        </button>
    `;
    
    faqHeader.appendChild(buttonContainer);
    
    // Add event listeners
    const expandBtn = buttonContainer.querySelector('.expand-all-btn');
    const collapseBtn = buttonContainer.querySelector('.collapse-all-btn');
    
    expandBtn.addEventListener('click', function() {
        document.querySelectorAll('.faq-item').forEach(item => {
            if (!item.classList.contains('active')) {
                item.classList.add('active');
                const icon = item.querySelector('.faq-toggle i');
                if (icon) icon.className = 'fas fa-minus';
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            }
        });
    });
    
    collapseBtn.addEventListener('click', function() {
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item.classList.contains('active')) {
                item.classList.remove('active');
                const icon = item.querySelector('.faq-toggle i');
                if (icon) icon.className = 'fas fa-plus';
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = '0';
                }
            }
        });
    });
}

// Uncomment to add expand/collapse buttons
// addExpandCollapseButtons();

// ========================================
// OPTIONAL: ADD SEARCH FUNCTIONALITY
// ========================================

function addSearchFunctionality() {
    const faqHeader = document.querySelector('.faq-header');
    if (!faqHeader) return;
    
    // Check if search already exists
    if (document.querySelector('.faq-search-container')) return;
    
    const searchContainer = document.createElement('div');
    searchContainer.className = 'faq-search-container';
    searchContainer.innerHTML = `
        <div class="faq-search-wrapper">
            <i class="fas fa-search search-icon"></i>
            <input type="text" class="faq-search-input" placeholder="Search questions...">
            <button class="faq-search-clear"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    faqHeader.appendChild(searchContainer);
    
    const searchInput = searchContainer.querySelector('.faq-search-input');
    const clearBtn = searchContainer.querySelector('.faq-search-clear');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const questionText = item.querySelector('.faq-question h3').textContent.toLowerCase();
            
            if (questionText.includes(searchTerm) || searchTerm === '') {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        // Show/hide clear button
        if (searchTerm.length > 0) {
            clearBtn.style.display = 'flex';
        } else {
            clearBtn.style.display = 'none';
        }
    });
    
    clearBtn.addEventListener('click', function() {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        this.style.display = 'none';
    });
}

// Uncomment to add search functionality
// addSearchFunctionality();




// ========================================
// INTERACTIVE ROBOT - CURSOR FOLLOWING
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========================================
    // ROBOT FACE CURSOR FOLLOWING
    // ========================================
    
    const robotFace = document.getElementById('robotFace');
    const leftPupil = document.getElementById('leftPupil');
    const rightPupil = document.getElementById('rightPupil');
    const leftEye = document.getElementById('leftEye');
    const rightEye = document.getElementById('rightEye');
    const robotMouth = document.getElementById('robotMouth');
    
    // Get robot position
    function getRobotPosition() {
        const robotRect = robotFace.getBoundingClientRect();
        return {
            centerX: robotRect.left + robotRect.width / 2,
            centerY: robotRect.top + robotRect.height / 2
        };
    }
    
    // Calculate eye movement based on cursor
    function calculateEyeMovement(cursorX, cursorY) {
        const robotPos = getRobotPosition();
        
        // Calculate angle between robot center and cursor
        const deltaX = cursorX - robotPos.centerX;
        const deltaY = cursorY - robotPos.centerY;
        
        // Limit movement range
        const maxMove = 8;
        const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), 100);
        const angle = Math.atan2(deltaY, deltaX);
        
        // Calculate movement
        let moveX = Math.cos(angle) * (distance / 10);
        let moveY = Math.sin(angle) * (distance / 10);
        
        // Clamp movement
        moveX = Math.max(-maxMove, Math.min(maxMove, moveX));
        moveY = Math.max(-maxMove, Math.min(maxMove, moveY));
        
        return { moveX, moveY };
    }
    
    // Update pupil positions
    function updatePupils(e) {
        const cursorX = e.clientX;
        const cursorY = e.clientY;
        
        const { moveX, moveY } = calculateEyeMovement(cursorX, cursorY);
        
        // Move pupils
        if (leftPupil) {
            leftPupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
        
        if (rightPupil) {
            rightPupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
        
        // Eye expression based on cursor position
        if (leftEye && rightEye) {
            const robotPos = getRobotPosition();
            const distance = Math.sqrt(
                Math.pow(cursorX - robotPos.centerX, 2) + 
                Math.pow(cursorY - robotPos.centerY, 2)
            );
            
            // Eyes get wider when cursor is closer
            const eyeScale = Math.min(1.2, Math.max(0.8, 1 - distance / 500));
            leftEye.style.transform = `scaleY(${eyeScale})`;
            rightEye.style.transform = `scaleY(${eyeScale})`;
        }
    }
    
    // Mouse move event listener
    document.addEventListener('mousemove', throttle(updatePupils, 10));
    
    // Throttle function for performance
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // ========================================
    // ROBOT EXPRESSIONS
    // ========================================
    
    // Change expression based on scroll
    window.addEventListener('scroll', function() {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        
        if (scrollPercent > 0.5) {
            // Happy expression
            if (robotMouth) {
                robotMouth.style.transform = 'translateX(-50%) scale(1.2)';
            }
        } else {
            // Neutral expression
            if (robotMouth) {
                robotMouth.style.transform = 'translateX(-50%) scale(1)';
            }
        }
    });
    
    // ========================================
    // ROBOT INTERACTION ON CLICK
    // ========================================
    
    robotFace.addEventListener('click', function() {
        // Playful response
        this.style.animation = 'none';
        this.offsetHeight; // Trigger reflow
        this.style.animation = 'robotFloat 4s ease-in-out infinite';
        
        // Blink quickly
        if (leftEye && rightEye) {
            leftEye.style.animation = 'none';
            rightEye.style.animation = 'none';
            
            setTimeout(() => {
                leftEye.style.transform = 'scaleY(0.1)';
                rightEye.style.transform = 'scaleY(0.1)';
                
                setTimeout(() => {
                    leftEye.style.transform = 'scaleY(1)';
                    rightEye.style.transform = 'scaleY(1)';
                    
                    // Restore animations
                    setTimeout(() => {
                        leftEye.style.animation = 'eyeBlink 4s infinite';
                        rightEye.style.animation = 'eyeBlink 4s infinite';
                    }, 200);
                }, 150);
            }, 50);
        }
        
        // Mouth expression
        if (robotMouth) {
            robotMouth.style.transform = 'translateX(-50%) scale(1.5)';
            setTimeout(() => {
                robotMouth.style.transform = 'translateX(-50%) scale(1)';
            }, 300);
        }
    });
    
    // ========================================
    // ROBOT PARTS ANIMATION
    // ========================================
    
    // Random button clicks
    const buttons = document.querySelectorAll('.button');
    buttons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Change color temporarily
            this.style.background = '#6CFF6C';
            
            // Trigger chest display animation
            const displayBars = document.querySelectorAll('.display-bar');
            displayBars.forEach(bar => {
                bar.style.background = '#6CFF6C';
            });
            
            setTimeout(() => {
                this.style.background = '#FFD966';
                displayBars.forEach(bar => {
                    bar.style.background = '';
                });
            }, 300);
        });
    });
    
    // ========================================
    // ROBOT HEAD TILT ON MOUSE MOVE (Subtle)
    // ========================================
    
    document.addEventListener('mousemove', function(e) {
        const robotHead = document.querySelector('.robot-head');
        if (!robotHead) return;
        
        const robotPos = getRobotPosition();
        const deltaX = e.clientX - robotPos.centerX;
        
        // Subtle head tilt
        const tiltAmount = Math.max(-5, Math.min(5, deltaX / 50));
        robotHead.style.transform = `rotate(${tiltAmount}deg)`;
    });
    
    // ========================================
    // INITIALIZE ROBOT
    // ========================================
    
    // Set initial pupil positions to center
    if (leftPupil) leftPupil.style.transform = 'translate(0, 0)';
    if (rightPupil) rightPupil.style.transform = 'translate(0, 0)';
    
    // Add touch support for mobile
    if ('ontouchstart' in window) {
        document.addEventListener('touchmove', function(e) {
            e.preventDefault();
            const touch = e.touches[0];
            updatePupils(touch);
        });
    }
    
    // ========================================
    // ROBOT SOUND EFFECT (Optional - requires audio files)
    // ========================================
    
    /*
    // Uncomment if you have audio files
    const hoverSound = new Audio('path/to/hover-sound.mp3');
    const clickSound = new Audio('path/to/click-sound.mp3');
    
    robotFace.addEventListener('mouseenter', () => {
        hoverSound.play();
    });
    
    robotFace.addEventListener('click', () => {
        clickSound.play();
    });
    */
    
    console.log('Interactive Robot initialized - following your cursor!');
});

// ========================================
// ADDITIONAL CSS FOR ROBOT INTERACTIONS
// ========================================

const robotInteractionStyles = `
/* Robot hover effect */
.robot-face {
    cursor: pointer;
    transition: transform 0.3s ease;
}

.robot-face:hover {
    transform: scale(1.02);
}

/* Eye glow on hover */
.robot-face:hover .eye {
    box-shadow: 0 0 20px rgba(108, 255, 108, 0.5);
}

/* Pupil highlight */
.eye-pupil {
    transition: transform 0.1s ease;
}

/* Mouth animation on hover */
.robot-face:hover .mouth-grid span {
    animation-duration: 0.5s;
}

/* Button hover effect */
.button {
    transition: all 0.3s ease;
}

/* Arm animation on hover */
.robot-face:hover .left-arm {
    animation-duration: 1s;
}

.robot-face:hover .right-arm {
    animation-duration: 1s;
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .robot-face {
        transform: scale(0.9);
    }
    
    .robot-face:hover {
        transform: scale(0.92);
    }
}

/* Loading animation */
@keyframes robotAppear {
    from {
        opacity: 0;
        transform: translateY(50px) scale(0.8);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.robot-face {
    animation: robotAppear 1s ease-out;
}
`;

// Add interaction styles to document
const styleSheet = document.createElement("style");
styleSheet.textContent = robotInteractionStyles;
document.head.appendChild(styleSheet);









