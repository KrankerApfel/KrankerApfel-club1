function getSiteRootUrl() {
    const pathname = window.location.pathname;
    const pagesPathIndex = pathname.indexOf('/pages/');
    const siteRootPath = pagesPathIndex === -1
        ? new URL('.', window.location.href).pathname
        : `${pathname.slice(0, pagesPathIndex)}/`;

    return new URL(siteRootPath, window.location.origin);
}

document.addEventListener('DOMContentLoaded', () => {
    const siteRootUrl = getSiteRootUrl();

    document.querySelectorAll('#sidebar a[href]').forEach((link) => {
        const href = link.getAttribute('href').trim();
        link.href = new URL(href, siteRootUrl).href;
    });

    const currentUrl = new URL(window.location.href);
    const matchingLinks = [...document.querySelectorAll('#sidebar a[href]')]
        .map((link) => ({ link, url: new URL(link.href) }))
        .filter(({ url }) => url.pathname === currentUrl.pathname);
    const activeLink = currentUrl.hash
        ? matchingLinks.find(({ url }) => url.hash === currentUrl.hash)
            || matchingLinks.find(({ url }) => !url.hash)
        : matchingLinks.find(({ url }) => !url.hash);

    if (activeLink) {
        activeLink.link.classList.add('active-page');
        const activePanel = activeLink.link.closest('.panel-section');
        activePanel?.classList.add('active');
        activePanel?.previousElementSibling?.setAttribute('aria-expanded', 'true');
    }

    document.querySelectorAll('.nav-main > li > a').forEach((link) => {
        const panel = link.nextElementSibling;
        if (!panel || !panel.classList.contains('panel-section')) {
            return;
        }

        link.setAttribute('aria-expanded', String(panel.classList.contains('active')));
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const isOpen = panel.classList.contains('active');
            document.querySelectorAll('.panel-section.active').forEach((openPanel) => {
                openPanel.classList.remove('active');
                openPanel.previousElementSibling?.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                panel.classList.add('active');
                link.setAttribute('aria-expanded', 'true');
            }
        });
    });

    const sidebar = document.querySelector('#sidebar');
    if (!sidebar || !window.matchMedia('(hover: hover)').matches) {
        document.body.classList.remove('sidebar-closed');
        return;
    }

    const closeSidebar = () => {
        if (!sidebar.matches(':hover') && !sidebar.contains(document.activeElement)) {
            document.body.classList.add('sidebar-closed');
        }
    };

    if (sidebar.matches(':hover')) {
        document.body.classList.remove('sidebar-closed');
    }

    sidebar.addEventListener('mouseenter', () => {
        document.body.classList.remove('sidebar-closed');
    });
    sidebar.addEventListener('mouseleave', closeSidebar);
    sidebar.addEventListener('focusin', () => {
        document.body.classList.remove('sidebar-closed');
    });
    sidebar.addEventListener('focusout', (event) => {
        if (!sidebar.contains(event.relatedTarget)) {
            closeSidebar();
        }
    });
});