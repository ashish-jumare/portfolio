/**
 * Lightweight hero particle system
 */
class ParticleSystem {
    constructor(container, maxCount = 28) {
        this.container = container;
        this.maxCount = maxCount;
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.container.appendChild(this.canvas);
        this.resize();
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    }

    resize() {
        this.width = this.container.offsetWidth;
        this.height = this.container.offsetHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    init() {
        const count = Math.min(this.maxCount, Math.max(10, Math.floor(this.width / 24)));
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                radius: Math.random() * 1.4 + 0.8,
                opacity: Math.random() * 0.35 + 0.08,
                color: this.getRandomColor(),
            });
        }
    }

    getRandomColor() {
        const colors = ['45, 212, 191', '148, 163, 184'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;

            const dx = this.mouseX - p.x;
            const dy = this.mouseY - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
                const force = (140 - dist) / 140;
                p.vx -= (dx / dist) * force * 0.006;
                p.vy -= (dy / dist) * force * 0.006;
            }

            if (p.x < 0 || p.x > this.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.height) p.vy *= -1;

            p.vx *= 0.999;
            p.vy *= 0.999;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
            this.ctx.fill();
        });
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        new ParticleSystem(particlesContainer, window.innerWidth <= 480 ? 16 : 24);
    }
});
