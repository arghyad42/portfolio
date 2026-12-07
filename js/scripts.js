/*!
 * Arghya Das — Biology Research Portfolio Scripts
 */

window.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.querySelector('#mainNav');
    const scrollProgress = document.querySelector('#scrollProgress');

    // Navbar shrink & scroll progress bar
    const handleScroll = () => {
        if (mainNav) {
            mainNav.classList.toggle('navbar-shrink', window.scrollY > 24);
        }

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
            scrollProgress.style.width = `${pct}%`;
        }
    };

    handleScroll();
    document.addEventListener('scroll', handleScroll, { passive: true });

    // Activate Bootstrap scrollspy on the main nav element
    if (mainNav && typeof bootstrap !== 'undefined') {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 95,
        });
    }

    // Collapse responsive navbar when a nav link is clicked
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('#navbarResponsive');
    if (navbarToggler && navbarCollapse && typeof bootstrap !== 'undefined') {
        document.querySelectorAll('#navbarResponsive .nav-link, #navbarResponsive .btn-nav-cv').forEach((item) => {
            item.addEventListener('click', () => {
                if (window.getComputedStyle(navbarToggler).display !== 'none' && navbarCollapse.classList.contains('show')) {
                    const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
                    collapseInstance.hide();
                }
            });
        });
    }

    // Section reveal on scroll
    initializeSectionReveal();

    // Project filter pills
    initializeProjectFilters();

    // Figure lightbox modal
    initializeFigureLightbox();

    // Copy email button
    initializeCopyEmail();
});

function initializeSectionReveal() {
    const sections = document.querySelectorAll('section.portfolio-section');
    if (!('IntersectionObserver' in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((section) => {
        section.classList.add('reveal-section');
        observer.observe(section);
    });
}

function initializeProjectFilters() {
    const filterButtons = document.querySelectorAll('.project-filters .filter-pill');
    const projects = document.querySelectorAll('#projects .project-showcase');
    if (!filterButtons.length || !projects.length) {
        return;
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            projects.forEach((card) => {
                const tags = (card.dataset.tags || '').split(/\s+/);
                const matches = filter === 'all' || tags.includes(filter);
                card.classList.toggle('is-hidden', !matches);
            });
        });
    });
}

function initializeFigureLightbox() {
    const modalEl = document.querySelector('#figureLightboxModal');
    if (!modalEl || typeof bootstrap === 'undefined') {
        return;
    }

    const modal = new bootstrap.Modal(modalEl);
    const modalTitle = modalEl.querySelector('#lightboxModalTitle');
    const modalImg = modalEl.querySelector('#lightboxModalImg');
    const modalCaption = modalEl.querySelector('#lightboxModalCaption');
    const modalDoiBtn = modalEl.querySelector('#lightboxDoiBtn');

    document.querySelectorAll('.js-lightbox-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const { img, title, caption, doi } = trigger.dataset;
            modalTitle.textContent = title || 'Research Figure';
            modalImg.src = img || '';
            modalImg.alt = title || 'Research Figure';
            modalCaption.textContent = caption || '';

            if (doi) {
                modalDoiBtn.href = doi;
                modalDoiBtn.classList.remove('d-none');
            } else {
                modalDoiBtn.href = '#';
                modalDoiBtn.classList.add('d-none');
            }

            modal.show();
        });
    });
}

function initializeCopyEmail() {
    const copyBtn = document.querySelector('#copyEmailBtn');
    if (!copyBtn) {
        return;
    }

    const labelSpan = copyBtn.querySelector('span');
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email;
        if (!email) {
            return;
        }

        try {
            await navigator.clipboard.writeText(email);
            copyBtn.classList.add('copied');
            if (labelSpan) {
                labelSpan.textContent = 'Copied!';
            }

            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                copyBtn.classList.remove('copied');
                if (labelSpan) {
                    labelSpan.textContent = 'Copy Email';
                }
            }, 2000);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    });
}
