/**
 * Ujjain Smart City Portal - Main JS Library
 * Features: Accessibility Toggles, Responsive Menus, Metrics Animation, Search Overlay
 */

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-enabled');
    initAccessibilityTools();
    initMobileNav();
    initSearchOverlay();
    initMetricsCounter();
    initScrollAnimations();
    initProjectFilters();
});

/**
 * 1. Accessibility Widgets (Theme & Font Resizing)
 */
function initAccessibilityTools() {
    const htmlEl = document.documentElement;

    // Theme Management
    const themeIndicators = document.querySelectorAll('.theme-indicator');
    const savedTheme = localStorage.getItem('uscl-theme') || 'light';
    applyTheme(savedTheme);

    themeIndicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            let theme = 'light';
            if (indicator.classList.contains('dark')) theme = 'dark';
            if (indicator.classList.contains('contrast')) theme = 'contrast';
            
            applyTheme(theme);
        });
    });

    function applyTheme(theme) {
        htmlEl.classList.remove('theme-dark', 'theme-contrast');
        if (theme === 'dark') htmlEl.classList.add('theme-dark');
        if (theme === 'contrast') htmlEl.classList.add('theme-contrast');
        
        localStorage.setItem('uscl-theme', theme);
    }

    // Font Sizing Management (Min: 0.8, Max: 1.25, Step: 0.1)
    let currentScale = parseFloat(localStorage.getItem('uscl-font-scale')) || 1.0;
    htmlEl.style.setProperty('--font-scale', currentScale);

    const btnDecrease = document.getElementById('font-decrease');
    const btnDefault = document.getElementById('font-default');
    const btnIncrease = document.getElementById('font-increase');

    if (btnDecrease) {
        btnDecrease.addEventListener('click', () => {
            if (currentScale > 0.8) {
                currentScale -= 0.1;
                updateFontScale();
            }
        });
    }

    if (btnDefault) {
        btnDefault.addEventListener('click', () => {
            currentScale = 1.0;
            updateFontScale();
        });
    }

    if (btnIncrease) {
        btnIncrease.addEventListener('click', () => {
            if (currentScale < 1.2) {
                currentScale += 0.1;
                updateFontScale();
            }
        });
    }

    function updateFontScale() {
        // Fix rounding issues
        currentScale = Math.round(currentScale * 10) / 10;
        htmlEl.style.setProperty('--font-scale', currentScale);
        localStorage.setItem('uscl-font-scale', currentScale);
    }

    // Language Toggle Tool
    const btnLang = document.getElementById('lang-toggle');
    if (btnLang) {
        btnLang.addEventListener('click', () => {
            if (btnLang.textContent.trim() === 'हिन्दी') {
                btnLang.textContent = 'English';
            } else {
                btnLang.textContent = 'हिन्दी';
            }
        });
    }
}

/**
 * 2. Responsive Mobile Menu Toggle
 */
function initMobileNav() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // Swap icon between Hamburger (☰) and Close (✕)
            if (navMenu.classList.contains('active')) {
                mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
            } else {
                mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
            }
        });
    }
}

/**
 * 3. Overlay Search UI
 */
function initSearchOverlay() {
    const searchTrigger = document.querySelector('.search-trigger-btn');
    const searchOverlay = document.querySelector('.search-overlay');
    const closeBtn = document.querySelector('.search-overlay-close');
    const searchInput = document.querySelector('.search-overlay-input');

    if (searchTrigger && searchOverlay && closeBtn) {
        searchTrigger.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            setTimeout(() => searchInput.focus(), 100);
        });

        closeBtn.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });

        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
            }
        });
    }
}

/**
 * 4. Statistics Counter Animation
 */
function initMetricsCounter() {
    const metricNumbers = document.querySelectorAll('.ticker-num');

    if (metricNumbers.length === 0) return;

    const runCounters = () => {
        metricNumbers.forEach(numEl => {
            const target = parseInt(numEl.getAttribute('data-target')) || 0;
            const suffix = numEl.getAttribute('data-suffix') || '';
            const duration = 2000; // 2 seconds
            const stepTime = 30; // steps every 30ms
            const stepCount = duration / stepTime;
            const increment = target / stepCount;
            
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    numEl.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    numEl.textContent = Math.floor(current) + suffix;
                }
            }, stepTime);
        });
    };

    // Intersection Observer to run animation only when visible
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const tickerSection = document.querySelector('.ticker-sec');
        if (tickerSection) {
            observer.observe(tickerSection);
        } else {
            runCounters(); // Fallback if layout differs
        }
    } else {
        runCounters(); // Fallback for older browsers
    }
}

/**
 * 5. Scroll-driven animations loader
 */
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
        // Fallback for older browsers - immediately show all animated components
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.classList.add('animated');
        });
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px', 
        threshold: 0.02
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                obs.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * 6. Smart Projects Filter Tabs
 */
function initProjectFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    const items = document.querySelectorAll('.filter-item');
    if (tabs.length === 0 || items.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            items.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'flex';
                } else if (item.classList.contains(filterValue)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}
