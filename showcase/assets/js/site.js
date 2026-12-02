(function () {
    'use strict';

    // Sticky header: add a hairline + shadow once the page has scrolled.
    var header = document.querySelector('[data-site-header]');
    if (header) {
        var onScroll = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 8);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Scroll reveals. Content stays visible if this script or IntersectionObserver is unavailable.
    // Shared by the overview and project pages (header: [data-site-header], items: .reveal).
    var items = document.querySelectorAll('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('reveals-on');
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (item) { observer.observe(item); });
})();
