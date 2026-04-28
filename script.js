/**
 * Velour Chocolate - Main Script
 * Handles scroll animations, header styling, and gentle parallax effects.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Header scroll effect
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for fade-in animations
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Optional: stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.fade-in');
        animatedElements.forEach(el => observer.observe(el));

        const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

        // 3. Gentle Parallax for Hero section
        const parallaxElement = document.querySelector('.parallax-element');
        
        if (parallaxElement) {
            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY;
                // Move the background slightly slower than the scroll speed
                // Only animate if the hero is somewhat in view to save performance
                if (scrolled < window.innerHeight) {
                    parallaxElement.style.transform = `translateY(${scrolled * 0.4}px)`;
                }
            });
        }
    } else {
        // If reduced motion is preferred, immediately show all elements
        const animatedElements = document.querySelectorAll('.fade-in');
        animatedElements.forEach(el => el.classList.add('is-visible'));
    }

    // Smooth scrolling for anchor links (fallback/enhancement for CSS scroll-behavior)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            }
        });
    });
});
