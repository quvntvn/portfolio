// La page d'entrée : une seule scène, deux rendus. À gauche de la barre elle s'affiche en caractères,
// comme l'ancien site ; à droite elle est en couleurs, comme le nouveau. Se charge après dessin.js.

const entree = $('#entree'), toile = $('#toile'), pinceau = toile.getContext('2d');
const calque = () => document.createElement('canvas').getContext('2d', { willReadFrequently: true });
const gFond = calque(), gPerso = calque();          // petites images : un pixel par caractère
const txtFond = $('#decor'), txtPerso = $('#perso');
const RAMPE = ' .:-=+*#%@';                          // du plus sombre au plus clair

let W = 0, H = 0, dpr = 1, U = 1;                    // U : pixels par unité de dessin
let uW = 0, uH = 0, uR = 0, uX = 0, uT = 0;          // en unités : largeur, hauteur, route, vélo, bas du titre
let cw = 6, ch = 10;                                 // taille d'un caractère
let coupe = .5, but = .5, tire = false, survol = null, dernierGeste = -9, depart = null;
let route = 0, dernier = 0, prochainTexte = 0, balance = .02;

function mesure() {
    W = entree.clientWidth; H = entree.clientHeight;
    dpr = Math.min(2, devicePixelRatio || 1);
    toile.width = W * dpr; toile.height = H * dpr;
    const petitEcran = W < 600;
    const nav = $('nav').getBoundingClientRect(), haut = $('.apres .sous').getBoundingClientRect().bottom + 14, bas = nav.top - (petitEcran ? 34 : 12);
    U = Math.min((bas - haut) / 178, W * (petitEcran ? .74 : .5) / 150);
    uW = W / U; uH = H / U; uX = uW / 2 - 4;
    uR = bas / U - 46;
    entree.style.setProperty('--poignee', (petitEcran ? nav.top - 27 : nav.top + nav.height / 2) + 'px');
    balance = (petitEcran ? 5 : 13) / W;
    uT = (haut - 10) / U;
    // la grille de caractères suit la vraie taille de la police
    const corps = clamp(H / 100, 6.5, 12);
    for (const p of [txtFond, txtPerso]) { p.style.fontSize = corps + 'px'; p.style.lineHeight = Math.round(corps) + 'px'; }
    txtPerso.textContent = 'M'.repeat(60);
    cw = txtPerso.getBoundingClientRect().width / 60 || corps * .6;
    ch = Math.round(corps);
    prochainTexte = 0;
}

/* ----- la scène ----- */
const vague = (k, h, base, c) => {
    F(c); g.beginPath(); g.moveTo(-5, uR);
    for (let x = -5; x <= uW + 8; x += 8) {
        const m = (x + route * k) * .011;
        g.lineTo(x, uR - base - h * (.5 + .32 * Math.sin(m) + .18 * Math.sin(m * 2.3 + 1.7)));
    }
    g.lineTo(uW + 8, uR); g.fill();
};

