// Proef op een (nagebootste) telefoon: neemt de nieuwe app de voortgang uit de oude app in Chrome echt mee?
// Serveert de repo op poort 8080 als "oude app", speelt de verhuizing na en controleert de schil.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, extname, normalize } from 'node:path';

const PKG = 'com.tafelsoefenen.app.test', ROOT = process.cwd(), OUT = 'proef';
mkdirSync(OUT, { recursive: true });
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 60000 }).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (name) => writeFileSync(join(OUT, name + '.png'), execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1 << 28 }));
let failed = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'OK  ' : 'FOUT'} ${name} ${extra}`); if (!ok) failed++; };

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.md': 'text/plain' };
const server = createServer((q, s) => {
    const f = join(ROOT, normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)));
    if (!f.startsWith(ROOT) || !existsSync(f) || statSync(f).isDirectory()) { s.statusCode = 404; return s.end(); }
    s.setHeader('content-type', TYPES[extname(f)] || 'application/octet-stream');
    s.end(readFileSync(f));
}).listen(8080);

// Klein stukje van het DevTools-protocol: code uitvoeren in een pagina van Chrome of van onze WebView
async function page(socket, port, match, tries = 40) {
    for (let i = 0; i < tries; i++, await sleep(1000)) {
        try {
            adb('forward', `tcp:${port}`, `localabstract:${socket()}`);
            const list = await (await fetch(`http://127.0.0.1:${port}/json`, { signal: AbortSignal.timeout(5000) })).json();
            const t = list.find((x) => x.type === 'page' && match(x.url));
            if (!t) continue;
            const ws = new WebSocket(t.webSocketDebuggerUrl);
            await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
            let id = 0;
            const wait = new Map();
            ws.onmessage = (m) => { const d = JSON.parse(m.data); if (wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
            return {
                url: t.url,
                eval: (expression) => new Promise((ok, no) => {
                    const n = ++id;
                    const timer = setTimeout(() => no(new Error('geen antwoord op: ' + expression.slice(0, 80))), 60000);
                    wait.set(n, (d) => {
                        clearTimeout(timer);
                        if (d.error || d.result.exceptionDetails) no(new Error(JSON.stringify(d.error || d.result.exceptionDetails)));
                        else ok(d.result.result.value);
                    });
                    ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true, userGesture: true } }));
                }),
                close: () => ws.close(),
            };
        } catch (e) { /* nog niet klaar */ }
    }
    throw new Error(`pagina niet gevonden (${socket()})`);
}
const chrome = (match) => page(() => 'chrome_devtools_remote', 9222, match);
const app = () => page(() => 'webview_devtools_remote_' + adb('shell', 'pidof', PKG), 9223, (u) => u.includes('appassets'));
async function until(p, expression, tries = 25) {
    for (let i = 0; i < tries; i++, await sleep(400)) { try { if (await p.eval(expression)) return true; } catch (e) { /* pagina laadt */ } }
    return false;
}
// Chrome kan eerst vragen of de app geopend mag worden
async function bevestig() {
    if (front().includes(PKG)) return;
    shot('2b-chrome-vraagt');
    adb('shell', 'uiautomator dump /sdcard/ui.xml');
    const ui = adb('shell', 'cat /sdcard/ui.xml');
    const m = /text="(?:Continue|Open|Doorgaan|Openen)"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(ui);
    console.log('Chrome vraagt om bevestiging:', !!m);
    if (m) { adb('shell', 'input', 'tap', String((+m[1] + +m[3]) / 2), String((+m[2] + +m[4]) / 2)); await sleep(4000); }
}
// Kort na de eerste start van de telefoon ververst Google Play-services zichzelf. Android sluit dan elke app mee af die
// er op dat moment iets van gebruikt (hier: een lettertype). Dat ligt niet aan de app, dus alleen dan start de proef hem opnieuw.
const pid = () => adb('shell', `pidof ${PKG} || true`);
const meegesleept = (p, log) => log.split('\n').some((l) => l.includes(`Killing ${p}:${PKG}/`) && l.includes('in dying proc com.google.android.gms'));
const front = () => adb('shell', 'dumpsys activity activities | grep -E "topResumedActivity|ResumedActivity"').split('\n')[0];

