// Smooth scrolling and navigation
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Typing effect for hero
    typeWriter();

    // Scroll animations
    initScrollAnimations();

    // Navbar scroll effect
    window.addEventListener('scroll', handleScroll);

    // Skill bars animation
    animateSkillBars();

    // Stats counter animation
    animateStats();

    // Form handling
    initContactForm();

    // Intersection Observer for reveal animations
    initRevealObserver();
});

// Typing effect
function typeWriter() {
    const text = "Hi, I'm Rosalyn Exkra Rupay Chira";
    const typingElement = document.querySelector('.typing-text');
    const cursor = document.querySelector('.cursor');
    let i = 0;
    
    function type() {
        if (i < text.length) {
            typingElement.textContent = text.slice(0, i + 1);
            i++;
            setTimeout(type, 100);
        } else {
            cursor.style.display = 'none';
        }
    }
    
    type();
}

// Scroll animations
function initScrollAnimations() {
    // Parallax floating elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.floating-elements');
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    });
}

// Navbar scroll effect
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(30px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.05)';
        navbar.style.backdropFilter = 'blur(20px)';
    }
}

// Animate skill bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }
        });
    });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// Animate stats counters
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateNumber = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, 30);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Contact form
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Sent! 🎉';
            form.reset();
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

// Reveal animations on scroll
function initRevealObserver() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mouse move parallax effect for hero
document.addEventListener('mousemove', (e) => {
    const hero = document.querySelector('.hero');
    const rect = hero.getBoundingClientRect();
    
    if (e.clientY < rect.bottom && e.clientY > rect.top) {
        const x = (e.clientX - rect.left) / rect.width * 10 - 5;
        const y = (e.clientY - rect.top) / rect.height * 10 - 5;
        
        hero.style.transform = `translate(${x}px, ${y}px)`;
    }
});

document.addEventListener('mouseleave', () => {
    document.querySelector('.hero').style.transform = 'translate(0, 0)';
});

// Project card hover effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const image = this.querySelector('.project-image');
        image.style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        const image = this.querySelector('.project-image');
        image.style.transform = 'scale(1)';
    });
});

// Performance optimization: throttle scroll events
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
    }
}

// Apply throttle to scroll handler
window.addEventListener('scroll', throttle(handleScroll, 16));