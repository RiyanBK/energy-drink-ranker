// ─────────────────────────────────────────────────────────────
// DRINKS DATABASE
// Drop matching photos into assets/ using the filename listed
// below. Until a photo exists the card shows a gradient + abbrev.
// ─────────────────────────────────────────────────────────────
const DRINKS = [
    // Monster
    { id:1,  brand:"Monster",  name:"Original",                color:"#0c1a0c", accent:"#00d96d", img:"assets/monster-original.jpeg" },
    { id:2,  brand:"Monster",  name:"Ultra White",              color:"#181818", accent:"#e0e0e0", img:"assets/monster-ultra-white.jpg" },
    { id:3,  brand:"Monster",  name:"Ultra Blue",               color:"#080d1a", accent:"#00b4d8", img:"assets/monster-ultra-blue.jpg" },
    { id:4,  brand:"Monster",  name:"Ultra Red",                color:"#1a0808", accent:"#ff3040", img:"assets/monster-ultra-red.jpg" },
    { id:5,  brand:"Monster",  name:"Ultra Gold",               color:"#1a1500", accent:"#ffd700", img:"assets/monster-ultra-gold.jpg" },
    { id:6,  brand:"Monster",  name:"Mango Loco",               color:"#1a1000", accent:"#ff9500", img:"assets/monster-mango-loco.jpg" },
    { id:7,  brand:"Monster",  name:"Pipeline Punch",           color:"#1a080f", accent:"#ff6b9d", img:"assets/monster-pipeline-punch.jpg" },
    { id:8,  brand:"Monster",  name:"Pacific Punch",            color:"#1a0808", accent:"#ff4757", img:"assets/monster-pacific-punch.jpg" },
    { id:9,  brand:"Monster",  name:"Ultra Watermelon",         color:"#1a0010", accent:"#ff69b4", img:"assets/monster-ultra-watermelon.jpg" },
    { id:10, brand:"Monster",  name:"Java Mean Bean",           color:"#140c00", accent:"#c8a96e", img:"assets/monster-java-mean-bean.jpg" },

    // Red Bull
    { id:11, brand:"Red Bull", name:"Original",                 color:"#1a0000", accent:"#cc2200", img:"assets/redbull-original.jpg" },
    { id:12, brand:"Red Bull", name:"Sugar Free",               color:"#00091a", accent:"#0066cc", img:"assets/redbull-sugar-free.jpg" },
    { id:13, brand:"Red Bull", name:"Blueberry",                color:"#00001a", accent:"#4169e1", img:"assets/redbull-blueberry.jpg" },
    { id:14, brand:"Red Bull", name:"Watermelon",               color:"#1a0008", accent:"#ff4d6d", img:"assets/redbull-watermelon.jpg" },
    { id:15, brand:"Red Bull", name:"Tropical",                 color:"#1a1500", accent:"#ffd700", img:"assets/redbull-tropical.jpg" },
    { id:16, brand:"Red Bull", name:"Coconut Berry",            color:"#001a0d", accent:"#00cc88", img:"assets/redbull-coconut-berry.jpg" },
    { id:17, brand:"Red Bull", name:"Curuba Elderflower",        color:"#0a1a00", accent:"#aadd44", img:"assets/redbull-curuba-elderflower.jpg" }, // discontinued

    // Celsius
    { id:18, brand:"Celsius",  name:"Sparkling Orange",         color:"#1a0800", accent:"#ff6b35", img:"assets/celsius-sparkling-orange.jpg" },
    { id:19, brand:"Celsius",  name:"Wild Berry",               color:"#0d001a", accent:"#9b59b6", img:"assets/celsius-wild-berry.jpg" },
    { id:20, brand:"Celsius",  name:"Watermelon Lemonade",      color:"#1a0010", accent:"#ff69b4", img:"assets/celsius-watermelon-lemonade.jpg" },
    { id:21, brand:"Celsius",  name:"Kiwi Guava",               color:"#001a00", accent:"#7ed321", img:"assets/celsius-kiwi-guava.jpg" },
    { id:22, brand:"Celsius",  name:"Peach Vibe",               color:"#1a1000", accent:"#f4a460", img:"assets/celsius-peach-vibe.jpg" },
    { id:23, brand:"Celsius",  name:"Arctic Vibe",              color:"#00101a", accent:"#00bcd4", img:"assets/celsius-arctic-vibe.jpg" },

    // Bang
    { id:24, brand:"Bang",     name:"Black Cherry Vanilla",     color:"#1a0010", accent:"#dc143c", img:"assets/bang-black-cherry-vanilla.jpg" },
    { id:25, brand:"Bang",     name:"Blue Razz",                color:"#00081a", accent:"#4169e1", img:"assets/bang-blue-razz.jpg" },
    { id:26, brand:"Bang",     name:"Lemon Drop",               color:"#1a1a00", accent:"#ffd700", img:"assets/bang-lemon-drop.jpg" },
    { id:27, brand:"Bang",     name:"Miami Cola",               color:"#1a0505", accent:"#ff6347", img:"assets/bang-miami-cola.jpg" },
    { id:28, brand:"Bang",     name:"Star Blast",               color:"#001a14", accent:"#00e5b0", img:"assets/bang-star-blast.jpg" },

    // Ghost
    { id:29, brand:"Ghost",    name:"Warheads Sour Watermelon", color:"#001a00", accent:"#39d353", img:"assets/ghost-warheads-watermelon.jpg" },
    { id:30, brand:"Ghost",    name:"Swedish Fish",             color:"#1a0000", accent:"#ff4444", img:"assets/ghost-swedish-fish.jpg" },
    { id:31, brand:"Ghost",    name:"Chips Ahoy",               color:"#0d0800", accent:"#c8a96e", img:"assets/ghost-chips-ahoy.jpg" },
    { id:32, brand:"Ghost",    name:"Sour Patch Redberry",      color:"#1a0010", accent:"#ff69b4", img:"assets/ghost-sour-patch-redberry.jpg" },
    { id:33, brand:"Ghost",    name:"Nutter Butter",            color:"#0d0800", accent:"#d2a679", img:"assets/ghost-nutter-butter.jpg" },

    // Alani Nu
    { id:34, brand:"Alani Nu", name:"Hawaiian Shaved Ice",      color:"#000d1a", accent:"#00bfff", img:"assets/alani-hawaiian-shaved-ice.jpg" },
    { id:35, brand:"Alani Nu", name:"Watermelon Wave",          color:"#1a0010", accent:"#ff69b4", img:"assets/alani-watermelon-wave.jpg" },
    { id:36, brand:"Alani Nu", name:"Breezeberry",              color:"#001a1a", accent:"#40e0d0", img:"assets/alani-breezeberry.jpg" },
    { id:37, brand:"Alani Nu", name:"Cosmic Stardust",          color:"#08001a", accent:"#9b59b6", img:"assets/alani-cosmic-stardust.jpg" },
    { id:38, brand:"Alani Nu", name:"Mimosa",                   color:"#1a1200", accent:"#ffc200", img:"assets/alani-mimosa.jpg" },

    // Reign
    { id:39, brand:"Reign",    name:"Orange Dreamsicle",        color:"#1a0800", accent:"#ff8c00", img:"assets/reign-orange-dreamsicle.jpg" },
    { id:40, brand:"Reign",    name:"Melon Mania",              color:"#001a00", accent:"#00cc44", img:"assets/reign-melon-mania.jpg" },
    { id:41, brand:"Reign",    name:"Razzle Dazzle",            color:"#1a0010", accent:"#ff1493", img:"assets/reign-razzle-dazzle.jpg" },
    { id:42, brand:"Reign",    name:"Lilikoi Lychee",           color:"#1a0a00", accent:"#ff9d33", img:"assets/reign-lilikoi-lychee.jpg" },

    // C4
    { id:43, brand:"C4",       name:"Frozen Bombsicle",         color:"#000d1a", accent:"#00bfff", img:"assets/c4-frozen-bombsicle.jpg" },
    { id:44, brand:"C4",       name:"Starburst Cherry",         color:"#1a0000", accent:"#ff1744", img:"assets/c4-starburst-cherry.jpg" },
    { id:45, brand:"C4",       name:"Purple Frost",             color:"#0a001a", accent:"#9c27b0", img:"assets/c4-purple-frost.jpg" },
    { id:46, brand:"C4",       name:"Watermelon Strawberry",    color:"#1a0010", accent:"#ff4d6d", img:"assets/c4-watermelon-strawberry.jpg" },

    // Prime
    { id:47, brand:"Prime",    name:"Ice Pop",                  color:"#000d1a", accent:"#00bfff", img:"assets/prime-ice-pop.jpg" },
    { id:48, brand:"Prime",    name:"Tropical Punch",           color:"#1a0800", accent:"#ff9500", img:"assets/prime-tropical-punch.jpg" },
    { id:49, brand:"Prime",    name:"Strawberry Watermelon",    color:"#1a0010", accent:"#ff4d6d", img:"assets/prime-strawberry-watermelon.jpg" },
    { id:50, brand:"Prime",    name:"Lemonade",                 color:"#1a1a00", accent:"#ffd700", img:"assets/prime-lemonade.jpg" },

    // Rockstar
    { id:51, brand:"Rockstar", name:"Original",                 color:"#1a1500", accent:"#ffd700", img:"assets/rockstar-original.jpg" },
    { id:52, brand:"Rockstar", name:"Punched Tropical",         color:"#1a0800", accent:"#ff6b35", img:"assets/rockstar-punched-tropical.jpg" },
    { id:53, brand:"Rockstar", name:"Pure Zero Silver Ice",     color:"#0a0a0a", accent:"#c0c0c0", img:"assets/rockstar-pure-zero-silver-ice.jpg" },

    // NOS
    { id:54, brand:"NOS",      name:"Original",                 color:"#001a00", accent:"#00ff88", img:"assets/nos-original.jpg" },
    { id:55, brand:"NOS",      name:"Sonic Sour",               color:"#1a1a00", accent:"#d4ff00", img:"assets/nos-sonic-sour.jpg" },

    // G Fuel
    { id:56, brand:"G Fuel",   name:"FaZe X",                   color:"#00001a", accent:"#ff0050", img:"assets/gfuel-faze-x.jpg" },
    { id:57, brand:"G Fuel",   name:"Sour Cherry",              color:"#1a0000", accent:"#ff2244", img:"assets/gfuel-sour-cherry.jpg" },
    { id:58, brand:"G Fuel",   name:"Tropical Rain",            color:"#001a1a", accent:"#00e5cc", img:"assets/gfuel-tropical-rain.jpg" },
];

