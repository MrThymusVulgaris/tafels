/* PR-preview (alleen in /preview/pr-__PR__/, niet in de echte app).
   Previews draaien op hetzelfde adres (origin) als de echte app en zouden dus dezelfde
   localStorage gebruiken. Dit script staat vóór alle andere scripts en geeft de preview
   eigen opslag: elke sleutel krijgt het voorvoegsel 'pv__PR__:'. Bij de eerste keer
   openen komt er een kopie van de gegevens van de echte app in; de echte app zelf wordt
   nooit aangeraakt. */
(function () {
    var N = '__PR__', SHA = '__SHA__', VER = '__VER__';
    var P = 'pv' + N + ':', META = 'pvmeta:', LIVE = 'tafels_';
    var MAX_PREVIEWS = 3;      // andere previews die bewaard blijven (oudste gaan weg)
    var MAX_CHARS = 1500000;   // alle previews samen; de echte app houdt zo genoeg ruimte

    function real(name) { try { return window[name]; } catch (e) { return null; } }
    var rl = real('localStorage'), rs = real('sessionStorage');

    function keysOf(s, re) {
        var out = [];
        for (var i = 0; i < s.length; i++) { var k = s.key(i); if (k != null && re.test(k)) out.push(k); }
        return out;
    }
    function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    var MINE = new RegExp('^' + esc(P));

    function wrap(s) {
        function mine() { return keysOf(s, MINE).map(function (k) { return k.slice(P.length); }); }
        var w = {
            getItem: function (k) { return s.getItem(P + k); },
            setItem: function (k, v) { s.setItem(P + k, String(v)); },
            removeItem: function (k) { s.removeItem(P + k); },
            clear: function () { mine().forEach(function (k) { s.removeItem(P + k); }); },
            key: function (i) { var m = mine(); return i >= 0 && i < m.length ? m[i] : null; }
        };
        Object.defineProperty(w, 'length', { get: function () { return mine().length; } });
        return w;
    }

    /* ---- huishouden: kopie maken, oude previews opruimen ---- */
    function size(s, keys) {
        var n = 0;
        keys.forEach(function (k) { n += k.length + (s.getItem(k) || '').length; });
        return n;
    }
    function clearPreview(nr) {
        keysOf(rl, new RegExp('^pv' + nr + ':')).forEach(function (k) { rl.removeItem(k); });
        rl.removeItem(META + nr);
    }
    function otherPreviews() {
        var seen = {};
        keysOf(rl, /^pv(\d+):|^pvmeta:\d+$/).forEach(function (k) {
            var m = /^pv(\d+):/.exec(k) || /^pvmeta:(\d+)$/.exec(k);
            if (m && m[1] !== N) seen[m[1]] = 1;
        });
        return Object.keys(seen).map(function (nr) {
            var t = 0;
            try { t = JSON.parse(rl.getItem(META + nr)).t || 0; } catch (e) {}
            return { nr: nr, t: t };
        }).sort(function (a, b) { return a.t - b.t; });
    }
    function fill(empty) {
        clearPreview(N);
        var live = keysOf(rl, new RegExp('^' + LIVE));
        var need = empty ? 0 : size(rl, live);
        var others = otherPreviews();
        function used() { return size(rl, keysOf(rl, /^pv\d+:/)); }
        while (others.length && (others.length > MAX_PREVIEWS || used() + need > MAX_CHARS)) {
            clearPreview(others.shift().nr);
        }
        var copied = false;
        if (!empty && used() + need <= MAX_CHARS) {
            try {
                live.forEach(function (k) { rl.setItem(P + k, rl.getItem(k)); });
                copied = true;
            } catch (e) { clearPreview(N); }
        }
        rl.setItem(META + N, JSON.stringify({ t: Date.now(), start: copied ? 'kopie' : 'leeg' }));
    }
    function touch() {
        var m = {};
        try { m = JSON.parse(rl.getItem(META + N)) || {}; } catch (e) {}
        m.t = Date.now();
        rl.setItem(META + N, JSON.stringify(m));
    }

    if (rl) {
        try {
            if (rl.getItem(META + N) == null) fill(false); else touch();
        } catch (e) {}
    }

    /* ---- opslag vervangen; lukt dat niet, dan start de preview niet ---- */
    var ok = true;
    try {
        if (rl) {
            var wl = wrap(rl);
            Object.defineProperty(window, 'localStorage', { configurable: true, enumerable: true, get: function () { return wl; } });
            ok = window.localStorage === wl && localStorage === wl;
        }
        if (rs) {
            var ws = wrap(rs);
            Object.defineProperty(window, 'sessionStorage', { configurable: true, enumerable: true, get: function () { return ws; } });
            ok = ok && window.sessionStorage === ws && sessionStorage === ws;
        }
    } catch (e) { ok = false; }
    if (!ok) {
        try { window.stop(); } catch (e) {}
        document.documentElement.innerHTML = '<body style="font:16px system-ui;padding:24px">' +
            'Deze preview kan zijn opslag niet scheiden van de echte app en start daarom niet.</body>';
        return;
    }

    /* ---- lipje 'PR nn · v1.NN.x' aan de linkerrand, met keuzes ---- */
    function badge() {
        if (document.getElementById('pv-badge')) return;
        var b = document.createElement('div');
        b.id = 'pv-badge';
        b.textContent = 'PR ' + N + (VER ? ' · ' + VER : '');
        b.setAttribute('role', 'button');
        // Smal lipje tegen de linkerrand, halverwege: zit niet over knoppen of het cijferblok.
        b.style.cssText = 'position:fixed;left:0;top:50%;transform:translateY(-50%) rotate(180deg);' +
            'writing-mode:vertical-rl;z-index:2147483647;font:700 10px/1 system-ui,sans-serif;letter-spacing:.5px;' +
            'color:#fff;background:rgba(220,38,38,.9);padding:8px 2px;border-radius:8px 0 0 8px;' +
            'box-shadow:0 1px 4px rgba(0,0,0,.35);cursor:pointer;user-select:none;-webkit-user-select:none;' +
            'touch-action:manipulation;';
        var panel = null;
        function stop(e) { e.stopPropagation(); }
        ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(function (t) {
            b.addEventListener(t, stop);
        });
        function button(text, act) {
            var x = document.createElement('button');
            x.type = 'button';
            x.textContent = text;
            x.style.cssText = 'display:block;width:100%;margin-top:8px;padding:10px;border:0;border-radius:10px;' +
                'font:600 14px system-ui,sans-serif;background:#eef2ff;color:#1e1b4b;cursor:pointer;';
            x.addEventListener('click', function (e) { e.stopPropagation(); act(); });
            return x;
        }
        function restart(empty) {
            try { fill(empty); } catch (e) {}
            try { wrap(rs).clear(); } catch (e) {}
            location.reload();
        }
        b.addEventListener('click', function (e) {
            e.stopPropagation();
            if (panel) { panel.remove(); panel = null; return; }
            panel = document.createElement('div');
            panel.style.cssText = 'position:fixed;left:22px;right:12px;top:50%;transform:translateY(-50%);' +
                'z-index:2147483647;max-width:360px;padding:14px;border-radius:14px;background:#fff;color:#0f172a;' +
                'font:14px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35);';
            ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(function (t) {
                panel.addEventListener(t, stop);
            });
            var t = document.createElement('div');
            t.innerHTML = '<b>Preview van PR ' + N + '</b>' + (VER ? ', ' + VER : '') + ' (' + SHA + ')<br>' +
                'Deze preview heeft eigen opslag. Wat je hier doet, raakt de echte app niet.';
            panel.appendChild(t);
            panel.appendChild(button('Opnieuw beginnen met kopie van de echte app', function () { restart(false); }));
            panel.appendChild(button('Leeg beginnen', function () { restart(true); }));
            panel.appendChild(button('Sluiten', function () { panel.remove(); panel = null; }));
            document.body.appendChild(panel);
        });
        document.body.appendChild(b);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge); else badge();
})();
