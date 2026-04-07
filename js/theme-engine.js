/* ========================================
   THEME ENGINE — Hero theme switching +
   Dark/Light mode toggle (eclipse)
   ======================================== */

(function() {
    // ---- Hero Theme Switcher ----
    const hero = document.getElementById('hero');
    const themeOptions = document.querySelectorAll('.theme-rail__option');
    const indicator = document.getElementById('themeIndicator');

    function setHeroTheme(themeName) {
        hero.setAttribute('data-theme', themeName);

        themeOptions.forEach((opt, i) => {
            const isActive = opt.getAttribute('data-theme') === themeName;
            opt.classList.toggle('active', isActive);
            if (isActive && indicator) {
                indicator.style.left = `${i * 33.33}%`;
            }
        });
    }

    themeOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            setHeroTheme(opt.getAttribute('data-theme'));
        });
    });

    // ---- Dark / Light Mode Eclipse Toggle ----
    const toggle = document.getElementById('darkModeToggle');
    const html = document.documentElement;

    // Check saved preference
    const savedMode = localStorage.getItem('sitewebMode');
    if (savedMode) {
        html.setAttribute('data-mode', savedMode);
    } else {
        html.setAttribute('data-mode', 'dark');
    }

    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = html.getAttribute('data-mode');
            const next = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-mode', next);
            localStorage.setItem('sitewebMode', next);
        });
    }
})();
