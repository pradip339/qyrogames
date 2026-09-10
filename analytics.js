(function () {
    var isLocal = window.location.hostname === 'localhost' || 
                  window.location.hostname === '127.0.0.1' || 
                  window.location.protocol === 'file:';

    if (!isLocal) {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-D7TBFXEC4B';
        (document.head || document.documentElement).appendChild(s);

        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', 'G-D7TBFXEC4B');
    } else {
        // Dual Mode helper for local development navigation
        document.addEventListener('DOMContentLoaded', function () {
            document.addEventListener('click', function (e) {
                var link = e.target.closest('a');
                if (!link) return;
                var href = link.getAttribute('href');
                if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('javascript:')) return;

                if (href === '/' || href === '') {
                    e.preventDefault();
                    window.location.href = 'index.html';
                } else if (href.startsWith('/') && !href.includes('.')) {
                    if (!href.startsWith('/game/') && !href.startsWith('/details/')) {
                        e.preventDefault();
                        window.location.href = href.replace(/^\//, '') + '.html';
                    }
                }
            });
        });
    }
})();
