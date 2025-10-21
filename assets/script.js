document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.main-nav').forEach((nav, index) => {
        const btn = nav.querySelector('.hamburger');
        const menu = nav.querySelector('ul');

        if (!btn || !menu) return;

        if (!menu.id) menu.id = `nav-menu-${index}`;

        btn.setAttribute('aria-controls', menu.id);
        btn.setAttribute('aria-expanded', 'false');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = menu.classList.toggle('show');
            btn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target)) {
                if (menu.classList.contains('show')) {
                    menu.classList.remove('show');
                    btn.setAttribute('aria-expanded', 'false');
                }
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('show')) {
                menu.classList.remove('show');
                btn.setAttribute('aria-expanded', 'false');
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && menu.classList.contains('show')) {
                menu.classList.remove('show');
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    });
});