const TIERS = {
    loved: { min:8.0, max:10.0, label:"Liked It"       },
    liked: { min:5.0, max:7.9,  label:"It Was Fine"    },
    hated: { min:1.0, max:4.9,  label:"Didn't Like It" },
};

// ─────────────────────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────────────────────
let rankings = JSON.parse(localStorage.getItem('ranksip_v1') || '[]');
// [{drinkId: number, tier: string, positionInTier: number}]
// positionInTier 0 = best in tier

let currentFilter = 'all';

let cmp = {
    active:     false,
    drinkId:    null,
    tier:       null,
    tierDrinks: [],
    low:        0,
    high:       0,
    steps:      0,
    done:       0,
};

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function save() { localStorage.setItem('ranksip_v1', JSON.stringify(rankings)); }

function getRanking(id) { return rankings.find(r => r.drinkId === id); }
function isRanked(id)   { return !!getRanking(id); }

function calcScore(r) {
    const t     = TIERS[r.tier];
    const count = rankings.filter(x => x.tier === r.tier).length;
    if (count === 1) return ((t.min + t.max) / 2).toFixed(1);
    const s = t.max - (r.positionInTier / (count - 1)) * (t.max - t.min);
    return Math.max(t.min, Math.min(t.max, s)).toFixed(1);
}