function paysage(couleur) {
    const sr = 46, sy = Math.max(uR - 118, uT + sr + 4);   // le soleil reste sous le titre
    if (couleur) {
        const q = g.createLinearGradient(0, 0, 0, uR - 10);
        q.addColorStop(0, '#245fa6'); q.addColorStop(.36, '#4f8cc6'); q.addColorStop(.66, '#a9cbe0'); q.addColorStop(1, '#ffdcb2');
        g.fillStyle = q; g.fillRect(0, 0, uW, uR);
        lueur(uX + 6, sy, Math.min(150, sy - uT + 30), [255, 246, 214], .8);
        g.fillStyle = '#fff3d2'; g.beginPath(); g.arc(uX + 6, sy, sr, 0, 7); g.fill();
    } else {
        g.strokeStyle = 'rgb(150 150 150)'; g.lineWidth = 5; g.beginPath(); g.arc(uX + 6, sy, sr, 0, 7); g.stroke();
    }
    const nu = couleur ? [255, 250, 244] : [62, 62, 62], tour = uW + 260;
    for (let i = 0; i < 6; i++) {
        const x = ((rnd(i + 3) * tour - route * .05 - t * 3) % tour + tour) % tour - 130;
        const k = .3 + rnd(i + 9) * .34;
        nuage(x, Math.max(uT + 58 * k + 3, uR - 74 - rnd(i + 20) * 64), k, nu, couleur ? .85 : 1);
    }
    vague(.05, 46, 34, couleur ? '#a9c0d8' : '#2a2a2a');
    vague(.12, 30, 16, couleur ? '#86a9b8' : '#454545');
    // maisons
    const o = route * .3;
    for (let j = Math.floor(o / 74) - 1; j < (o + uW) / 74 + 1; j++) {
        const x = j * 74 - o + rnd(j) * 14, l = 44 + rnd(j + 5) * 14, h = 24 + rnd(j + 8) * 12, y = uR - 12;
        R(x, y - h, l, h, couleur ? '#b9cbd6' : '#6a6a6a');
        P(couleur ? '#6f8ea6' : '#a0a0a0', x - 5, y - h, x + l * .28, y - h - 19, x + l * .72, y - h - 19, x + l + 5, y - h);
        R(x + l * .66, y - h - 25, 6, 12, couleur ? '#6f8ea6' : '#a0a0a0');
        R(x + 8, y - h + 8, 8, 10, couleur ? '#dfeaf0' : '#1c1c1c'); R(x + l - 18, y - h + 8, 8, 10, couleur ? '#dfeaf0' : '#1c1c1c');
    }
    R(0, uR - 14, uW, 16, '#86b45f');
    // arbres du bord de route
    for (let j = Math.floor(route / 128) - 1; j < (route + uW) / 128 + 1; j++) {
        const x = j * 128 - route + rnd(j + 40) * 60, h = 74 + rnd(j + 50) * 48;
        g.save(); g.translate(x, uR - 3);
        rnd(j + 60) > .66 ? peuplier(0, h * 1.35) : arbre(0, h);
        if (j % 2) buisson(34, 12);
        g.restore();
    }
    // route
    const r = 74;
    R(0, uR, uW, r, couleur ? '#4a4e59' : '#0a0a0a');
    R(0, uR + 4, uW, 2.8, '#eceae2'); R(0, uR + r - 6, uW, 2.8, '#eceae2');
    F('#f4f3ec'); for (let x = -((route % 76 + 76) % 76) - 76; x < uW + 76; x += 76) g.fillRect(x, uR + r * .47, 40, 3.6);
    R(0, uR + r, uW, uH - uR - r + 2, couleur ? '#7da657' : '#0a0a0a');
    for (let j = Math.floor(route * 1.06 / 27); j * 27 < route * 1.06 + uW; j++) {
        const x = j * 27 - route * 1.06 + rnd(j) * 18, y = uR + r + 3, h = 7 + rnd(j + 3) * 8, v = couleur ? '#5f8f4a' : '#8a8a8a';
        L(v, 2, x - 4, y, x - 7, y - h * .7); L(v, 2, x, y, x, y - h); L(v, 2, x + 4, y, x + 7, y - h * .8);
    }
}

const cycliste = () => { g.save(); g.translate(uX, uR + 46); velo(route / 30, 0); g.restore(); };

/* ----- rendu en couleurs, à droite de la barre ----- */
function peinsCouleurs(x) {
    if (x > W) return;
    g = pinceau; filtre = null;
    const u = dpr * U; g.setTransform(u, 0, 0, u, 0, 0);
    g.save(); g.beginPath(); g.rect(x / U - 2, 0, uW, uH); g.clip();
    paysage(true); cycliste(); g.restore();
}

/* ----- rendu en caractères, à gauche de la barre ----- */
const gris = (bas, haut) => (h, a) => {
    const c = hex(h), l = Math.pow((.3 * c[0] + .59 * c[1] + .11 * c[2]) / 255, .6), v = 255 * (bas + (haut - bas) * l) | 0;
    return `rgb(${v} ${v} ${v} / ${a ?? 1})`;
};
const grisFond = gris(0, .62), grisPerso = gris(.2, 1);