try {
    adb('reverse', 'tcp:8080', 'tcp:8080');
    // Chrome zonder welkomstscherm
    adb('shell', "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line");
    adb('shell', 'pm grant com.android.chrome android.permission.POST_NOTIFICATIONS');   // anders vraagt Chrome daar eerst om
    adb('shell', 'am set-debug-app --persistent com.android.chrome');

    // 1. De oude app in Chrome, met drie profielen
    adb('shell', "am start -a android.intent.action.VIEW -d 'http://localhost:8080/index.html' com.android.chrome");
    let c = await chrome((u) => u.includes('localhost:8080'));
    await until(c, "document.readyState === 'complete'");
    await c.eval(`(() => {
        const L = localStorage; L.clear();
        L.setItem('tafels_lang_v1', 'nl');
        const names = ['Sanne', 'Bram', 'Zoë'];
        L.setItem('tafels_profiles_v1', JSON.stringify({ list: names.map((name, i) => ({ id: 'p' + i, name, avatar: '🦊' })), last: 'p1', legacyDone: true }));
        names.forEach((n, i) => {
            // Uitleg en nieuws al gezien, anders ligt er een venster over het startscherm
            L.setItem('tafels_p' + i + '_seenv', '999');
            L.setItem('tafels_p' + i + '_shopann', '1');
            L.setItem('tafels_p' + i + '_boost', JSON.stringify({ intro: true, btnSeen: true }));
            L.setItem('tafels_p' + i + '_xp', JSON.stringify({ xp: 100 + i, level: 10 + i }));
            L.setItem('tafels_p' + i + '_rlog', JSON.stringify(Array.from({ length: 300 }, (_, k) => ({ t: 1766000000 + k * 977, at: Array.from({ length: 20 }, () => Math.floor(Math.random() * 90)), xp: Math.floor(Math.random() * 900) }))));
        });
        return true;
    })()`);
    const before = await c.eval("JSON.stringify(Object.keys(localStorage).filter((k) => /^tafels_p\\d_(xp|rlog|seenv)$/.test(k)).sort().map((k) => [k, localStorage.getItem(k)]))");
    c.close();
    adb('shell', 'input keyevent KEYCODE_HOME');   // Chrome naar de achtergrond, zoals op een echte telefoon
    await sleep(4000);

    // 2. De nieuwe app: leeg, stelt de vraag
    adb('shell', `am start -W -n ${PKG}/com.tafelsoefenen.app.MainActivity`);
    const eerste = pid();
    let a = await app();
    check('app start uit het pakket', await until(a, "!!document.getElementById('mv-yes')"), a.url);
    check('vraag in de taal van de telefoon', await a.eval("document.getElementById('mv-yes').textContent") === 'Yes, bring everything');
    check('eigen opslag is leeg', await a.eval("!localStorage.getItem('tafels_profiles_v1')"));
    check('geen service worker nodig', await a.eval("navigator.serviceWorker.getRegistrations().then((r) => r.length === 0)"));
    check('changelog leesbaar', await a.eval("fetch('./CHANGELOG.nl.md').then((r) => r.ok)"));
    check('geen internettoestemming', !adb('shell', 'dumpsys', 'package', PKG).includes('android.permission.INTERNET'));
    await sleep(6000);
    if (pid() !== eerste && meegesleept(eerste, adb('logcat', '-d', '-s', 'ActivityManager:I'))) {
        console.log('Google Play-services herstartte en Android sloot de app mee af: app opnieuw gestart');
        a.close();
        adb('shell', `am start -W -n ${PKG}/com.tafelsoefenen.app.MainActivity`);
        a = await app();
        check('app start opnieuw', await until(a, "!!document.getElementById('mv-yes')"));
        await sleep(6000);
    }
    shot('1-vraag');

    // 3. Verhuizen: app -> Chrome -> app
    await a.eval("document.getElementById('mv-yes').click()");
    const browsers = JSON.parse(await a.eval('TafelsApp.browsers()'));
    check('Chrome staat in de lijst met browsers', browsers.some((b) => b.p === 'com.android.chrome'), JSON.stringify(browsers));
    if (browsers.length > 1) await a.eval(`document.getElementById('mv-b${browsers.findIndex((b) => b.p === 'com.android.chrome')}').click()`);
    a.close();
    c = await chrome((u) => u.includes('verhuis='));
    check('oude app toont de knop', await until(c, "!!document.getElementById('mv-go')"));
    await sleep(4000);
    shot('2-oude-app');
    await c.eval("document.getElementById('mv-go').click()").catch(() => {});
    c.close();
    await sleep(4000);
    await bevestig();
    check('terug in de nieuwe app', front().includes(PKG), front());
    a = await app();
    check('profielen staan er', await until(a, "document.querySelectorAll('.pf-main').length === 3"));
    const after = await a.eval("JSON.stringify(Object.keys(localStorage).filter((k) => /^tafels_p\\d_(xp|rlog|seenv)$/.test(k)).sort().map((k) => [k, localStorage.getItem(k)]))");
    check('voortgang is precies gelijk', after === before, `${before.length} tekens`);
    shot('3-profielen');

    check('melding noemt de profielen', await until(a, "!!document.getElementById('mv') && document.querySelector('.mv-txt').textContent.includes(JSON.parse(localStorage.getItem('tafels_profiles_v1')).list[0].name)"));
    await a.eval("document.getElementById('mv-close').click()");

    // 4. Een vreemde link mag niets veranderen
    adb('shell', `am start -a android.intent.action.VIEW -d 'tafelsoefenen://verhuis?c=${'0'.repeat(24)}\\&d=abc' ${PKG}`);
    await sleep(1500);
    check('vreemde link doet niets', await a.eval("document.querySelectorAll('.pf-main').length === 3 && !document.getElementById('mv')"));

    // 5. Schil: in beeld/uit beeld, scherm aan, terugknop, bewaren na afsluiten
    check('scherm aan houden werkt', await a.eval("navigator.wakeLock.request('screen').then((w) => w.release().then(() => true), (e) => String(e))") === true);
    await a.eval("window.__v = []; document.addEventListener('visibilitychange', () => window.__v.push(document.hidden)); true");
    adb('shell', 'input keyevent KEYCODE_HOME'); await sleep(2500);
    adb('shell', `am start -W -n ${PKG}/com.tafelsoefenen.app.MainActivity`); await sleep(1500);
    const vis = await a.eval('JSON.stringify(window.__v)');
    check('app merkt dat hij uit beeld gaat', vis === '[true,false]', vis);

    const size = /(\d+)x(\d+)/.exec(adb('shell', 'wm size'));
    const tap = async (sel) => {
        const r = JSON.parse(await a.eval(`(() => { const e = document.querySelector('${sel}'), r = e.getBoundingClientRect(); return JSON.stringify({ x: (r.left + r.width / 2) * devicePixelRatio, y: (r.top + r.height / 2) * devicePixelRatio, h: innerHeight * devicePixelRatio }); })()`));
        const top = top0(); adb('shell', 'input', 'tap', String(Math.round(r.x)), String(Math.round(r.y + top)));
        await sleep(1500);
    };
    // Waar de WebView op het scherm begint (onder de statusbalk), uit de lijst met vensteronderdelen
    const top0 = () => { const m = /android\.webkit\.WebView\{[^}]*? \d+,(\d+)-\d+,\d+[^}]*\}/.exec(adb('shell', `dumpsys activity ${PKG}/com.tafelsoefenen.app.MainActivity`)); return m ? +m[1] : 0; };
    console.log('scherm', size && size[0], 'app begint op', top0());
    const scr = () => a.eval('document.body.dataset.scr');
    await tap('.pf-main');
    await sleep(2500);
    shot('4-startscherm');
    check('tik opent het startscherm', await scr() === 'start', await scr());
    await tap('#hero-profile');
    check('tik opent het profiel', await scr() === 'profile', await scr());
    adb('shell', 'input keyevent KEYCODE_BACK'); await sleep(1200);
    check('terug: profiel -> start', await scr() === 'start', await scr());
    adb('shell', 'input keyevent KEYCODE_BACK'); await sleep(1500);
    check('terug: start -> profielkeuze', await scr() === 'profiles', await scr());
    adb('shell', 'input keyevent KEYCODE_BACK'); await sleep(1500);
    check('terug op de profielkeuze sluit de app', !front().includes(PKG), front());
    a.close();

    adb('shell', `am force-stop ${PKG}`);
    adb('shell', `am start -W -n ${PKG}/com.tafelsoefenen.app.MainActivity`);
    a = await app();
    check('voortgang blijft na afsluiten', await until(a, "document.querySelectorAll('.pf-main').length === 3"));

    // 6. Back-up bewaren opent het bewaarvenster van Android
    await a.eval("TafelsApp.saveFile('tafels-backup-proef.txt', '{}'); true");
    await sleep(3000);
    shot('5-bewaren');
    check('bewaarvenster opent', /documentsui/i.test(front()), front());
    adb('shell', 'input keyevent KEYCODE_BACK'); await sleep(1500);
    await a.eval("TafelsApp.shareFile('tafels-backup-proef.txt', '{}'); true");
    await sleep(3000);
    shot('6-delen');
    check('deelvenster opent', !front().includes(PKG), front());
    a.close();

    // 7. Android sluit de app terwijl de browser open staat, voordat de WebView iets op schijf zette
    adb('shell', `am force-stop ${PKG}`);
    adb('shell', `am start -W -n ${PKG}/com.tafelsoefenen.app.MainActivity`);
    a = await app();
    await until(a, "document.querySelectorAll('.pf-main').length === 3");
    await a.eval("document.getElementById('bk-move').click()");
    if (browsers.length > 1) await a.eval(`document.getElementById('mv-b${browsers.findIndex((b) => b.p === 'com.android.chrome')}').click()`);
    const code = await a.eval("(() => { const c = localStorage.getItem('mv_code'); localStorage.removeItem('mv_code'); return c; })()");
    a.close();
    c = await chrome((u) => u.includes('verhuis=' + code));
    await until(c, "!document.getElementById('mv-go').hidden");
    adb('shell', `am force-stop ${PKG}`);
    await c.eval("document.getElementById('mv-go').click()").catch(() => {});
    c.close();
    await sleep(4000);
    await bevestig();
    a = await app();
    check('meenemen lukt ook als Android de app sluit', await until(a, "!document.getElementById('bk-confirm').classList.contains('hidden')"));
    shot('7-na-sluiten');
    a.close();
} catch (e) {
    check('proef liep door', false, e.stack);
    try { shot('fout'); } catch (e2) { /* geen beeld */ }
}
server.close();
console.log(failed ? `${failed} fout(en)` : 'Alles goed');
process.exit(failed ? 1 : 0);
