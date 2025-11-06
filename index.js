// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Cookie Popup Functionality
    const cookiePopup = document.getElementById('cookiePopup');
    const acceptCookies = document.getElementById('acceptCookies');
    const rejectCookies = document.getElementById('rejectCookies');

    // Check if user has already made a choice
    let cookieChoice = null;
    try {
        cookieChoice = localStorage.getItem('cookieChoice');
    } catch (e) {
        cookieChoice = sessionStorage.getItem('cookieChoice');
    }
    
    if (!cookieChoice && cookiePopup) {
        setTimeout(() => {
            cookiePopup.classList.add('show');
        }, 2000);
    }

    // Accept cookies
    if (acceptCookies) {
        acceptCookies.addEventListener('click', function() {
            try {
                localStorage.setItem('cookieChoice', 'accepted');
            } catch (e) {
                sessionStorage.setItem('cookieChoice', 'accepted');
            }
            hideCookiePopup();
        });
    }

    // Reject cookies
    if (rejectCookies) {
        rejectCookies.addEventListener('click', function() {
            try {
                localStorage.setItem('cookieChoice', 'rejected');
            } catch (e) {
                sessionStorage.setItem('cookieChoice', 'rejected');
            }
            hideCookiePopup();
        });
    }

    function hideCookiePopup() {
        if (cookiePopup) {
            cookiePopup.style.opacity = '0';
            cookiePopup.style.transform = 'translate(-50%, -50%) scale(0.8)';
            setTimeout(() => {
                cookiePopup.classList.remove('show');
                cookiePopup.style.display = 'none';
            }, 300);
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            let target = document.querySelector(targetId);
            
            // Handle specific cases for navigation
            if (targetId === '#fooldal') {
                target = document.querySelector('.advantages');
            } else if (targetId === '#rolunk') {
                target = document.querySelector('.advantages');
            } else if (targetId === '#jatekok') {
                target = document.querySelector('.ballz-section');
            } else if (targetId === '#velemenyek') {
                target = document.querySelector('.reviews');
            } else if (targetId === '#galeria') {
                target = document.querySelector('.gallery');
            } else if (targetId === '#kapcsolat') {
                target = document.querySelector('.contact');
            }
            
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Form submission handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = contactForm.querySelector('input[type="text"]');
            const emailInput = contactForm.querySelector('input[type="email"]');
            const name = nameInput ? nameInput.value : '';
            const email = emailInput ? emailInput.value : '';
            
            console.log('Form submitted:', { name, email });
            
            // Visual feedback
            const submitButton = contactForm.querySelector('button');
            if (submitButton) {
                const originalText = submitButton.textContent;
                const originalBg = submitButton.style.background;
                
                submitButton.textContent = 'Elküldve!';
                submitButton.style.background = '#4caf50';
                submitButton.style.color = '#ffffff';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.style.background = originalBg;
                    submitButton.style.color = '#000000';
                    contactForm.reset();
                }, 2500);
            }
        });
    }

    // Add loading states for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            this.alt = 'Kép betöltése sikertelen';
        });
        
        // If image is already loaded
        if (img.complete) {
            img.style.opacity = '1';
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Close cookie popup with Escape
        if (e.key === 'Escape' && cookiePopup && cookiePopup.classList.contains('show')) {
            hideCookiePopup();
        }
        
        // Close mobile menu with Escape
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Add resize handler for responsive adjustments
    window.addEventListener('resize', function() {
        // Close mobile menu on resize
        if (window.innerWidth > 768 && hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    console.log('Viraxal website loaded successfully!');
});
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            this.alt = 'Kép betöltése sikertelen';
        });
        
        // If image is already loaded
        if (img.complete) {
            img.style.opacity = '1';
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Close cookie popup with Escape
        if (e.key === 'Escape' && cookiePopup && cookiePopup.classList.contains('show')) {
            hideCookiePopup();
        }
        
        // Close mobile menu with Escape
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Add resize handler for responsive adjustments
    window.addEventListener('resize', function() {
        // Close mobile menu on resize
        if (window.innerWidth > 768 && hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    console.log('Viraxal website loaded successfully!');
images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            this.alt = 'Kép betöltése sikertelen';
        });
        
        // If image is already loaded
        if (img.complete) {
            img.style.opacity = '1';
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Close cookie popup with Escape
        if (e.key === 'Escape' && cookiePopup && cookiePopup.classList.contains('show')) {
            hideCookiePopup();
        }
        
        // Close mobile menu with Escape
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Touch support for mobile interactions
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 100;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped up - could scroll to next section
                console.log('Swiped up');
            } else {
                // Swiped down - could scroll to previous section
                console.log('Swiped down');
            }
        }
    }

    // Performance optimization - lazy loading for heavy elements
    const lazyElements = document.querySelectorAll('.ballz-gameplay, .gallery-grid, .contact-game');
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                // Trigger any specific animations for this element
                if (entry.target.classList.contains('ballz-gameplay')) {
                    entry.target.style.transform = 'scale(1)';
                    entry.target.style.opacity = '1';
                }
                lazyObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    lazyElements.forEach(el => {
        if (el.classList.contains('ballz-gameplay')) {
            el.style.transform = 'scale(0.9)';
            el.style.opacity = '0.7';
            el.style.transition = 'all 0.6s ease';
        }
        lazyObserver.observe(el);
    });

    // Add resize handler for responsive adjustments
    window.addEventListener('resize', function() {
        // Close mobile menu on resize
        if (window.innerWidth > 768 && hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
        
        // Adjust particle generation based on screen size
        if (particleInterval) {
            clearInterval(particleInterval);
        }
        
        if (window.innerWidth > 768) {
            particleInterval = setInterval(createFloatingParticle, 800);
        } else {
            particleInterval = setInterval(createFloatingParticle, 1500);
        }
    });

    // Smooth reveal animations for cards
    const cards = document.querySelectorAll('.advantage-card, .review-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Add subtle parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        
        if (heroBackground && scrolled < window.innerHeight) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }, { passive: true });

    // Console welcome message
    console.log('%c🎮 Viraxal Website Loaded Successfully! 🎮', 
        'color: #00bcd4; font-size: 16px; font-weight: bold;');
    console.log('%cWebsite features:', 'color: #ff6b9d; font-weight: bold;');
    console.log('✓ Responsive navigation');
    console.log('✓ Cookie consent popup');  
    console.log('✓ Smooth scrolling');
    console.log('✓ Interactive animations');
    console.log('✓ Form handling');
    console.log('✓ Mobile optimized');

    // Add error handling for any missing elements
    const requiredElements = [
        { selector: '.navbar', name: 'Navigation' },
        { selector: '.hero', name: 'Hero section' },
        { selector: '.advantages', name: 'Advantages section' },
        { selector: '.ballz-section', name: 'Game section' },
        { selector: '.reviews', name: 'Reviews section' },
        { selector: '.gallery', name: 'Gallery section' },
        { selector: '.contact', name: 'Contact section' },
        { selector: '.footer', name: 'Footer' }
    ];

    requiredElements.forEach(element => {
        if (!document.querySelector(element.selector)) {
            console.warn(`Warning: ${element.name} not found`);
        }
    });