document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const contactForm = document.getElementById('contact-form');
    const revealTargets = document.querySelectorAll('[data-reveal]');
    const countTargets = document.querySelectorAll('[data-count]');
    const portraitImages = document.querySelectorAll('[data-portrait]');
    const barScopes = document.querySelectorAll('.skill-card, .contact-layout, .hero-copy');
    const scrollProgress = document.querySelector('.scroll-progress span');
    const portraitCard = document.querySelector('.portrait-card');

    const savedTheme = localStorage.getItem('theme');
    const preferredTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferredTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        themeToggle.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(180deg)' }], { duration: 320, easing: 'ease-out' });
    });

    navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
    document.addEventListener('click', (event) => {
        if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
            navMenu.classList.remove('open');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;
            event.preventDefault();
            const offset = navbar.offsetHeight + 12;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.18 });

    revealTargets.forEach((target) => revealObserver.observe(target));

    revealTargets.forEach((target, index) => {
        target.style.transitionDelay = `${Math.min(index * 80, 420)}ms`;
    });

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateProgressBars(entry.target);
            animateCounters();
            animationObserver.unobserve(entry.target);
        });
    }, { threshold: 0.25 });

    barScopes.forEach((target) => animationObserver.observe(target));

    portraitImages.forEach((image) => {
        const fallback = image.nextElementSibling;
        if (image.complete && image.naturalWidth > 0) {
            if (fallback) fallback.hidden = true;
            return;
        }

        image.addEventListener('load', () => {
            if (fallback) fallback.hidden = true;
        });

        image.addEventListener('error', () => {
            image.hidden = true;
            if (fallback) fallback.hidden = false;
        });
    });

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        navbar.classList.toggle('scrolled', scrolled > 8);
        backToTop.classList.toggle('active', scrolled > 600);
        highlightActiveSection();
            updateScrollProgress(scrolled);
            updateHeroParallax(scrolled);
    }, { passive: true });

    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const subject = String(formData.get('subject') || '').trim();
        const message = String(formData.get('message') || '').trim();

        if (!name || !email || !subject || !message || !isValidEmail(email)) {
            showToast('Please complete the form with a valid email address.', 'error');
            return;
        }

        const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n');
        const mailto = `mailto:balineniyaswanth@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        showToast('Opening your email client.', 'success');
        contactForm.reset();
    });

    function animateProgressBars(scope) {
        scope.querySelectorAll('[data-progress]').forEach((bar) => {
            const value = bar.getAttribute('data-progress');
            requestAnimationFrame(() => {
                bar.style.width = `${value}%`;
            });
        });
    }

    function animateCounters() {
        countTargets.forEach((counter) => {
            if (counter.dataset.counted === 'true') return;
            counter.dataset.counted = 'true';
            const target = Number(counter.getAttribute('data-count')) || 0;
            const duration = 1400;
            const startedAt = performance.now();

            const step = (now) => {
                const ratio = Math.min((now - startedAt) / duration, 1);
                const value = Math.round(target * ratio);
                counter.textContent = target >= 100 ? `${value}+` : `${value}`;
                if (ratio < 1) requestAnimationFrame(step);
                else counter.textContent = target >= 100 ? `${target}+` : `${target}`;
            };

            requestAnimationFrame(step);
        });
    }

    function updateScrollProgress(scrolled) {
        if (!scrollProgress) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
        scrollProgress.style.width = `${Math.min(progress, 100)}%`;
    }

    function updateHeroParallax(scrolled) {
        if (!portraitCard || window.innerWidth < 900) return;
        const offset = Math.min(scrolled * 0.04, 18);
        portraitCard.style.transform = `translateY(${offset}px)`;
    }

    function highlightActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let activeId = '';

        sections.forEach((section) => {
            const top = section.offsetTop - navbar.offsetHeight - 120;
            if (window.pageYOffset >= top) activeId = section.id;
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });
    }

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        themeToggle.innerHTML = `<i class="fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>`;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showToast(message, type) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i><span>${message}</span>`;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 250);
        }, 2600);
    }

    updateScrollProgress(window.pageYOffset);
    highlightActiveSection();
});