function tierColor(tier) {
    return { loved:'var(--loved)', liked:'var(--liked)', hated:'var(--hated)' }[tier];
}

function allRanked() {
    const order = ['loved', 'liked', 'hated'];
    return [...rankings].sort((a, b) => {
        const td = order.indexOf(a.tier) - order.indexOf(b.tier);
        return td !== 0 ? td : a.positionInTier - b.positionInTier;
    });
}

// Build the HTML for a square thumbnail (handles fallback when image missing)
function thumbHTML(drink, cssClass, size) {
    return `
        <div class="${cssClass}" style="background:radial-gradient(circle at 35% 35%,${drink.accent}40,${drink.color})">
            <img src="${drink.img}" alt="${drink.brand} ${drink.name}" loading="lazy"
                 onerror="this.style.display='none'">
            <span class="fallback" style="color:${drink.accent}">
                ${drink.brand.slice(0, 2).toUpperCase()}
            </span>
        </div>`;
}

function previewHTML(drink) {
    return `
        <div class="m-preview">
            ${thumbHTML(drink, 'm-thumb', 68)}
            <div>
                <div class="m-brand">${drink.brand}</div>
                <div class="m-name">${drink.brand} ${drink.name}</div>
            </div>
        </div>`;
}

// ─────────────────────────────────────────────────────────────
// TAB SWITCHING
// ─────────────────────────────────────────────────────────────
function switchTab(tab) {
    document.getElementById('tab-rank').classList.toggle('active', tab === 'rank');
    document.getElementById('tab-view').classList.toggle('active', tab === 'view');
    document.getElementById('pane-rank').style.display = tab === 'rank' ? '' : 'none';
    document.getElementById('pane-view').style.display = tab === 'view' ? '' : 'none';
    if (tab === 'view') renderRankings();
}