function ecrisCaracteres(x) {
    const co = Math.min(Math.ceil(W / cw), Math.ceil(x / cw) + 2), li = Math.ceil(H / ch);
    if (co < 2) { txtFond.textContent = txtPerso.textContent = ''; return; }
    for (const [ctx, f, d] of [[gFond, grisFond, () => paysage(false)], [gPerso, grisPerso, cycliste]]) {
        if (ctx.canvas.width !== co || ctx.canvas.height !== li) { ctx.canvas.width = co; ctx.canvas.height = li; }
        g = ctx; filtre = f; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, co, li);
        g.setTransform(U / cw, 0, 0, U / ch, 0, 0); d();
    }
    filtre = null;
    const A = gFond.getImageData(0, 0, co, li).data, B = gPerso.getImageData(0, 0, co, li).data, n = RAMPE.length - 1;
    let fond = '', perso = '';
    const trait = (dx, dy) => { const x = Math.abs(dx), y = Math.abs(dy); return x > 2.2 * y ? '|' : y > 2.2 * x ? '-' : dx * dy > 0 ? '/' : '\\'; };
    for (let j = 0, i = 0; j < li; j++) {
        for (let k = 0; k < co; k++, i += 4) {
            const d = k < co - 1 ? i + 4 : i, b = j < li - 1 ? i + co * 4 : i, m = j ? i - co * 4 : i, q = k ? i - 4 : i;
            if (B[i + 3] > 110) {
                const bord = Math.min(B[d + 3], B[b + 3], B[m + 3], B[q + 3]) < 110;
                perso += bord ? '#' : RAMPE[1 + Math.round(Math.pow(B[i] / 255, 1.5) * (n - 3))]; fond += ' ';
            } else {
                const dx = A[d] - A[i], dy = A[b] - A[i];
                perso += ' '; fond += Math.abs(dx) + Math.abs(dy) > 24 ? trait(dx, dy) : A[i] > 122 ? ':' : A[i] > 74 ? '.' : ' ';
            }
        }
        fond += '\n'; perso += '\n';
    }
    txtFond.textContent = fond; txtPerso.textContent = perso;
}

/* ----- la barre : elle suit la souris, le doigt, ou le lien choisi ----- */
function image(n) {
    const dt = clamp((n - dernier) / 1000, 0, .05); dernier = n;
    if (!calme.matches) { t += dt; route += dt * 118; }
    if (depart) {
        const k = clamp((n - depart.t0) / 620), e = k * k * (3 - 2 * k);
        coupe = mix(depart.de, depart.cote === 'avant' ? 1.01 : -.01, e);
        if (k >= 1 && !depart.fait) { depart.fait = true; location.href = depart.lien; }
    } else {
        if (!tire) {
            if (survol) but = survol === 'avant' ? .6 : .4;
            else if (t - dernierGeste > 3) but = .5 + (calme.matches ? 0 : Math.sin(t * .8) * balance);
        }
        coupe = calme.matches || tire ? but : coupe + (but - coupe) * (1 - Math.exp(-dt * 7));
    }
    const x = coupe * W;
    entree.style.setProperty('--x', x.toFixed(1) + 'px');
    peinsCouleurs(x);
    if (n >= prochainTexte) { prochainTexte = n + 70; ecrisCaracteres(x); }   // 14 images par seconde : l'ancien temps
    if (!calme.matches || depart || tire) requestAnimationFrame(image);
}
const relance = () => { if (calme.matches) requestAnimationFrame(image); };

const versCoupe = e => { but = clamp(e.clientX / W, .04, .96); dernierGeste = t; };
entree.addEventListener('pointerdown', e => {
    if (e.target.closest('a') || depart) return;
    tire = true; try { entree.setPointerCapture(e.pointerId); } catch {} versCoupe(e); relance();
});
entree.addEventListener('pointermove', e => { if (tire) versCoupe(e); });
for (const k of ['pointerup', 'pointercancel']) entree.addEventListener(k, () => { tire = false; dernierGeste = t; });

$$('.porte').forEach(a => {
    const cote = a.dataset.cote;
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { survol = cote; relance(); } });
    a.addEventListener('pointerleave', () => { survol = null; dernierGeste = t - 2; relance(); });
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { survol = cote; relance(); } });
    a.addEventListener('blur', () => { survol = null; relance(); });
    a.addEventListener('click', e => {
        if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || calme.matches) return;
        e.preventDefault(); if (depart) return;
        depart = { cote, lien: a.href, de: coupe, t0: performance.now() }; entree.classList.add('part');
    });
});
// retour en arrière : la page peut revenir telle quelle, on la remet au milieu
addEventListener('pageshow', e => { if (e.persisted) { depart = null; survol = null; coupe = but = .5; entree.classList.remove('part'); dernier = performance.now(); requestAnimationFrame(image); } });

new ResizeObserver(() => { mesure(); relance(); }).observe(entree);
mesure();
dernier = performance.now();
requestAnimationFrame(image);
