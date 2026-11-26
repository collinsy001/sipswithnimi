try {
    var t = localStorage.getItem('theme');
    if (t) document.documentElement.setAttribute('data-theme', t)
} catch (e) {}
(function() {
    document.querySelectorAll('.stars').forEach(function(stars, index) {
        var rating = [5, 5, 4, 5, 4, 5][index];
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', rating + ' out of 5 stars');
        stars.textContent = '★'.repeat(rating)
    });

    var r = document.documentElement,
        menu = document.getElementById('menu'),
        b = document.getElementById('burger'),
        th = document.getElementById('theme');

    function cur() {
        return r.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    }

    function lab() {
        th.setAttribute('aria-label', cur() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
    }
    lab();
    th.onclick = function() {
        var n = cur() === 'dark' ? 'light' : 'dark';
        r.setAttribute('data-theme', n);
        try {
            localStorage.setItem('theme', n)
        } catch (e) {}
        lab()
    };
    b.onclick = function() {
        var o = menu.classList.toggle('open');
        b.setAttribute('aria-expanded', o);
        b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu')
    };
    menu.onclick = function(e) {
        if (e.target.tagName === 'A') {
            menu.classList.remove('open');
            b.setAttribute('aria-expanded', false);
            b.setAttribute('aria-label', 'Open menu')
        }
    };
    var fs = document.querySelectorAll('.filters button'),
        cs = document.querySelectorAll('.card');
    fs.forEach(function(f) {
        f.onclick = function() {
            fs.forEach(function(x) {
                x.setAttribute('aria-pressed', x === f)
            });
            cs.forEach(function(c) {
                c.hidden = f.dataset.f !== 'all' && c.dataset.type !== f.dataset.f
            })
        }
    });
    var tg = document.getElementById('tgrid'),
        dots = document.getElementById('dots'),
        sl = tg.children;

    function pv() {
        return Math.max(1, Math.round(tg.clientWidth / sl[0].offsetWidth))
    }

    function stp() {
        return sl[1].offsetLeft - sl[0].offsetLeft
    }

    function pages() {
        return Math.ceil(sl.length / pv())
    }

    function build() {
        dots.innerHTML = '';
        for (var k = 0; k < pages(); k++) {
            (function(k) {
                var d = document.createElement('button');
                d.setAttribute('aria-label', 'Reviews page ' + (k + 1));
                d.onclick = function() {
                    tg.scrollTo({
                        left: k * pv() * stp()
                    })
                };
                dots.appendChild(d)
            })(k)
        }
        mark()
    }

    function mark() {
        var p = Math.min(pages() - 1, Math.round(tg.scrollLeft / (pv() * stp())));
        if (tg.scrollLeft + tg.clientWidth >= tg.scrollWidth - 4) p = pages() - 1;
        [].forEach.call(dots.children, function(d, j) {
            d.setAttribute('aria-current', j === p)
        })
    }
    document.getElementById('tprev').onclick = function() {
        tg.scrollBy({
            left: -pv() * stp()
        })
    };
    document.getElementById('tnext').onclick = function() {
        if (tg.scrollLeft + tg.clientWidth >= tg.scrollWidth - 4) tg.scrollTo({
            left: 0
        });
        else tg.scrollBy({
            left: pv() * stp()
        })
    };
    tg.addEventListener('scroll', mark, {
        passive: true
    });
    addEventListener('resize', build);
    build();
    document.getElementById('form').onsubmit = function(e) {
        e.preventDefault();
        var v = function(x) {
            return document.getElementById(x).value || '-'
        };
        var t = 'Hi Nimi! I\u2019d like to book drinks.\nName: ' + v('n') + '\nEvent: ' + v('t') + '\nDate: ' + v('d') + '\nGuests: ' + v('g') + '\nDrinks: ' + v('m');
        open('https://wa.me/2349052928815?text=' + encodeURIComponent(t), '_blank', 'noopener')
    };
})();