// ─────────────────────────────────────────────────────────────
// DRINK GRID
// ─────────────────────────────────────────────────────────────
function renderGrid(list) {
    list = list || DRINKS;
    const grid  = document.getElementById('drink-grid');
    const empty = document.getElementById('no-results');

    if (!list.length) { grid.innerHTML = ''; empty.style.display = 'block'; return; }
    empty.style.display = 'none';

    grid.innerHTML = list.map(d => {
        const r   = getRanking(d.id);
        const s   = r ? calcScore(r) : null;
        const col = r ? tierColor(r.tier) : null;
        return `
            <div class="drink-card" onclick="openModal(${d.id})">
                ${thumbHTML(d, 'drink-thumb', 0)}
                <div class="drink-info">
                    <div class="drink-brand">${d.brand}</div>
                    <div class="drink-name">${d.name}</div>
                    ${r ? `<div class="drink-score" style="color:${col}">${s}</div>` : ''}
                </div>
            </div>`;
    }).join('');
}

function filterDrinks(q) {
    q = q.toLowerCase().trim();
    renderGrid(q ? DRINKS.filter(d => (d.brand + ' ' + d.name).toLowerCase().includes(q)) : DRINKS);
}

// ─────────────────────────────────────────────────────────────
// MODAL
// ─────────────────────────────────────────────────────────────
function openModal(id) {
    const d = DRINKS.find(x => x.id === id);
    isRanked(id) ? showAlreadyRanked(d) : showTierPicker(d);
    document.getElementById('backdrop').classList.add('open');
}

function closeModal() {
    document.getElementById('backdrop').classList.remove('open');
    cmp.active = false;
}

function backdropClick(e) { if (e.target === e.currentTarget) closeModal(); }

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function setBody(html) { document.getElementById('modal-body').innerHTML = html; }

// ── Tier picker ──────────────────────────────
function showTierPicker(d) {
    setBody(`
        ${previewHTML(d)}
        <div class="m-q">How was it?</div>
        <div class="tier-btns">
            <button class="tier-btn loved" onclick="pickTier(${d.id},'loved')">
                <div class="tier-btn-text">
                    <span>Liked It</span>
                    <span class="tier-btn-sub">8.0 – 10.0</span>
                </div>
            </button>
            <button class="tier-btn liked" onclick="pickTier(${d.id},'liked')">
                <div class="tier-btn-text">
                    <span>It Was Fine</span>
                    <span class="tier-btn-sub">5.0 – 7.9</span>
                </div>
            </button>
            <button class="tier-btn hated" onclick="pickTier(${d.id},'hated')">
                <div class="tier-btn-text">
                    <span>Didn't Like It</span>
                    <span class="tier-btn-sub">1.0 – 4.9</span>
                </div>
            </button>
        </div>`);
}

