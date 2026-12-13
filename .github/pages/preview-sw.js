/* PR-preview (alleen in /preview/pr-__PR__/, niet in de echte app).
   Alle service workers op dit adres delen één lijst caches, en sw.js ruimt caches op die
   met 'tafels-v' beginnen. Daarom ziet deze preview alleen zijn eigen caches: elke naam
   krijgt het voorvoegsel 'pv__PR__:'. Zo ruimen de echte app en de preview elkaars
   caches nooit op. */
(function () {
    var P = 'pv__PR__:', real = self.caches;
    function own(keys) {
        return keys.filter(function (k) { return k.indexOf(P) === 0; }).map(function (k) { return k.slice(P.length); });
    }
    var w = {
        open: function (n) { return real.open(P + n); },
        has: function (n) { return real.has(P + n); },
        delete: function (n) { return real.delete(P + n); },
        keys: function () { return real.keys().then(own); },
        match: function (req, opts) {
            if (opts && opts.cacheName) return real.match(req, Object.assign({}, opts, { cacheName: P + opts.cacheName }));
            return w.keys().then(function (names) {
                return names.reduce(function (p, n) {
                    return p.then(function (r) { return r || real.open(P + n).then(function (c) { return c.match(req, opts); }); });
                }, Promise.resolve(undefined));
            });
        }
    };
    Object.defineProperty(self, 'caches', { configurable: true, enumerable: true, get: function () { return w; } });
})();

