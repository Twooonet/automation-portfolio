// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.style.background = 'rgba(15, 15, 26, 0.97)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 26, 0.85)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.style.color = '');
            const active = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
            if (active) active.style.color = '#1A6EFF';
        }
    });
}, { threshold: 0.5 });

sections.forEach(section => observer.observe(section));

// ===== SKILL BAR ANIMATION ON SCROLL =====
const skillBars = document.querySelectorAll('.skill-level');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            target.style.width = target.style.width || '0%';
            // Trigger animation by reading the inline style from HTML
            const finalWidth = target.getAttribute('style').match(/width:\s*([\d]+%)/)?.[1];
            if (finalWidth) {
                target.style.width = '0%';
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        target.style.width = finalWidth;
                    });
                });
            }
            skillObserver.unobserve(target);
        }
    });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ===== CARD FADE-IN ON SCROLL =====
const fadeElements = document.querySelectorAll('.service-card, .expertise-item, .use-case');

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 80 * (Array.from(fadeElements).indexOf(entry.target) % 3));
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));

// ===== SCHEDULE CALL BUTTON =====
document.getElementById('schedule-call').addEventListener('click', (e) => {
    e.preventDefault();
    alert('https://calendar.app.google/daAgS1DA646NLXPw5');
});