// ── Already ranked ───────────────────────────
function showAlreadyRanked(d) {
    const r   = getRanking(d.id);
    const s   = calcScore(r);
    const t   = TIERS[r.tier];
    const col = tierColor(r.tier);
    setBody(`
        ${previewHTML(d)}
        <div style="text-align:center;margin-bottom:20px">
            <div style="font-size:.82rem;color:var(--muted);margin-bottom:6px">Already ranked</div>
            <div style="font-size:2.4rem;font-weight:900;color:${col}">${s}</div>
            <div style="font-size:.82rem;color:var(--muted);margin-top:3px">${t.label}</div>
        </div>
        <div style="display:flex;gap:9px">
            <button class="btn-secondary" onclick="rerank(${d.id})">Re-rank</button>
            <button class="btn-primary" style="flex:1" onclick="closeModal()">Done</button>
        </div>`);
}

// ── Re-rank: strip and restart ───────────────
function rerank(id) {
    const tier = getRanking(id).tier;
    rankings   = rankings.filter(r => r.drinkId !== id);
    // compact positions so there are no gaps
    rankings.filter(r => r.tier === tier)
            .sort((a, b) => a.positionInTier - b.positionInTier)
            .forEach((r, i) => { r.positionInTier = i; });
    save();
    showTierPicker(DRINKS.find(d => d.id === id));
}

// ─────────────────────────────────────────────────────────────
// TIER SELECTION → BINARY COMPARISON
// ─────────────────────────────────────────────────────────────
function pickTier(id, tier) {
    const tierDrinks = rankings
        .filter(r => r.tier === tier)
        .sort((a, b) => a.positionInTier - b.positionInTier);

    if (!tierDrinks.length) {
        insertDrink(id, tier, 0);
        showResult(id);
        return;
    }

    cmp = {
        active:     true,
        drinkId:    id,
        tier,
        tierDrinks,
        low:        0,
        high:       tierDrinks.length,
        steps:      Math.ceil(Math.log2(tierDrinks.length + 1)),
        done:       0,
    };
    showComparison();
}

function showComparison() {
    if (cmp.low >= cmp.high) {
        insertDrink(cmp.drinkId, cmp.tier, cmp.low);
        showResult(cmp.drinkId);
        return;
    }

    const mid  = Math.floor((cmp.low + cmp.high) / 2);
    const newD = DRINKS.find(d => d.id === cmp.drinkId);
    const oldD = DRINKS.find(d => d.id === cmp.tierDrinks[mid].drinkId);

    const dots = Array.from({ length: cmp.steps }, (_, i) =>
        `<div class="dot${i < cmp.done ? ' done' : ''}"></div>`
    ).join('');

    setBody(`
        <div class="cmp-header"><p>Which do you <strong>prefer?</strong></p></div>
        <div class="cmp-row">
            <div class="cmp-card" onclick="choose(true)">
                ${thumbHTML(newD, 'cmp-img', 80)}
                <div class="cmp-card-brand">${newD.brand}</div>
                <div class="cmp-card-name">${newD.name}</div>
            </div>
            <div class="cmp-vs">VS</div>
            <div class="cmp-card" onclick="choose(false)">
                ${thumbHTML(oldD, 'cmp-img', 80)}
                <div class="cmp-card-brand">${oldD.brand}</div>
                <div class="cmp-card-name">${oldD.name}</div>
            </div>
        </div>
        <div class="cmp-dots">${dots}</div>`);
}

function choose(preferNew) {
    const mid = Math.floor((cmp.low + cmp.high) / 2);
    cmp.done++;
    if (preferNew) cmp.high = mid;
    else           cmp.low  = mid + 1;
    showComparison();
}

// ─────────────────────────────────────────────────────────────
// INSERTION
// ─────────────────────────────────────────────────────────────
function insertDrink(id, tier, pos) {
    rankings.filter(r => r.tier === tier && r.positionInTier >= pos)
            .forEach(r => r.positionInTier++);
    rankings.push({ drinkId: id, tier, positionInTier: pos });
    save();
    renderGrid(); // refresh score badges on cards
}

