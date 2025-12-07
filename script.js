/**
 * Modern Web Design Course - Interactive Features
 * 
 * This file contains all the JavaScript functionality for the course website.
 * Features include:
 * - Mobile navigation toggle
 * - Smooth scrolling
 * - Progressive enhancement
 * - Accessibility improvements
 * - Performance optimizations
 */

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        initializeApp();
    });

    /**
     * Initialize all app functionality
     */
    function initializeApp() {
        initMobileNavigation();
        initSmoothScrolling();
        initProgressiveEnhancement();
        initAccessibilityFeatures();
        initAnimations();
        initPerformanceOptimizations();
    }

    /**
     * Mobile Navigation Toggle
     */
    function initMobileNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (!navToggle || !navLinks) return;

        navToggle.addEventListener('click', function() {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            
            // Toggle aria-expanded
            navToggle.setAttribute('aria-expanded', !isExpanded);
            
            // Toggle mobile menu visibility
            navLinks.classList.toggle('nav-links--open');
            
            // Toggle hamburger animation
            navToggle.classList.toggle('nav-toggle--open');
            
            // Prevent body scroll when menu is open
            document.body.classList.toggle('nav-open', !isExpanded);
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
                closeMobileNav();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeMobileNav();
            }
        });

        // Close mobile menu when window is resized to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 768) {
                closeMobileNav();
            }
        });

        function closeMobileNav() {
            navToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('nav-links--open');
            navToggle.classList.remove('nav-toggle--open');
            document.body.classList.remove('nav-open');
        }
    }

    /**
     * Smooth Scrolling for Anchor Links
     */
    function initSmoothScrolling() {
        // Only apply to anchor links that start with #
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(function(link) {
            link.addEventListener('click', function(event) {
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    event.preventDefault();
                    
                    // Calculate offset for fixed header
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Focus the target element for accessibility
                    targetElement.focus();
                }
            });
        });
    }

    /**
     * Progressive Enhancement Features
     */
    function initProgressiveEnhancement() {
        // Add JavaScript-enabled class to body
        document.body.classList.add('js-enabled');
        
        // Enhance module cards with keyboard navigation
        const moduleCards = document.querySelectorAll('.module-card');
        
        moduleCards.forEach(function(card) {
            // Add keyboard support for button elements that act like links
            if (card.tagName === 'BUTTON' && !card.disabled) {
                card.addEventListener('keydown', function(event) {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        this.click();
                    }
                });
            }
        });
    }

    /**
     * Accessibility Enhancements
     */
    function initAccessibilityFeatures() {
        // Improve focus management
        const focusableElements = document.querySelectorAll(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        // Add focus-visible polyfill behavior
        focusableElements.forEach(function(element) {
            element.addEventListener('mousedown', function() {
                this.classList.add('mouse-focus');
            });
            
            element.addEventListener('keydown', function() {
                this.classList.remove('mouse-focus');
            });
        });

        // Announce page changes for screen readers
        announcePageChanges();
        
        // Improve skip link functionality
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', function(event) {
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    event.preventDefault();
                    target.focus();
                    target.scrollIntoView();
                }
            });
        }
    }

    /**
     * Announce page changes for screen readers
     */
    function announcePageChanges() {
        // Create a live region for announcements
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'live-region';
        document.body.appendChild(liveRegion);

        // Announce when new content loads
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    // Announce significant content changes
                    const newContent = Array.from(mutation.addedNodes)
                        .filter(node => node.nodeType === Node.ELEMENT_NODE)
                        .find(node => node.matches('main, section, article'));
                    
                    if (newContent) {
                        const heading = newContent.querySelector('h1, h2, h3');
                        if (heading) {
                            liveRegion.textContent = `New content loaded: ${heading.textContent}`;
                        }
                    }
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    /**
     * Initialize Animations
     */
    function initAnimations() {
        // Respect user's motion preferences
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            document.body.classList.add('reduce-motion');
            return;
        }

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.module-card, .lesson-content, .hero-content');
        animateElements.forEach(function(element) {
            observer.observe(element);
        });
    }

    /**
     * Performance Optimizations
     */
    function initPerformanceOptimizations() {
        // Lazy load images
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });

            const lazyImages = document.querySelectorAll('img[data-src]');
            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        }

        // Debounce scroll events
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (scrollTimeout) {
                clearTimeout(scrollTimeout);
            }
            
            scrollTimeout = setTimeout(function() {
                updateScrollProgress();
            }, 16); // ~60fps
        });

        // Debounce resize events
        let resizeTimeout;
        window.addEventListener('resize', function() {
            if (resizeTimeout) {
                clearTimeout(resizeTimeout);
            }
            
            resizeTimeout = setTimeout(function() {
                handleResize();
            }, 250);
        });
    }

    /**
     * Update scroll progress indicator
     */
    function updateScrollProgress() {
        const scrolled = window.pageYOffset;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrolled / maxScroll) * 100;
        
        // Update CSS custom property for progress indicator
        document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
        
        // Update header background opacity based on scroll
        const header = document.querySelector('.header');
        if (header) {
            const opacity = Math.min(scrolled / 100, 1);
            header.style.setProperty('--header-opacity', opacity);
        }
    }

    /**
     * Handle window resize
     */
    function handleResize() {
        // Update viewport height for mobile browsers
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        // Close mobile navigation if window becomes desktop size
        if (window.innerWidth >= 768) {
            const navToggle = document.querySelector('.nav-toggle');
            const navLinks = document.querySelector('.nav-links');
            
            if (navToggle && navLinks) {
                navToggle.setAttribute('aria-expanded', 'false');
                navLinks.classList.remove('nav-links--open');
                navToggle.classList.remove('nav-toggle--open');
                document.body.classList.remove('nav-open');
            }
        }
    }

    /**
     * Utility function to throttle function calls
     */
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

    /**
     * Utility function to debounce function calls
     */
    function debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    // Initialize viewport height fix for mobile
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);

    // Export utilities for potential external use
    window.WebDesignCourse = {
        throttle: throttle,
        debounce: debounce
    };

})();

