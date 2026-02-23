import { initRenderer } from './renderer.js';
import { initEditor } from './editor.js';

// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-base/80', 'shadow-neon-purple', 'py-2');
        navbar.classList.remove('py-4', 'border-transparent');
        navbar.classList.add('border-purple-soft/20');
    } else {
        navbar.classList.remove('bg-base/80', 'shadow-neon-purple', 'py-2', 'border-purple-soft/20');
        navbar.classList.add('py-4', 'border-transparent');
    }
});

// --- Mobile Menu ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = mobileMenu.querySelectorAll('a');

const toggleMenu = () => {
    mobileMenu.classList.toggle('translate-x-full');
};

mobileMenuBtn.addEventListener('click', toggleMenu);
closeMenuBtn.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// --- Smooth Scroll & Active Link ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// --- Intersection Observer for Animations ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const animation = entry.target.dataset.animate;
            if (animation) {
                entry.target.classList.add(`animate-${animation}`);
                entry.target.classList.remove('opacity-0'); // Assuming elements start hidden
            }
            
            // Skill Bars Animation
            if (entry.target.id === 'skills') {
                document.querySelectorAll('.skill-card .bg-base > div').forEach(bar => {
                    bar.style.width = bar.dataset.level + '%';
                    bar.style.transition = 'width 1.5s ease-out';
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Target elements with data-animate
document.querySelectorAll('[data-animate]').forEach(el => {
    el.classList.add('opacity-0'); // Initial hide
    observer.observe(el);
});

// Observe sections for skill bars
const skillsSection = document.getElementById('skills');
if (skillsSection) observer.observe(skillsSection);


// --- Typing Effect for Hero ---
const typeWriter = (text, elementId, speed = 100) => {
    let i = 0;
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
};

// --- Tab Filter Logic ---
const initTabs = () => {
    const tabs = document.querySelectorAll('.skill-tab');
    const cards = document.querySelectorAll('.skill-card');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Active state
            tabs.forEach(t => {
                t.classList.remove('bg-purple-soft', 'text-base');
                t.classList.add('text-text-muted');
            });
            tab.classList.add('bg-purple-soft', 'text-base');
            tab.classList.remove('text-text-muted');
            
            const category = tab.dataset.category;
            
            cards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.remove('opacity-0', 'scale-90'), 50);
                } else {
                    card.classList.add('opacity-0', 'scale-90');
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initRenderer();
    initEditor();
    
    // Start typing effect after a short delay
    setTimeout(() => {
        const tagline = document.getElementById('hero-tagline');
        // Get text from data.js indirectly or DOM
        const text = tagline.textContent; 
        typeWriter(text, 'hero-tagline', 50);
    }, 1000);

    // Init tabs after renderer has populated DOM
    setTimeout(initTabs, 500); 
});
