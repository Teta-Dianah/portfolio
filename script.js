// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Menu Toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Text Scramble Effect =====
function scrambleText(el) {
    const finalText = el.textContent;
    const chars = '!<>-_\\/[]{}=+*^?#';
    let iteration = 0;

    const interval = setInterval(() => {
        el.textContent = finalText
            .split('')
            .map((char, index) => {
                if (char === ' ') return ' ';
                if (index < iteration) return finalText[index];
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');

        if (iteration >= finalText.length) {
            clearInterval(interval);
            el.textContent = finalText;
        }
        iteration += 1 / 3;
    }, 30);
}

// ===== Live GitHub Stats =====
function fetchGitHubStats() {
    const repoStat = document.getElementById('stat-repos');
    const langStat = document.getElementById('stat-langs');

    const request = fetch('https://api.github.com/users/Teta-Dianah')
        .then(res => res.ok ? res.json() : Promise.reject())
        .then(user => {
            if (repoStat && user.public_repos) {
                repoStat.setAttribute('data-count', user.public_repos);
            }
            return fetch('https://api.github.com/users/Teta-Dianah/repos?per_page=100');
        })
        .then(res => res.ok ? res.json() : Promise.reject())
        .then(repos => {
            const languages = new Set(repos.map(repo => repo.language).filter(Boolean));
            if (langStat && languages.size) {
                langStat.setAttribute('data-count', languages.size);
            }
        })
        .catch(() => {});

    const timeout = new Promise(resolve => setTimeout(resolve, 2500));
    return Promise.race([request, timeout]);
}

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 1500;
        const increment = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };

        update();
    });
}

// ===== Project Filters =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectRows = document.querySelectorAll('.project-row');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectRows.forEach(row => {
            if (filter === 'all' || row.getAttribute('data-category') === filter) {
                row.classList.remove('hidden');
                row.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                row.classList.add('hidden');
            }
        });
    });
});

// ===== Scroll Reveal =====
function setupReveal() {
    const revealElements = document.querySelectorAll(
        '.about-item, .project-row, .collab-card, .skills-row, .contact-wrapper'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
}

// ===== Hero Section Observer =====
const heroSection = document.getElementById('hero');
let countersAnimated = false;

const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            fetchGitHubStats().then(animateCounters);
        }
    });
}, { threshold: 0.5 });

if (heroSection) {
    heroObserver.observe(heroSection);
}

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Construct mailto link
    const mailtoLink = `mailto:tetadianah17@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;

    // Reset form
    contactForm.reset();
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    setupReveal();

    const heroName = document.querySelector('.hero-title .accent-text');
    if (heroName) {
        scrambleText(heroName);
    }
});
