/* ==========================================================================
   Animation Controller - Advanced Scroll & Interaction Animations
   ========================================================================== */

class AnimationController {
    constructor() {
        this.animations = new Map();
        this.isInitialized = false;
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        this.setupScrollObserver();
        this.setupPageLoadAnimations();
        this.setupInteractionAnimations();
        this.setupMouseTracker();
        
        this.isInitialized = true;
    }

    /* ==========================================================================
       Scroll-based Animations
       ========================================================================== */

    setupScrollObserver() {
        const observerOptions = {
            threshold: [0, 0.1, 0.5, 1],
            rootMargin: '0px 0px -10% 0px'
        };

        this.scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => this.handleScrollAnimation(entry));
        }, observerOptions);

        // Observe all animated elements
        this.observeAnimatedElements();
    }

    observeAnimatedElements() {
        const selectors = [
            '.reveal', '.reveal-left', '.reveal-right', '.reveal-scale',
            '.fade-in', '.slide-up', '.slide-down', '.slide-left', '.slide-right',
            '.zoom-in', '.rotate-in', '.stagger-container', '.counter',
            '.progress-bar', '.skill-card', '.project-card', '.feature-card'
        ];

        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                this.scrollObserver.observe(el);
                el.style.visibility = 'visible'; // Ensure elements are visible for observer
            });
        });
    }

    handleScrollAnimation(entry) {
        const element = entry.target;
        const animationType = this.getAnimationType(element);
        
        if (entry.isIntersecting) {
            this.triggerAnimation(element, animationType);
        }
    }

    getAnimationType(element) {
        const classList = element.classList;
        
        if (classList.contains('stagger-container')) return 'stagger';
        if (classList.contains('counter')) return 'counter';
        if (classList.contains('progress-bar')) return 'progress';
        if (classList.contains('skill-card')) return 'skill';
        if (classList.contains('typing-text')) return 'typing';
        
        return 'reveal';
    }

    triggerAnimation(element, type) {
        if (element.hasAttribute('data-animated')) return;
        
        element.setAttribute('data-animated', 'true');
        
        switch (type) {
            case 'stagger':
                this.animateStaggered(element);
                break;
            case 'counter':
                this.animateCounter(element);
                break;
            case 'progress':
                this.animateProgress(element);
                break;
            case 'skill':
                this.animateSkillCard(element);
                break;
            case 'typing':
                this.animateTyping(element);
                break;
            default:
                this.animateReveal(element);
        }
    }

    /* ==========================================================================
       Specific Animation Methods
       ========================================================================== */

    animateReveal(element) {
        element.style.opacity = '0';
        element.style.transform = this.getInitialTransform(element);
        
        requestAnimationFrame(() => {
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateX(0) translateY(0) scale(1) rotate(0)';
        });
    }

    getInitialTransform(element) {
        if (element.classList.contains('reveal-left')) return 'translateX(-50px)';
        if (element.classList.contains('reveal-right')) return 'translateX(50px)';
        if (element.classList.contains('reveal-scale')) return 'scale(0.8)';
        if (element.classList.contains('slide-up')) return 'translateY(50px)';
        if (element.classList.contains('slide-down')) return 'translateY(-50px)';
        if (element.classList.contains('zoom-in')) return 'scale(0.5)';
        if (element.classList.contains('rotate-in')) return 'rotate(-180deg)';
        
        return 'translateY(30px)';
    }

    animateStaggered(container) {
        const items = container.querySelectorAll('.stagger-item');
        const delay = container.dataset.staggerDelay || 100;
        
        items.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                item.classList.add('revealed');
            }, index * delay);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.target) || 0;
        const duration = parseInt(element.dataset.duration) || 2000;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    animateProgress(element) {
        const target = element.dataset.progress || '0';
        const duration = 1500;
        
        element.style.width = '0%';
        
        requestAnimationFrame(() => {
            element.style.transition = `width ${duration}ms ease-out`;
            element.style.width = target + '%';
        });
    }

    animateSkillCard(card) {
        const progressBar = card.querySelector('.skill-bar');
        const level = progressBar?.dataset.level || '0';
        
        // Animate card reveal
        this.animateReveal(card);
        
        // Animate progress bar
        if (progressBar) {
            setTimeout(() => {
                this.animateProgress(progressBar);
            }, 400);
        }
    }

    /* ==========================================================================
       Page Load Animations
       ========================================================================== */

    setupPageLoadAnimations() {
        this.animateHeroSection();
        this.animateNavigation();
    }

    animateHeroSection() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroDescription = document.querySelector('.hero-description');
        const heroButtons = document.querySelector('.hero-buttons');
        const heroImage = document.querySelector('.hero-image');

        const elements = [heroTitle, heroSubtitle, heroDescription, heroButtons, heroImage];
        
        elements.forEach((element, index) => {
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }

    animateNavigation() {
        const navbar = document.querySelector('.glass-nav');
        const navItems = document.querySelectorAll('.nav-item');
        
        if (navbar) {
            navbar.style.opacity = '0';
            navbar.style.transform = 'translateY(-100%)';
            
            setTimeout(() => {
                navbar.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                navbar.style.opacity = '1';
                navbar.style.transform = 'translateY(0)';
            }, 100);
        }

        navItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 300 + index * 100);
        });
    }

    /* ==========================================================================
       Interaction Animations
       ========================================================================== */

    setupInteractionAnimations() {
        this.setupHoverEffects();
        this.setupClickEffects();
        this.setupFocusEffects();
    }

    setupHoverEffects() {
        // Card hover animations
        const cards = document.querySelectorAll('.glass-card, .project-card, .skill-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => this.animateCardHover(card, true));
            card.addEventListener('mouseleave', () => this.animateCardHover(card, false));
        });

        // Button hover animations
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => this.animateButtonHover(button, true));
            button.addEventListener('mouseleave', () => this.animateButtonHover(button, false));
        });
    }

    animateCardHover(card, isEntering) {
        if (isEntering) {
            card.style.transform = 'translateY(-8px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
        }
    }

    animateButtonHover(button, isEntering) {
        if (isEntering && !button.classList.contains('loading')) {
            button.style.transform = 'translateY(-2px)';
            button.style.boxShadow = '0 8px 25px rgba(199, 125, 255, 0.4)';
        } else {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = '';
        }
    }

    setupClickEffects() {
        // Ripple effect for buttons
        const rippleElements = document.querySelectorAll('.btn, .ripple');
        rippleElements.forEach(element => {
            element.addEventListener('click', (e) => this.createRipple(e, element));
        });
    }

    createRipple(event, element) {
        const circle = document.createElement('span');
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;
        
        const rect = element.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple-effect');
        
        const ripple = element.querySelector('.ripple-effect');
        if (ripple) {
            ripple.remove();
        }
        
        element.appendChild(circle);
        
        setTimeout(() => circle.remove(), 600);
    }

    setupFocusEffects() {
        const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
        focusableElements.forEach(element => {
            element.addEventListener('focus', () => this.animateFocus(element, true));
            element.addEventListener('blur', () => this.animateFocus(element, false));
        });
    }

    animateFocus(element, isFocused) {
        if (isFocused) {
            element.style.transform = 'scale(1.02)';
            element.style.boxShadow = '0 0 0 3px rgba(199, 125, 255, 0.3)';
        } else {
            element.style.transform = '';
            element.style.boxShadow = '';
        }
    }

    /* ==========================================================================
       Mouse Tracking
       ========================================================================== */

    setupMouseTracker() {
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            this.updateParallaxElements(mouseX, mouseY);
            this.updateMagneticElements(mouseX, mouseY);
        });
    }

    updateParallaxElements(mouseX, mouseY) {
        const parallaxElements = document.querySelectorAll('.parallax-mouse');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.1;
            const x = (window.innerWidth - mouseX * speed) / 100;
            const y = (window.innerHeight - mouseY * speed) / 100;
            
            element.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }

    updateMagneticElements(mouseX, mouseY) {
        const magneticElements = document.querySelectorAll('.magnetic');
        
        magneticElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = mouseX - centerX;
            const deltaY = mouseY - centerY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            const maxDistance = 100;
            if (distance < maxDistance) {
                const strength = (maxDistance - distance) / maxDistance;
                const moveX = deltaX * strength * 0.3;
                const moveY = deltaY * strength * 0.3;
                
                element.style.transform = `translate(${moveX}px, ${moveY}px)`;
            } else {
                element.style.transform = '';
            }
        });
    }

    /* ==========================================================================
       Utility Methods
       ========================================================================== */

    addAnimation(name, element, animation) {
        this.animations.set(name, { element, animation });
    }

    removeAnimation(name) {
        this.animations.delete(name);
    }

    pauseAll() {
        document.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    }

    resumeAll() {
        document.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }

    destroy() {
        if (this.scrollObserver) {
            this.scrollObserver.disconnect();
        }
        this.animations.clear();
        this.isInitialized = false;
    }
}

/* ==========================================================================
   CSS Animation Classes (to be added dynamically)
   ========================================================================== */

// Add ripple effect styles
const rippleStyles = `
.ripple-effect {
    position: absolute;
    border-radius: 50%;
    background: rgba(199, 125, 255, 0.6);
    transform: scale(0);
    animation: ripple 0.6s linear;
    pointer-events: none;
}

@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);

/* ==========================================================================
   Initialize Animation Controller
   ========================================================================== */

let animationController;

document.addEventListener('DOMContentLoaded', () => {
    animationController = new AnimationController();
});

// Export for external use
window.AnimationController = AnimationController;