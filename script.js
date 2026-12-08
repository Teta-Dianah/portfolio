// ===== Motion Preference =====
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const themeToggleLabel = document.getElementById('themeToggleLabel');
const THEME_KEY = 'portfolio-theme';

function setThemeLabel(theme) {
    if (themeToggleLabel) {
        themeToggleLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
}

function setThemeColorMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#15140f' : '#faf7ef');
    }
}

setThemeLabel(document.documentElement.getAttribute('data-theme') || 'light');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(THEME_KEY, next);
        setThemeLabel(next);
        setThemeColorMeta(next);
    });
}

// ===== Scrollspy Nav Highlight =====
const spySectionIds = ['about', 'projects', 'skills', 'contact'];
const spyNavLinks = {};

spySectionIds.forEach(id => {
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) spyNavLinks[id] = link;
});

const spySections = spySectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            Object.values(spyNavLinks).forEach(link => link.classList.remove('active'));
            const activeLink = spyNavLinks[entry.target.id];
            if (activeLink) activeLink.classList.add('active');
        }
    });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

spySections.forEach(section => spyObserver.observe(section));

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
            target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
    });
});

// ===== Text Scramble Effect =====
function scrambleText(el) {
    const finalText = el.textContent;
    if (prefersReducedMotion()) {
        return;
    }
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

        if (prefersReducedMotion()) {
            counter.textContent = target;
            return;
        }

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

// ===== Scroll Progress Bar =====
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
    if (!scrollProgress) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${percent}%`;
}

window.addEventListener('scroll', updateScrollProgress);
window.addEventListener('resize', updateScrollProgress);

// ===== Command Palette =====
const cmdkOverlay = document.getElementById('cmdkOverlay');
const cmdkInput = document.getElementById('cmdkInput');
const cmdkList = document.getElementById('cmdkList');
const cmdkTrigger = document.getElementById('cmdkTrigger');
let cmdkActiveIndex = 0;
let cmdkFiltered = [];
let cmdkLastFocused = null;

function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } else {
        window.location.href = `index.html#${id}`;
    }
}

function getCommands() {
    const commands = [
        { label: 'Go to About', hint: 'section', action: () => scrollToId('about') },
        { label: 'Go to Projects', hint: 'section', action: () => scrollToId('projects') },
        { label: 'Go to Collaborations', hint: 'section', action: () => scrollToId('collaborations') },
        { label: 'Go to Skills', hint: 'section', action: () => scrollToId('skills') },
        { label: 'Go to Contact', hint: 'section', action: () => scrollToId('contact') },
    ];

    const email = document.querySelector('a[href^="mailto:"]');
    const github = document.querySelector('a[href*="github.com"]');
    const linkedin = document.querySelector('a[href*="linkedin.com"]');
    const cv = document.querySelector('a[download]');

    if (github) {
        commands.push({ label: 'Open GitHub profile', hint: 'external', action: () => window.open(github.href, '_blank', 'noopener') });
    }
    if (linkedin) {
        commands.push({ label: 'Open LinkedIn profile', hint: 'external', action: () => window.open(linkedin.href, '_blank', 'noopener') });
    }
    if (email) {
        commands.push({ label: 'Send an email', hint: 'mailto', action: () => { window.location.href = email.href; } });
    }
    if (cv) {
        commands.push({ label: 'Download CV', hint: 'pdf', action: () => cv.click() });
    }

    return commands;
}

function renderCmdkList() {
    cmdkList.innerHTML = '';

    if (cmdkFiltered.length === 0) {
        cmdkList.innerHTML = '<li class="cmdk-empty">No matching command</li>';
        return;
    }

    cmdkFiltered.forEach((cmd, index) => {
        const li = document.createElement('li');
        li.className = 'cmdk-item' + (index === cmdkActiveIndex ? ' active' : '');
        li.innerHTML = `<span>${cmd.label}</span><span class="cmdk-item-hint">${cmd.hint}</span>`;
        li.addEventListener('mouseenter', () => {
            cmdkActiveIndex = index;
            renderCmdkList();
        });
        li.addEventListener('click', () => runCommand(cmd));
        cmdkList.appendChild(li);
    });
}

function filterCommands(query) {
    const all = getCommands();
    const q = query.trim().toLowerCase();
    cmdkFiltered = q ? all.filter(cmd => cmd.label.toLowerCase().includes(q)) : all;
    cmdkActiveIndex = 0;
    renderCmdkList();
}

function runCommand(cmd) {
    closeCmdk();
    cmd.action();
}

function openCmdk() {
    cmdkLastFocused = document.activeElement;
    cmdkOverlay.classList.add('active');
    filterCommands('');
    cmdkInput.value = '';
    setTimeout(() => cmdkInput.focus(), 0);
}

function closeCmdk() {
    cmdkOverlay.classList.remove('active');
    if (cmdkLastFocused && typeof cmdkLastFocused.focus === 'function') {
        cmdkLastFocused.focus();
    }
}

if (cmdkTrigger) {
    cmdkTrigger.addEventListener('click', openCmdk);
}

if (cmdkOverlay) {
    cmdkOverlay.addEventListener('click', (e) => {
        if (e.target === cmdkOverlay) closeCmdk();
    });
}

if (cmdkInput) {
    cmdkInput.addEventListener('input', (e) => filterCommands(e.target.value));

    cmdkInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            cmdkActiveIndex = Math.min(cmdkActiveIndex + 1, cmdkFiltered.length - 1);
            renderCmdkList();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            cmdkActiveIndex = Math.max(cmdkActiveIndex - 1, 0);
            renderCmdkList();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (cmdkFiltered[cmdkActiveIndex]) runCommand(cmdkFiltered[cmdkActiveIndex]);
        } else if (e.key === 'Escape') {
            closeCmdk();
        } else if (e.key === 'Tab') {
            // The input is the only focusable element in the dialog, so trap focus on it.
            e.preventDefault();
        }
    });
}

document.addEventListener('keydown', (e) => {
    const isMac = navigator.platform.toUpperCase().includes('MAC');
    const modifierHeld = isMac ? e.metaKey : e.ctrlKey;

    if (modifierHeld && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdkOverlay.classList.contains('active')) {
            closeCmdk();
        } else {
            openCmdk();
        }
    } else if (e.key === 'Escape' && cmdkOverlay.classList.contains('active')) {
        closeCmdk();
    }
});

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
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
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    setupReveal();
    updateScrollProgress();

    const heroName = document.querySelector('.hero-title .accent-text');
    if (heroName) {
        scrambleText(heroName);
    }
});
