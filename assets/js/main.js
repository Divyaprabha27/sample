document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    const authThemeBtn = document.getElementById('auth-theme-toggle');

    // Support for both button and checkbox-based toggles
    const themeToggles = document.querySelectorAll('.theme-toggle-input');

    const setTheme = (newTheme) => {
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('nexflow-theme', newTheme);

        // Update all related checkboxes/icons
        themeToggles.forEach(t => t.checked = (newTheme === 'dark'));

        // Update icons if buttons exist
        const icon = document.querySelector('#theme-toggle i');
        if (icon) {
            icon.setAttribute('data-lucide', newTheme === 'dark' ? 'moon' : 'sun');
            if (window.lucide) lucide.createIcons();
        }
    };

    const toggleTheme = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    };

    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (authThemeBtn) authThemeBtn.addEventListener('click', toggleTheme);

    themeToggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            setTheme(e.target.checked ? 'dark' : 'light');
        });
    });

    // Initial theme check
    const savedTheme = localStorage.getItem('nexflow-theme') || 'light';
    setTheme(savedTheme);

    // 3. RTL Toggle Logic
    const rtlBtn = document.getElementById('rtl-toggle');
    const authRtlBtn = document.getElementById('auth-rtl-toggle');

    const toggleRtl = () => {
        const currentDir = document.documentElement.getAttribute('dir');
        const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
        document.documentElement.setAttribute('dir', newDir);
        localStorage.setItem('nexflow-dir', newDir);
    };

    if (rtlBtn) rtlBtn.addEventListener('click', toggleRtl);
    if (authRtlBtn) authRtlBtn.addEventListener('click', toggleRtl);

    // Initial RTL check
    const savedDir = localStorage.getItem('nexflow-dir') || 'ltr';
    document.documentElement.setAttribute('dir', savedDir);

    // 4. Password Visibility Toggle
    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', function () {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);

            const icon = this.querySelector('i') || this;
            if (type === 'text') {
                icon.setAttribute('data-lucide', 'eye-off');
            } else {
                icon.setAttribute('data-lucide', 'eye');
            }
            if (window.lucide) lucide.createIcons();
        });
    });

    // 5. Scroll to Top Logic
    const scrollTopBtn = document.getElementById('scroll-to-top');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.style.display = 'flex';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 6. Active Menu Highlighting
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";
    document.querySelectorAll('.dropdown-item').forEach(link => {
        if (link.getAttribute('href') === page) {
            link.classList.add('active');
            const dropdown = link.closest('.dropdown');
            if (dropdown) {
                const toggle = dropdown.querySelector('.dropdown-toggle');
                if (toggle && toggle.textContent.includes('Home')) {
                    toggle.style.color = 'var(--primary)';
                }
            }
        }
    });

    // 7. Mobile Hamburger Nav
    const hamburger = document.getElementById('hamburger-btn');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileNavPanel = document.getElementById('mobile-nav-panel');
    const mobileNavClose = document.getElementById('mobile-nav-close');

    function openMobileNav() {
        hamburger && hamburger.classList.add('open');
        mobileNavOverlay && mobileNavOverlay.classList.add('open');
        mobileNavPanel && mobileNavPanel.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
        hamburger && hamburger.classList.remove('open');
        mobileNavOverlay && mobileNavOverlay.classList.remove('open');
        mobileNavPanel && mobileNavPanel.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (hamburger) hamburger.addEventListener('click', openMobileNav);
    if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', closeMobileNav);
    if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);

    document.querySelectorAll('#mobile-nav-panel a').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    const sidebarToggleBtn = document.getElementById('sidebar-mobile-toggle');
    const sidebarCloseBtn = document.getElementById('sidebar-close');
    const dashSidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    function openSidebar() {
        dashSidebar && dashSidebar.classList.add('open');
        sidebarOverlay && sidebarOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        dashSidebar && dashSidebar.classList.remove('open');
        sidebarOverlay && sidebarOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', openSidebar);
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) closeSidebar();
        });
    });

});