// ─────────────────────────────────────────────────────────────
// RESULT SCREEN
// ─────────────────────────────────────────────────────────────
function showResult(id) {
    const d    = DRINKS.find(x => x.id === id);
    const r    = getRanking(id);
    const s    = calcScore(r);
    const t    = TIERS[r.tier];
    const col  = tierColor(r.tier);
    const rank = allRanked().findIndex(x => x.drinkId === id) + 1;

    setBody(`
        <div class="result">
            ${previewHTML(d)}
            <div class="result-score" style="border-color:${col};color:${col}">${s}</div>
            <div class="result-label">${t.label}</div>
            <div class="result-sub">Ranked #${rank} of ${rankings.length}</div>
            <button class="btn-primary" onclick="closeModal()">Done</button>
        </div>`);
}

// ─────────────────────────────────────────────────────────────
// RANKINGS VIEW
// ─────────────────────────────────────────────────────────────
function setFilter(f, btn) {
    currentFilter = f;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderRankings();
}

function flavorGroup(name) {
    const n = name.toLowerCase();
    if (n.includes('watermelon'))                                          return 'Watermelon';
    if (n.includes('mango') || n.includes('tropical'))                    return 'Tropical / Mango';
    if (n.includes('cherry') || n.includes('razz') ||
        n.includes('berry')  || n.includes('redberry') ||
        n.includes('strawberry'))                                          return 'Berry / Cherry';
    if (n.includes('lemon')  || n.includes('orange') ||
        n.includes('citrus') || n.includes('lime'))                       return 'Citrus';
    if (n.includes('blue')   || n.includes('blueberry'))                  return 'Blue Raspberry / Blueberry';
    if (n.includes('peach')  || n.includes('coconut') ||
        n.includes('guava')  || n.includes('lychee') ||
        n.includes('kiwi')   || n.includes('punch') ||
        n.includes('elderflower') || n.includes('curuba'))                return 'Exotic / Punch';
    if (n.includes('sugar free') || n.includes('ultra') ||
        n.includes('zero'))                                                return 'Sugar Free / Ultra';
    return 'Other';
}

function renderRankings() {
    const el = document.getElementById('rankings-content');
    if (!rankings.length) {
        el.innerHTML = `
            <div class="empty">
                <div class="empty-icon"></div>
                <h3>No drinks ranked yet</h3>
                <p>Switch to "Rank New" to get started.</p>
            </div>`;
        return;
    }

    const all = allRanked().map((r, i) => ({
        drink:      DRINKS.find(d => d.id === r.drinkId),
        r,
        s:          calcScore(r),
        globalRank: i + 1,
    }));

    if (currentFilter === 'all') {
        el.innerHTML = `<div class="ranking-list">${all.map(rowHTML).join('')}</div>`;
        return;
    }

    const groupFn = currentFilter === 'brand'
        ? x => x.drink.brand
        : x => flavorGroup(x.drink.name);

    const groups = {};
    all.forEach(x => { const k = groupFn(x); (groups[k] = groups[k] || []).push(x); });

    el.innerHTML = Object.keys(groups).sort().map(g => `
        <div class="group-label">${g}</div>
        <div class="ranking-list">${groups[g].map(rowHTML).join('')}</div>
    `).join('');
}

function rowHTML({ drink: d, r, s, globalRank }) {
    const col = tierColor(r.tier);
    const t   = TIERS[r.tier];
    return `
        <div class="rank-row" onclick="openModal(${d.id})">
            <div class="rank-num${globalRank <= 3 ? ' top' : ''}">#${globalRank}</div>
            ${thumbHTML(d, 'rank-img', 48)}
            <div class="rank-info">
                <div class="rank-brand">${d.brand}</div>
                <div class="rank-name">${d.name}</div>
                <span class="tier-pill pill-${r.tier}">${t.label}</span>
            </div>
            <div class="rank-score score-${r.tier}">${s}</div>
        </div>`;
}

// ─────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────
renderGrid();
