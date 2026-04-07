/* ========================================
   SCROLL ENGINE — Progress bar, Intersection
   Observer animations, Process line fill
   ======================================== */

(function() {
    // ---- Scroll Progress Bar ----
    const progressBar = document.getElementById('scrollProgress');

    function updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
    }

    // ---- Nav scroll state ----
    const nav = document.getElementById('nav');

    function updateNav() {
        if (nav) {
            nav.classList.toggle('scrolled', window.scrollY > 50);
        }
    }

    // ---- Scroll-triggered animations ----
    const animatedElements = document.querySelectorAll('[data-animate]');

    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    animatedElements.forEach(el => animObserver.observe(el));

    // ---- Process timeline line fill ----
    const processSection = document.getElementById('process');
    const processLineFill = document.getElementById('processLineFill');
    const processSteps = document.querySelectorAll('.process__step');

    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });

    processSteps.forEach(step => stepObserver.observe(step));

    function updateProcessLine() {
        if (!processSection || !processLineFill) return;
        const rect = processSection.getBoundingClientRect();
        const sectionHeight = rect.height;
        const scrolled = window.innerHeight - rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / sectionHeight));
        processLineFill.style.height = (progress * 100) + '%';
    }

    // ---- Speedometer animation ----
    const speedFills = document.querySelectorAll('.speedometer__fill');
    const speedObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                speedObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    speedFills.forEach(el => speedObserver.observe(el));

    // ---- Scroll event handler (throttled) ----
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateProgress();
                updateNav();
                updateProcessLine();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial call
    updateProgress();
    updateNav();
})();
