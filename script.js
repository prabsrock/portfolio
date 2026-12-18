const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Mobile navigation
const burger = document.querySelector('.burger');
const navLinks = document.getElementById('nav-links');

const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
};
burger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Navbar background after scrolling
const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal sections on scroll (hero items use their own CSS entrance)
const revealItems = document.querySelectorAll('.reveal:not(.hero .reveal)');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((el, i) => {
        // Stagger only opacity/translate, so hover transitions stay instant
        const d = `${(i % 3) * 80}ms`;
        el.style.transitionDelay = `${d}, ${d}, 0s, 0s, 0s`;
        observer.observe(el);
    });
} else {
    revealItems.forEach(el => el.classList.add('visible'));
}

// Technology strip: clone each row for a seamless infinite scroll
if (!reduceMotion) {
    document.querySelectorAll('.marquee').forEach(row => {
        const copy = row.firstElementChild.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        row.append(copy);
        row.classList.add('animate');
    });
}

// 3D tilt: rotate `target` following the mouse over `area`
const tilt = (area, target, maxX, maxY) => {
    area.addEventListener('mousemove', (e) => {
        const r = area.getBoundingClientRect();
        target.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * maxY}deg`);
        target.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * maxX}deg`);
    });
    area.addEventListener('mouseleave', () => {
        target.style.setProperty('--ry', '0deg');
        target.style.setProperty('--rx', '0deg');
    });
};

if (finePointer && !reduceMotion) {
    document.querySelectorAll('.tilt').forEach(card => tilt(card, card, 12, 12));
    tilt(document.querySelector('.hero'), document.querySelector('.stack'), 8, 10);
}

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
