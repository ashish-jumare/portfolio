/**
 * Scroll Animations & Intersection Observer
 */
class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.animate-on-scroll');
        this.skillBars = document.querySelectorAll('.skill-progress');
        this.counters = document.querySelectorAll('[data-count]');
        this.hasAnimatedCounters = false;
        this.init();
    }

    init() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');

                    // Animate skill bars within this element
                    const bars = entry.target.querySelectorAll('.skill-progress');
                    bars.forEach((bar) => {
                        const progress = bar.getAttribute('data-progress');
                        setTimeout(() => {
                            bar.style.width = progress + '%';
                        }, 300);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        this.animatedElements.forEach((el) => observer.observe(el));

        // Counter animation observer
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !this.hasAnimatedCounters) {
                    this.animateCounters();
                    this.hasAnimatedCounters = true;
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach((counter) => counterObserver.observe(counter));
    }

    animateCounters() {
        this.counters.forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    }
}

/**
 * Smooth Parallax Effect
 */
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('.parallax-element');
        this.heroBlob = document.querySelector('.hero-blob');
        window.addEventListener('scroll', () => this.onScroll());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
    }

    onScroll() {
        const scrollY = window.scrollY;
        if (this.heroBlob) {
            this.heroBlob.style.transform = `translate(-50%, -50%) rotate(${scrollY * 0.02}deg)`;
        }
    }

    onMouseMove(e) {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const moveX = (clientX - centerX) / centerX;
        const moveY = (clientY - centerY) / centerY;

        // Move floating badges
        const badges = document.querySelectorAll('.floating-badge');
        badges.forEach((badge, i) => {
            const speed = (i + 1) * 8;
            badge.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
        });
    }
}

/**
 * Tilt Card Effect
 */
class TiltEffect {
    constructor() {
        this.cards = document.querySelectorAll('[data-tilt]');
        this.init();
    }

    init() {
        this.cards.forEach((card) => {
            card.addEventListener('mousemove', (e) => this.onMouseMove(e, card));
            card.addEventListener('mouseleave', (e) => this.onMouseLeave(e, card));
        });
    }

    onMouseMove(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -5;
        const rotateY = (x - centerX) / centerX * 5;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    }

    onMouseLeave(e, card) {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimations();
    new ParallaxEffect();
    new TiltEffect();
});
