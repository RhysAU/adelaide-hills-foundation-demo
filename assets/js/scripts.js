/*
 * Adelaide Hills Foundation
 * Small, dependency-free enhancements for the Publii theme.
 */
(function () {
    'use strict';

    var doc = document;
    var root = doc.documentElement;
    var body = doc.body;
    var themeStorageKey = 'ahf-theme';

    // JavaScript is available: swap the no-js fallback for the js-scoped styles.
    root.classList.remove('no-js');
    root.classList.add('js');

    function $(selector, context) {
        return (context || doc).querySelector(selector);
    }

    function $$(selector, context) {
        return Array.prototype.slice.call((context || doc).querySelectorAll(selector));
    }

    function focusableElements(container) {
        return $$(
            'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            container
        ).filter(function (element) {
            return element.offsetParent !== null;
        });
    }

    /* ---------------------------------------------------------------------
       Mobile navigation
       --------------------------------------------------------------------- */

    var nav = $('.js-nav');
    var menuToggle = $('.js-menu-toggle');
    var menuClose = $('.js-menu-close');
    var lastFocusedElement = null;

    function openNav() {
        if (!nav || !menuToggle) {
            return;
        }

        lastFocusedElement = doc.activeElement;
        nav.classList.add('is-open');
        body.classList.add('nav-open');
        menuToggle.setAttribute('aria-expanded', 'true');

        var firstLink = focusableElements(nav)[0];
        if (firstLink) {
            window.setTimeout(function () {
                firstLink.focus();
            }, 120);
        }
    }

    function closeNav(restoreFocus) {
        if (!nav || !menuToggle) {
            return;
        }

        nav.classList.remove('is-open');
        body.classList.remove('nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');

        $$('.main-nav li.is-open', nav).forEach(function (item) {
            item.classList.remove('is-open');
            var toggle = $('.js-submenu-toggle', item);
            if (toggle) {
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        if (restoreFocus !== false) {
            var focusTarget = lastFocusedElement && lastFocusedElement.focus ? lastFocusedElement : menuToggle;
            focusTarget.focus();
        }
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            if (nav.classList.contains('is-open')) {
                closeNav();
            } else {
                openNav();
            }
        });
    }

    if (menuClose) {
        menuClose.addEventListener('click', function () {
            closeNav();
        });
    }

    if (nav) {
        // Close the drawer when a menu link is followed.
        $$('a', nav).forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.matchMedia('(max-width: 64em)').matches) {
                    closeNav(false);
                }
            });
        });

        // Tap outside the drawer to close it.
        doc.addEventListener('click', function (event) {
            if (!body.classList.contains('nav-open')) {
                return;
            }

            if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
                closeNav();
            }
        });
    }

    /* ---------------------------------------------------------------------
       Submenus
       --------------------------------------------------------------------- */

    $$('.js-submenu-toggle').forEach(function (toggle) {
        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();

            var item = toggle.closest('li');
            if (!item) {
                return;
            }

            var isOpen = item.classList.contains('is-open');
            var siblingItems = $$('li.is-open', item.parentElement);

            siblingItems.forEach(function (sibling) {
                if (sibling !== item) {
                    sibling.classList.remove('is-open');
                    var siblingToggle = $('.js-submenu-toggle', sibling);
                    if (siblingToggle) {
                        siblingToggle.setAttribute('aria-expanded', 'false');
                    }
                }
            });

            item.classList.toggle('is-open', !isOpen);
            toggle.setAttribute('aria-expanded', String(!isOpen));
        });
    });

    // Keep desktop submenu state in sync with keyboard focus.
    $$('.main-nav__list > li.has-submenu').forEach(function (item) {
        item.addEventListener('focusout', function (event) {
            if (!item.contains(event.relatedTarget)) {
                item.classList.remove('is-open');
                var toggle = $('.js-submenu-toggle', item);
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    var desktopQuery = window.matchMedia('(min-width: 64.0625em)');
    function handleDesktopChange(event) {
        if (event.matches) {
            closeNav(false);
        }
    }

    if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (desktopQuery.addListener) {
        desktopQuery.addListener(handleDesktopChange);
    }

    /* ---------------------------------------------------------------------
       Search panel
       --------------------------------------------------------------------- */

    var searchPanel = $('.js-search');
    var searchOpen = $('.js-search-open');
    var searchClose = $('.js-search-close');

    function openSearch() {
        if (!searchPanel || !searchOpen) {
            return;
        }

        if (nav && nav.classList.contains('is-open')) {
            closeNav(false);
        }

        searchPanel.hidden = false;
        body.classList.add('search-open');
        searchOpen.setAttribute('aria-expanded', 'true');

        var field = $('input[type="search"], input[type="text"], input:not([type="hidden"])', searchPanel);
        if (field) {
            window.setTimeout(function () {
                field.focus();
            }, 40);
        }
    }

    function closeSearch(restoreFocus) {
        if (!searchPanel || !searchOpen) {
            return;
        }

        searchPanel.hidden = true;
        body.classList.remove('search-open');
        searchOpen.setAttribute('aria-expanded', 'false');

        if (restoreFocus !== false) {
            searchOpen.focus();
        }
    }

    if (searchOpen) {
        searchOpen.addEventListener('click', function () {
            if (searchPanel.hidden) {
                openSearch();
            } else {
                closeSearch();
            }
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', function () {
            closeSearch();
        });
    }

    if (searchPanel) {
        doc.addEventListener('click', function (event) {
            if (searchPanel.hidden) {
                return;
            }

            if (!searchPanel.contains(event.target) && !searchOpen.contains(event.target)) {
                closeSearch(false);
            }
        });
    }

    /* ---------------------------------------------------------------------
       Colour scheme toggle
       --------------------------------------------------------------------- */

    var themeToggle = $('.js-theme-toggle');
    var themeMeta = doc.querySelector('meta[name="theme-color"]');
    var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function resolvedTheme() {
        var explicit = root.getAttribute('data-theme');
        if (explicit === 'light' || explicit === 'dark') {
            return explicit;
        }

        return darkQuery.matches ? 'dark' : 'light';
    }

    function syncThemeMeta(theme) {
        if (themeMeta) {
            themeMeta.setAttribute('content', theme === 'dark' ? '#0b1d17' : '#184939');
        }

        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
            themeToggle.setAttribute(
                'title',
                theme === 'dark' ? 'Switch to light colour scheme' : 'Switch to dark colour scheme'
            );
        }
    }

    function setTheme(theme, persist) {
        root.setAttribute('data-theme', theme);
        syncThemeMeta(theme);

        if (persist) {
            try {
                window.localStorage.setItem(themeStorageKey, theme);
            } catch (error) {
                // Storage may be unavailable in private browsing contexts.
            }
        }
    }

    if (themeToggle) {
        syncThemeMeta(resolvedTheme());

        themeToggle.addEventListener('click', function () {
            var next = resolvedTheme() === 'dark' ? 'light' : 'dark';
            setTheme(next, true);
        });
    }

    function handleSchemeChange() {
        if (themeToggle && !root.getAttribute('data-theme')) {
            syncThemeMeta(resolvedTheme());
        }
    }

    if (darkQuery.addEventListener) {
        darkQuery.addEventListener('change', handleSchemeChange);
    } else if (darkQuery.addListener) {
        darkQuery.addListener(handleSchemeChange);
    }

    /* ---------------------------------------------------------------------
       Sticky header and back-to-top
       --------------------------------------------------------------------- */

    var header = $('.js-header');
    var backToTop = $('.js-back-to-top');
    var ticking = false;

    function updateScrollState() {
        var scrollTop = window.pageYOffset || root.scrollTop;

        if (header) {
            header.classList.toggle('is-scrolled', scrollTop > 12);
        }

        if (backToTop) {
            backToTop.classList.toggle('is-visible', scrollTop > 700);
        }

        ticking = false;
    }

    function requestScrollUpdate() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateScrollState);
        }
    }

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    updateScrollState();

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? 'auto' : 'smooth'
            });
        });
    }

    /* ---------------------------------------------------------------------
       Reading time
       --------------------------------------------------------------------- */

    var readingTimeElements = $$('[data-reading-time]');
    var entryBody = $('.js-entry-body');

    if (readingTimeElements.length && entryBody) {
        var words = (entryBody.textContent || '').trim().split(/\s+/).filter(Boolean).length;
        var minutes = Math.max(1, Math.ceil(words / 220));

        readingTimeElements.forEach(function (element) {
            var label = element.getAttribute('data-min-read') || 'min read';
            element.textContent = minutes + ' ' + label;
            element.hidden = false;
        });
    }

    /* ---------------------------------------------------------------------
       Copy link
       --------------------------------------------------------------------- */

    function legacyCopy(text) {
        var textarea = doc.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        doc.body.appendChild(textarea);
        textarea.select();

        try {
            doc.execCommand('copy');
        } catch (error) {
            // Nothing more we can do; the link remains selectable.
        }

        doc.body.removeChild(textarea);
    }

    $$('.js-copy-link').forEach(function (button) {
        button.addEventListener('click', function () {
            var rawUrl = button.getAttribute('data-url') || window.location.href;
            var url = rawUrl;

            try {
                var resolved = new URL(rawUrl, window.location.href);

                // Only copy http(s) targets; anything else falls back to the
                // current page URL so the clipboard can never carry a
                // scheme-injected value.
                if (resolved.protocol === 'http:' || resolved.protocol === 'https:') {
                    url = resolved.href;
                } else {
                    url = window.location.href;
                }
            } catch (error) {
                // Keep the original value when URL resolution is unavailable.
            }

            var label = button.getAttribute('data-copied-label') || 'Copied';
            var textNode = $('span', button);

            function showCopied() {
                if (!textNode) {
                    return;
                }

                if (!textNode.getAttribute('data-original-label')) {
                    textNode.setAttribute('data-original-label', textNode.textContent);
                }

                textNode.textContent = label;
                button.classList.add('is-copied');

                window.setTimeout(function () {
                    textNode.textContent = textNode.getAttribute('data-original-label');
                    button.classList.remove('is-copied');
                }, 2200);
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(showCopied, function () {
                    legacyCopy(url);
                    showCopied();
                });
            } else {
                legacyCopy(url);
                showCopied();
            }
        });
    });

    /* ---------------------------------------------------------------------
       Keyboard controls
       --------------------------------------------------------------------- */

    doc.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' && event.key !== 'Esc') {
            return;
        }

        if (searchPanel && !searchPanel.hidden) {
            closeSearch();
            return;
        }

        if (body.classList.contains('nav-open')) {
            closeNav();
        }
    });

    /* ---------------------------------------------------------------------
       Focus containment for the mobile drawer
       --------------------------------------------------------------------- */

    if (nav) {
        nav.addEventListener('keydown', function (event) {
            if (event.key !== 'Tab' || !nav.classList.contains('is-open')) {
                return;
            }

            var items = focusableElements(nav);
            if (!items.length) {
                return;
            }

            var first = items[0];
            var last = items[items.length - 1];

            if (event.shiftKey && doc.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && doc.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    /*
     * Publii theme switcher compatibility hook. The theme stores its own
     * preference so the choice survives reloads even when the site-wide
     * switcher is disabled.
     */
    window.ahfTheme = {
        set: function (theme) {
            if (theme !== 'light' && theme !== 'dark') {
                return;
            }

            setTheme(theme, true);
        },
        sync: syncThemeMeta
    };
}());
