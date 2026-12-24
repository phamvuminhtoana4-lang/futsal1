// ============================================================
// SOLO LEVELING 2D CO-OP - THẾ GIỚI MỞ (CAMERA TRACKING)
// ============================================================
const canvas = document.getElementById('gameCanvas') || (() => {
    const c = document.createElement('canvas');
    c.id = 'gameCanvas';
    document.body.appendChild(c);
    return c;
})();
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function loadImg(path) {
    const img = new Image();
    img.src = encodeURI(path);
    return img;
}

// ============================================================
// 1. NẠP TOÀN BỘ ASSET (BAO GỒM THƯ MỤC map/)
// ============================================================
const ASSETS = {
    maps: {
        city: loadImg('map/Gemini_Generated_Image_b2d9a1c4a9b19116.png'),
        dungeon: loadImg('map/Gemini_Generated_Image_b2d9a1c4a9b19116 (1).png')
    },
    p1: {
        idle: [
            loadImg('sung/screenshot_1798108454_no_bg.png'),
            loadImg('sung/screenshot_1798108465_no_bg.png')
        ],
        run: [
            loadImg('sung/screenshot_1798108470_no_bg.png'),
            loadImg('sung/screenshot_1798108476_no_bg.png'),
            loadImg('sung/screenshot_1798108491_no_bg.png')
        ],
        attack: [
            loadImg('sung/screenshot_1798108481_no_bg.png'),
            loadImg('sung/screenshot_1798108486_no_bg.png'),
            loadImg('sung/screenshot_1798108496_no_bg.png'),
            loadImg('sung/screenshot_1798108501_no_bg.png')
        ],
        summon: loadImg('sung/screenshot_1798108507_no_bg.png'),
        arise: loadImg('sung/screenshot_1798108512_no_bg.png'),
        dash: loadImg('sung/screenshot_1798108517_no_bg.png'),
        hit: loadImg('sung/screenshot_1798108522_no_bg.png'),
        down: loadImg('sung/screenshot_1798108527_no_bg.png')
    },
    p2: {
        idle: [
            loadImg('nữ thợ săn/screenshot_1798108328_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108335_no_bg.png')
        ],
        run: [
            loadImg('nữ thợ săn/screenshot_1798108341_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108346_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108351_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108356_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108367_no_bg.png')
        ],
        attack: [
            loadImg('nữ thợ săn/screenshot_1798108373_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108381_no_bg.png')
        ],
        skill: [
            loadImg('nữ thợ săn/screenshot_1798108391_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108398_no_bg.png'),
            loadImg('nữ thợ săn/screenshot_1798108403_no_bg.png')
        ],
        dash: loadImg('nữ thợ săn/screenshot_1798108409_no_bg.png'),
        hit: loadImg('nữ thợ săn/screenshot_1798108414_no_bg.png'),
        down: loadImg('nữ thợ săn/screenshot_1798108419_no_bg.png')
    },
    buildings: {
        association: loadImg('phòng tập/screenshot_1798107319_no_bg.png'),
        rank: loadImg('phòng tập/screenshot_1798107369_no_bg.png'),
        gym: loadImg('phòng tập/screenshot_1798107388_no_bg.png')
    },
    env: {
        portal: loadImg('cảnh/screenshot_1798107406_no_bg.png'),
        tree1: loadImg('cảnh/screenshot_1798108001_no_bg.png'),
        tree2: loadImg('cảnh/screenshot_1798108014_no_bg.png'),
        lamp: loadImg('cảnh/screenshot_1798108020_no_bg.png'),
        bench: loadImg('cảnh/screenshot_1798108027_no_bg.png'),
        police: loadImg('cảnh/screenshot_1798108038_no_bg.png'),
        npcMale: loadImg('cảnh/screenshot_1798108044_no_bg.png'),
        npcFemale: loadImg('cảnh/screenshot_1798108051_no_bg.png')
    },
    items: {
        chestOpen: loadImg('tài nguyên kho báu/Gemini_Generated_Image_8b6e3efb9f60651c (1)_no_bg.png'),
        manaBlue: loadImg('tài nguyên kho báu/Gemini_Generated_Image_8b6e3efb9f60651c_no_bg.png'),
        manaPurple: loadImg('tài nguyên kho báu/screenshot_1798108173_no_bg.png'),
        chestClosed: loadImg('tài nguyên kho báu/screenshot_1798108184_no_bg.png'),
        sword: loadImg('tài nguyên kho báu/screenshot_1798108190_no_bg.png'),
        coins: loadImg('tài nguyên kho báu/screenshot_1798108195_no_bg.png')
    },
    enemies: {
        goblin: {
            idle: loadImg('quái vật/Gemini_Generated_Image_52d04c714521e295_no_bg.png'),
            run: loadImg('quái vật/Gemini_Generated_Image_52d04c714521e295 (1)_no_bg.png'),
            attack: loadImg('quái vật/Gemini_Generated_Image_52d04c714521e295 (2)_no_bg.png'),
            dead: loadImg('quái vật/Gemini_Generated_Image_52d04c714521e295 (3)_no_bg.png')
        },
        golem: {
            idle: loadImg('quái vật/Gemini_Generated_Image_a029d036973f4bf8 (2)_no_bg.png'),
            run: loadImg('quái vật/Gemini_Generated_Image_a029d036973f4bf8 (3)_no_bg.png'),
            attack: loadImg('quái vật/Gemini_Generated_Image_a029d036973f4bf8 (1)_no_bg.png'),
            dead: loadImg('quái vật/Gemini_Generated_Image_a029d036973f4bf8_no_bg.png')
        }
    },
    bosses: {
        dragon: {
            idle: loadImg('boss/rồng.png'),
            attack: loadImg('boss/Gemini_Generated_Image_e3e4c9c9f1232455_no_bg.png'),
            swipe: loadImg('boss/Gemini_Generated_Image_f998a1d553b714a4_no_bg.png'),
            dead: loadImg('boss/rồng chết.png')
        },
        spider: {
            idle: loadImg('boss/Gemini_Generated_Image_f998a1d553b714a4 (1)_no_bg.png'),
            attack: loadImg('boss/nọc độc.png'),
            dead: loadImg('boss/Gemini_Generated_Image_f998a1d553b714a4 (2)_no_bg.png')
        }
    },
    shadows: {
        knight: {
            idle: loadImg('lính bóng tối/Gemini_Generated_Image_2bd7d798b666d20f (2)_no_bg.png'),
            run: loadImg('lính bóng tối/Gemini_Generated_Image_9f36017a2d6dbc8e (1)_no_bg.png'),
            attack: loadImg('lính bóng tối/Gemini_Generated_Image_2bd7d798b666d20f (3)_no_bg.png'),
            down: loadImg('lính bóng tối/Gemini_Generated_Image_9f36017a2d6dbc8e (2)_no_bg.png')
        },
        archer: {
            idle: loadImg('lính bóng tối/Gemini_Generated_Image_303bc8cbd5057731_no_bg.png'),
            run: loadImg('lính bóng tối/Gemini_Generated_Image_303bc8cbd5057731 (1)_no_bg.png'),
            attack: loadImg('lính bóng tối/Gemini_Generated_Image_9f36017a2d6dbc8e (3)_no_bg.png'),
            down: loadImg('lính bóng tối/Gemini_Generated_Image_303bc8cbd5057731 (2)_no_bg.png')
        },
        mage: {
            idle: loadImg('lính bóng tối/Gemini_Generated_Image_2bd7d798b666d20f_no_bg.png'),
            run: loadImg('lính bóng tối/Gemini_Generated_Image_2bd7d798b666d20f_no_bg.png'),
            attack: loadImg('lính bóng tối/Gemini_Generated_Image_2bd7d798b666d20f (1)_no_bg.png'),
            down: loadImg('lính bóng tối/Gemini_Generated_Image_9f36017a2d6dbc8e_no_bg.png')
        },
        ant: {
            idle: loadImg('lính bóng tối/Gemini_Generated_Image_ad27401d6682bfe5_no_bg.png'),
            run: loadImg('lính bóng tối/Gemini_Generated_Image_ad27401d6682bfe5 (1)_no_bg.png'),
            attack: loadImg('lính bóng tối/Gemini_Generated_Image_ad27401d6682bfe5 (2)_no_bg.png'),
            down: loadImg('lính bóng tối/Gemini_Generated_Image_ad27401d6682bfe5 (3)_no_bg.png')
        }
    }
};

// ============================================================
// 2. THẾ GIỚI MỞ & CAMERA
// ============================================================
const WORLD_W = 2400;
const WORLD_H = 1350;
const camera = { x: 0, y: 0 };
// Bấm F3 để hiện/ẩn khung xanh vùng đi được (giúp căn chỉnh cực dễ)
let debugWalkable = false;
window.addEventListener('keydown', e => {
    if (e.key === 'F3') { e.preventDefault(); debugWalkable = !debugWalkable; }
});

// Các khu vực ĐI ĐƯỢC trong Đại Hầm Ngục (tọa độ trên map 2400 x 1350)
// Đấu trường trung tâm + các hành lang chính nối sang trái/phải/bắc/nam
const DUNGEON_WALKABLE_ZONES = [
    // Đấu trường tròn trung tâm
    { type: 'circle', cx: 1200, cy: 675, r: 300 },
    // Hành lang Bắc - Nam
    { type: 'rect', x: 1080, y: 120, w: 240, h: 1120 },
    // Hành lang Đông - Tây
    { type: 'rect', x: 260, y: 560, w: 1880, h: 230 },
    // Phòng bên trái (khu nước / phế tích)
    { type: 'rect', x: 180, y: 240, w: 580, h: 860 },
    // Phòng trên phải (tàn tích)
    { type: 'rect', x: 1480, y: 160, w: 480, h: 360 },
    // Phòng dưới phải (hầm mộ)
    { type: 'rect', x: 1460, y: 840, w: 520, h: 340 },
    // Hang pha lê mana bên phải
    { type: 'rect', x: 1860, y: 260, w: 380, h: 860 }
];

function isPointWalkable(x, y) {
    if (gameState !== 'DUNGEON') {
        return x >= 60 && x <= WORLD_W - 60 && y >= 100 && y <= WORLD_H - 60;
    }
    return DUNGEON_WALKABLE_ZONES.some(z => {
        if (z.type === 'circle') return Math.hypot(x - z.cx, y - z.cy) <= z.r;
        return x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h;
    });
}

// Di chuyển có kiểm tra tường: chặn xuyên tường & trượt dọc theo mép tường
function moveWithCollision(ent, dx, dy) {
    const nx = ent.x + dx;
    const ny = ent.y + dy;
    if (isPointWalkable(nx, ent.y)) ent.x = nx;
    if (isPointWalkable(ent.x, ny)) ent.y = ny;
}
const keys = {};
const justPressed = {};
window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (!keys[k]) justPressed[k] = true;
    keys[k] = true;
});
window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
});

let gameState = 'HUB'; // 'HUB' hoặc 'DUNGEON'
let dungeonWave = 1;
let screenShake = 0;
let toastMsg = '';
let toastTimer = 0;
let frameTime = 0;

function showToast(text, duration = 2.6) {
    toastMsg = text;
    toastTimer = duration;
}

function getRank(level) {
    if (level >= 15) return 'S';
    if (level >= 11) return 'A';
    if (level >= 8) return 'B';
    if (level >= 5) return 'C';
    if (level >= 3) return 'D';
    return 'E';
}

const worldStats = {
    gold: 0,
    mana: 0,
    shadowCount: 0,
    maxShadows: 6
};

const players = [
    {
        id: 1, name: 'Sung Jin-Woo', x: 1120, y: 690, w: 68, h: 86, facing: 1,
        hp: 160, maxHp: 160, mp: 100, maxMp: 100, atk: 24, spd: 280,
        lv: 1, xp: 0, maxXp: 80, state: 'idle', stateTimer: 0, invuln: 0,
        dashCd: 0, attackCd: 0, color: '#38bdf8'
    },
    {
        id: 2, name: 'Cha Hae-In', x: 1260, y: 690, w: 64, h: 84, facing: -1,
        hp: 150, maxHp: 150, mp: 100, maxMp: 100, atk: 22, spd: 295,
        lv: 1, xp: 0, maxXp: 80, state: 'idle', stateTimer: 0, invuln: 0,
        dashCd: 0, attackCd: 0, color: '#facc15'
    }
];

let enemies = [];
let shadows = [];
let drops = [];
let projectiles = [];
let floatTexts = [];

function addFloat(x, y, text, color = '#fff', size = 18) {
    floatTexts.push({ x, y, text, color, size, life: 1.0, vy: -55 });
}

// Vị trí các tòa nhà / cổng / NPC trên bản đồ rộng 2400x1350
const hubProps = [
    { img: ASSETS.buildings.association, x: 460, y: 310, w: 290, h: 210, label: 'Hiệp Hội Thợ Săn' },
    { img: ASSETS.buildings.rank, x: 1960, y: 360, w: 260, h: 185, label: 'Đánh Giá Cấp Bậc [E]' },
    { img: ASSETS.buildings.gym, x: 1940, y: 1010, w: 230, h: 175, label: 'Phòng Tập GYM [E]' },
    { img: ASSETS.env.portal, x: 1180, y: 260, w: 145, h: 145, label: 'CỔNG HẦM NGỤC [E]' },
    { img: ASSETS.env.police, x: 1080, y: 360, w: 52, h: 72 },
    { img: ASSETS.env.police, x: 1280, y: 360, w: 52, h: 72 },
    { img: ASSETS.env.npcMale, x: 860, y: 610, w: 50, h: 70 },
    { img: ASSETS.env.npcFemale, x: 1560, y: 610, w: 50, h: 70 }
];

// ============================================================
// 3. SINH QUÁI & BOSS TRONG ĐẠI HẦM NGỤC
// ============================================================
function enterDungeon(wave = 1) {
    gameState = 'DUNGEON';
    dungeonWave = wave;
    enemies = [];
    drops = [];
    projectiles = [];

    // Đưa 2 người chơi về cửa vào phía Nam
    players[0].x = 1140; players[0].y = 1090;
    players[1].x = 1260; players[1].y = 1090;

    // Rải tài nguyên khắp bản đồ hầm ngục
    drops.push({ type: 'chest', x: 520, y: 420, w: 62, h: 56, opened: false });
    drops.push({ type: 'chest', x: 1880, y: 980, w: 62, h: 56, opened: false });
    drops.push({ type: 'manaBlue', x: 1920, y: 520, w: 64, h: 64 });
    drops.push({ type: 'manaPurple', x: 1980, y: 320, w: 58, h: 68 });
    drops.push({ type: 'manaBlue', x: 420, y: 820, w: 64, h: 64 });

    if (wave === 1) {
        enemies.push(makeEnemy('goblin', 950, 740));
        enemies.push(makeEnemy('goblin', 1400, 740));
        enemies.push(makeEnemy('goblin', 700, 560));
        enemies.push(makeEnemy('goblin', 1650, 560));
        enemies.push(makeEnemy('golem', 1200, 620));
        showToast('ĐẠI HẦM NGỤC TẦNG 1: Dọn sạch quái & đào quặng!');
    } else if (wave === 2) {
        enemies.push(makeEnemy('spider', 1200, 620));
        enemies.push(makeEnemy('goblin', 860, 680));
        enemies.push(makeEnemy('goblin', 1520, 680));
        showToast('CẢNH BÁO BOSS: Nhện Độc Bóng Tối ở đấu trường trung tâm!');
    } else {
        enemies.push(makeEnemy('dragon', 1200, 600));
        enemies.push(makeEnemy('golem', 860, 680));
        enemies.push(makeEnemy('golem', 1540, 680));
        showToast('BOSS CUỐI: Rồng Bóng Tối Kamish!');
    }
}

function makeEnemy(kind, x, y) {
    const cfg = {
        goblin: { hp: 90, atk: 12, spd: 125, w: 68, h: 74, xp: 35, gold: 25, isBoss: false },
        golem: { hp: 280, atk: 24, spd: 72, w: 125, h: 130, xp: 90, gold: 80, isBoss: false },
        spider: { hp: 540, atk: 28, spd: 100, w: 165, h: 145, xp: 180, gold: 160, isBoss: true },
        dragon: { hp: 900, atk: 38, spd: 88, w: 235, h: 215, xp: 350, gold: 350, isBoss: true }
    }[kind];
    return {
        kind, x, y, ...cfg, maxHp: cfg.hp, facing: -1,
        state: 'idle', attackCd: 1.2, dead: false, extracted: false, hitFlash: 0
    };
}

function summonShadow(owner) {
    if (owner.mp < 25) {
        showToast('Không đủ Mana (cần 25 MP)!', 1.4);
        return;
    }
    if (shadows.length >= worldStats.maxShadows) shadows.shift();
    owner.mp -= 25;
    const types = ['knight', 'archer', 'mage', 'ant'];
    const kind = types[Math.floor(Math.random() * types.length)];
    shadows.push({
        kind, x: owner.x + owner.facing * 45, y: owner.y + (Math.random() * 40 - 20),
        w: kind === 'ant' ? 68 : 74, h: kind === 'ant' ? 74 : 84,
        facing: owner.facing, spd: kind === 'ant' ? 240 : 195,
        atk: kind === 'knight' ? 18 : kind === 'mage' ? 16 : 14,
        state: 'idle', attackCd: 0.4, life: 40
    });
    owner.state = 'summon';
    owner.stateTimer = 0.35;
    addFloat(owner.x, owner.y - 60, `TRỖI DẬY: ${kind.toUpperCase()}!`, '#c084fc', 20);
}

// ============================================================
// 4. VÒNG LẶP CẬP NHẬT + CAMERA BÁM THEO NGƯỜI CHƠI
// ============================================================
function update(dt) {
    frameTime += dt;
    if (toastTimer > 0) toastTimer -= dt;
    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 25);

    updatePlayer(players[0], dt, {
        up: 'w', down: 's', left: 'a', right: 'd',
        attack: 'j', dash: 'k', skill: 'l', interact: 'e'
    });
    updatePlayer(players[1], dt, {
        up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright',
        attack: ['1', 'enter'], dash: ['2', 'shift'], skill: ['3', ' '], interact: 'e'
    });

    // Camera bám mượt theo trung điểm P1 & P2
    const targetCamX = (players[0].x + players[1].x) / 2 - canvas.width / 2;
    const targetCamY = (players[0].y + players[1].y) / 2 - canvas.height / 2;
    const maxCamX = Math.max(0, WORLD_W - canvas.width);
    const maxCamY = Math.max(0, WORLD_H - canvas.height);
    camera.x += (Math.max(0, Math.min(maxCamX, targetCamX)) - camera.x) * Math.min(1, dt * 6);
    camera.y += (Math.max(0, Math.min(maxCamY, targetCamY)) - camera.y) * Math.min(1, dt * 6);

    // Lính Bóng Tối AI
    for (let i = shadows.length - 1; i >= 0; i--) {
        const s = shadows[i];
        s.life -= dt;
        if (s.life <= 0) { shadows.splice(i, 1); continue; }
        s.attackCd = Math.max(0, s.attackCd - dt);

        const target = enemies.find(e => !e.dead && Math.hypot(e.x - s.x, e.y - s.y) < 550);
        if (target) {
            const dx = target.x - s.x, dy = target.y - s.y;
            const dist = Math.hypot(dx, dy);
            s.facing = dx >= 0 ? 1 : -1;
            const range = (s.kind === 'archer' || s.kind === 'mage') ? 260 : 72;

            if (dist > range) {
                s.x += (dx / dist) * s.spd * dt;
                s.y += (dy / dist) * s.spd * dt;
                s.state = 'run';
            } else {
                s.state = 'attack';
                if (s.attackCd <= 0) {
                    s.attackCd = s.kind === 'ant' ? 0.55 : 0.9;
                    if (s.kind === 'archer' || s.kind === 'mage') {
                        projectiles.push({
                            from: 'ally', x: s.x, y: s.y - 18,
                            vx: (dx / dist) * 440, vy: (dy / dist) * 440,
                            dmg: s.atk, color: s.kind === 'mage' ? '#a855f7' : '#38bdf8', life: 1.5
                        });
                    } else {
                        damageEnemy(target, s.atk, players[0]);
                    }
                }
            }
        } else {
            const p = players[0];
            const dx = p.x - 55 - s.x, dy = p.y - s.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 70) {
                s.x += (dx / dist) * s.spd * dt;
                s.y += (dy / dist) * s.spd * dt;
                s.facing = dx >= 0 ? 1 : -1;
                s.state = 'run';
            } else s.state = 'idle';
        }
    }

    // Quái & Boss AI
    for (const e of enemies) {
        if (e.dead) continue;
        e.hitFlash = Math.max(0, e.hitFlash - dt);
        e.attackCd = Math.max(0, e.attackCd - dt);

        const alivePlayers = players.filter(p => p.hp > 0);
        if (!alivePlayers.length) break;
        const target = alivePlayers.reduce((a, b) =>
            Math.hypot(a.x - e.x, a.y - e.y) < Math.hypot(b.x - e.x, b.y - e.y) ? a : b
        );

        const dx = target.x - e.x, dy = target.y - e.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 720 && !e.isBoss) { e.state = 'idle'; continue; }
        e.facing = dx >= 0 ? 1 : -1;
        const atkRange = e.kind === 'dragon' ? 240 : e.kind === 'spider' ? 220 : e.w * 0.6;

        if (dist > atkRange) {
            e.x += (dx / dist) * e.spd * dt;
            e.y += (dy / dist) * e.spd * dt;
            e.state = 'run';
        } else if (e.attackCd <= 0) {
            e.state = 'attack';
            e.attackCd = e.isBoss ? 1.75 : 1.3;
            if (e.kind === 'dragon' || e.kind === 'spider') {
                projectiles.push({
                    from: 'enemy', x: e.x + e.facing * 55, y: e.y - 20,
                    vx: (dx / dist) * 340, vy: (dy / dist) * 340,
                    dmg: e.atk, color: e.kind === 'dragon' ? '#c084fc' : '#a21caf', life: 2.2
                });
            } else damagePlayer(target, e.atk);
        }
    }

    // Đạn phép
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const pr = projectiles[i];
        pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.life -= dt;
        if (pr.life <= 0) { projectiles.splice(i, 1); continue; }
        if (pr.from === 'ally') {
            const hit = enemies.find(e => !e.dead && Math.hypot(e.x - pr.x, e.y - pr.y) < e.w * 0.45);
            if (hit) { damageEnemy(hit, pr.dmg, players[0]); projectiles.splice(i, 1); }
        } else {
            const hit = players.find(p => p.hp > 0 && Math.hypot(p.x - pr.x, p.y - pr.y) < 38);
            if (hit) { damagePlayer(hit, pr.dmg); projectiles.splice(i, 1); }
        }
    }

    // Nhặt tài nguyên & mở rương
    for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        for (const p of players) {
            if (Math.hypot(p.x - d.x, p.y - d.y) < 62) {
                if (d.type === 'coins') {
                    worldStats.gold += 30; addFloat(d.x, d.y - 20, '+30 Vàng', '#facc15');
                    drops.splice(i, 1); break;
                } else if (d.type === 'sword') {
                    p.atk += 8; addFloat(d.x, d.y - 20, '+8 Tấn Công!', '#38bdf8', 20);
                    drops.splice(i, 1); break;
                } else if (d.type === 'manaBlue' || d.type === 'manaPurple') {
                    const gain = d.type === 'manaPurple' ? 25 : 15;
                    worldStats.mana += gain; p.mp = Math.min(p.maxMp, p.mp + 40);
                    addFloat(d.x, d.y - 20, `+${gain} Tinh Thể Mana`, '#60a5fa');
                    drops.splice(i, 1); break;
                } else if (d.type === 'chest' && !d.opened) {
                    d.opened = true; worldStats.gold += 100;
                    addFloat(d.x, d.y - 30, 'MỞ RƯƠNG: +100 Vàng!', '#fde047', 22);
                    drops.push({ type: 'sword', x: d.x + 52, y: d.y + 18, w: 46, h: 46 });
                }
            }
        }
    }

    // Qua tầng hầm ngục
    if (gameState === 'DUNGEON' && enemies.length > 0 && enemies.every(e => e.dead) && keys['e']) {
        if (dungeonWave < 3) enterDungeon(dungeonWave + 1);
        else {
            gameState = 'HUB';
            players[0].x = 1120; players[0].y = 690;
            players[1].x = 1260; players[1].y = 690;
            showToast('CHÚC MỪNG! Đã phá đảo Đại Hầm Ngục!', 4);
        }
    }

    for (let i = floatTexts.length - 1; i >= 0; i--) {
        const f = floatTexts[i]; f.y += f.vy * dt; f.life -= dt;
        if (f.life <= 0) floatTexts.splice(i, 1);
    }
    for (const k in justPressed) delete justPressed[k];
}

function isKey(spec, mapObj) {
    return Array.isArray(spec) ? spec.some(k => mapObj[k]) : !!mapObj[spec];
}

function updatePlayer(p, dt, ctrl) {
    p.mp = Math.min(p.maxMp, p.mp + 6 * dt);
    p.invuln = Math.max(0, p.invuln - dt);
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.attackCd = Math.max(0, p.attackCd - dt);

    if (p.hp <= 0) { p.state = 'down'; return; }

    if (p.stateTimer > 0) p.stateTimer -= dt;
    else {
        let mx = 0, my = 0;
        if (isKey(ctrl.left, keys)) mx -= 1;
        if (isKey(ctrl.right, keys)) mx += 1;
        if (isKey(ctrl.up, keys)) my -= 1;
        if (isKey(ctrl.down, keys)) my += 1;

        if (mx !== 0 || my !== 0) {
            const len = Math.hypot(mx, my);
            p.x += (mx / len) * p.spd * dt;
            p.y += (my / len) * p.spd * dt;
            if (mx !== 0) p.facing = mx > 0 ? 1 : -1;
            p.state = 'run';
        } else p.state = 'idle';
    }

    // Giới hạn trong thế giới mở 2400x1350
    p.x = Math.max(60, Math.min(WORLD_W - 60, p.x));
    p.y = Math.max(100, Math.min(WORLD_H - 60, p.y));

    if (isKey(ctrl.dash, justPressed) && p.dashCd <= 0) {
        p.x += p.facing * 125; p.dashCd = 1.0; p.invuln = 0.28;
        p.state = 'dash'; p.stateTimer = 0.22;
    }

    if (isKey(ctrl.attack, justPressed) && p.attackCd <= 0) {
        p.attackCd = 0.3; p.state = 'attack'; p.stateTimer = 0.24;
        enemies.forEach(e => {
            if (!e.dead && Math.hypot(e.x - (p.x + p.facing * 45), e.y - p.y) < e.w * 0.65 + 55) {
                damageEnemy(e, p.atk, p);
            }
        });
    }

    if (isKey(ctrl.skill, justPressed)) {
        if (p.id === 1) summonShadow(p);
        else if (p.mp >= 20) {
            p.mp -= 20; p.state = 'skill'; p.stateTimer = 0.4;
            enemies.forEach(e => {
                if (!e.dead && Math.hypot(e.x - p.x, e.y - p.y) < 175) damageEnemy(e, p.atk * 1.8, p);
            });
            addFloat(p.x, p.y - 55, 'KIẾM VŨ!', '#fde047', 20);
        }
    }

    if (isKey(ctrl.interact, justPressed)) {
        if (gameState === 'HUB') {
            if (Math.hypot(p.x - 1180, p.y - 260) < 140) enterDungeon(1);
            else if (Math.hypot(p.x - 1940, p.y - 1010) < 150) {
                if (worldStats.gold >= 50) {
                    worldStats.gold -= 50; p.atk += 6; p.maxHp += 25; p.hp = p.maxHp;
                    showToast(`${p.name} tập GYM xong! +6 ATK, +25 HP!`);
                } else showToast('Cần 50 Vàng để tập GYM!');
            } else if (Math.hypot(p.x - 1960, p.y - 360) < 150) {
                showToast(`Đánh giá cấp bậc ${p.name}: Hạng ${getRank(p.lv)} (Lv.${p.lv})`);
            }
        } else {
            const corpse = enemies.find(e => e.dead && !e.extracted && Math.hypot(e.x - p.x, e.y - p.y) < 110);
            if (corpse) {
                corpse.extracted = true; worldStats.shadowCount++;
                p.mp = Math.min(p.maxMp, p.mp + 30);
                summonShadow(p);
                showToast('Trích xuất bóng tối thành công!');
            }
        }
    }
}

function damageEnemy(e, dmg, attacker) {
    e.hp -= dmg; e.hitFlash = 0.14;
    screenShake = Math.max(screenShake, e.isBoss ? 6 : 3);
    addFloat(e.x + (Math.random() * 24 - 12), e.y - 45, `-${Math.round(dmg)}`, '#fef08a', 20);
    if (e.hp <= 0) {
        e.hp = 0; e.dead = true; e.state = 'dead';
        worldStats.gold += e.gold;
        attacker.xp += e.xp;
        if (attacker.xp >= attacker.maxXp) {
            attacker.xp -= attacker.maxXp; attacker.lv++; attacker.maxXp = Math.round(attacker.maxXp * 1.4);
            attacker.maxHp += 30; attacker.hp = attacker.maxHp; attacker.atk += 6;
            addFloat(attacker.x, attacker.y - 75, `LÊN CẤP ${attacker.lv}!`, '#4ade80', 24);
        }
        drops.push({ type: 'coins', x: e.x, y: e.y + 10, w: 38, h: 32 });
    }
}

function damagePlayer(p, dmg) {
    if (p.invuln > 0 || p.hp <= 0) return;
    p.hp = Math.max(0, p.hp - dmg); p.invuln = 0.5;
    p.state = 'hit'; p.stateTimer = 0.2; screenShake = 8;
    addFloat(p.x, p.y - 45, `-${dmg}`, '#f87171', 20);
}

// ============================================================
// 5. VẼ THẾ GIỚI MỞ (CAMERA OFFSET + Y-SORTING + HUD)
// ============================================================
function drawImgCentered(img, x, y, w, h, facing = 1, alpha = 1) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    if (facing < 0) ctx.scale(-1, 1);
    ctx.drawImage(img, -w / 2, -h + 16, w, h);
    ctx.restore();
}

function getPlayerSprite(p) {
    const bank = p.id === 1 ? ASSETS.p1 : ASSETS.p2;
    if (p.state === 'down') return bank.down;
    if (p.state === 'hit') return bank.hit;
    if (p.state === 'dash') return bank.dash;
    if (p.state === 'summon') return bank.summon || bank.arise;
    if (p.state === 'skill') return bank.skill ? bank.skill[Math.floor(frameTime * 8) % bank.skill.length] : bank.arise;
    if (p.state === 'attack') return bank.attack[Math.floor(frameTime * 12) % bank.attack.length];
    if (p.state === 'run') return bank.run[Math.floor(frameTime * 9) % bank.run.length];
    return bank.idle[Math.floor(frameTime * 3) % bank.idle.length];
}

function render() {
    ctx.fillStyle = gameState === 'HUB' ? '#1e293b' : '#0f0e1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake : 0;
    const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake : 0;
    ctx.translate(-camera.x + shakeX, -camera.y + shakeY);

    // Vẽ ảnh nền thế giới mở 2400 x 1350
    const bgMap = gameState === 'HUB' ? ASSETS.maps.city : ASSETS.maps.dungeon;
    if (bgMap && bgMap.complete && bgMap.naturalWidth > 0) {
        ctx.drawImage(bgMap, 0, 0, WORLD_W, WORLD_H);
    }

    const drawList = [];

    if (gameState === 'HUB') {
        hubProps.forEach(pr => drawList.push({
            y: pr.y,
            draw: () => {
                drawImgCentered(pr.img, pr.x, pr.y, pr.w, pr.h, 1);
                if (pr.label) {
                    ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
                    ctx.fillStyle = 'rgba(15,23,42,0.75)';
                    ctx.fillRect(pr.x - 86, pr.y - pr.h - 14, 172, 22);
                    ctx.fillStyle = '#f8fafc';
                    ctx.fillText(pr.label, pr.x, pr.y - pr.h + 2);
                }
            }
        }));
    } else {
        drops.forEach(d => drawList.push({
            y: d.y,
            draw: () => {
                const img = d.type === 'chest' ? (d.opened ? ASSETS.items.chestOpen : ASSETS.items.chestClosed) : ASSETS.items[d.type];
                drawImgCentered(img, d.x, d.y, d.w, d.h, 1);
            }
        }));
        enemies.forEach(e => drawList.push({
            y: e.y,
            draw: () => {
                const bank = ASSETS.enemies[e.kind] || ASSETS.bosses[e.kind];
                const img = e.dead ? bank.dead : (e.state === 'attack' ? bank.attack : (bank.run && e.state === 'run' ? bank.run : bank.idle));
                drawImgCentered(img, e.x, e.y, e.w, e.h, e.facing, e.dead ? 0.8 : 1);
                if (!e.dead) {
                    const bw = e.isBoss ? 120 : 60;
                    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(e.x - bw / 2, e.y - e.h + 2, bw, 7);
                    ctx.fillStyle = e.isBoss ? '#a855f7' : '#ef4444'; ctx.fillRect(e.x - bw / 2, e.y - e.h + 2, bw * (e.hp / e.maxHp), 7);
                } else if (!e.extracted) {
                    ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
                    ctx.fillStyle = '#c084fc'; ctx.fillText('[E] Trích xuất', e.x, e.y - 32);
                }
            }
        }));
    }

    shadows.forEach(s => drawList.push({
        y: s.y,
        draw: () => {
            const bank = ASSETS.shadows[s.kind];
            const img = s.state === 'attack' ? bank.attack : (s.state === 'run' ? bank.run : bank.idle);
            drawImgCentered(img, s.x, s.y, s.w, s.h, s.facing, 0.92);
        }
    }));

    players.forEach(p => drawList.push({
        y: p.y,
        draw: () => {
            drawImgCentered(getPlayerSprite(p), p.x, p.y, p.w, p.h, p.facing, p.invuln > 0 && Math.floor(frameTime * 20) % 2 ? 0.55 : 1);
            ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
            ctx.fillStyle = p.color; ctx.fillText(`P${p.id}`, p.x, p.y - p.h + 4);
        }
    }));

    drawList.sort((a, b) => a.y - b.y);
    drawList.forEach(item => item.draw());

    projectiles.forEach(pr => {
        ctx.fillStyle = pr.color;
        ctx.beginPath(); ctx.arc(pr.x, pr.y, 8, 0, Math.PI * 2); ctx.fill();
    });

    floatTexts.forEach(f => {
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.font = `bold ${f.size}px sans-serif`; ctx.textAlign = 'center';
        ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y);
        ctx.globalAlpha = 1;
    });

    ctx.restore();
    drawHUD();
}

function drawHUD() {
    ctx.fillStyle = 'rgba(15,23,42,0.8)'; ctx.fillRect(14, 14, 310, 108);
    ctx.strokeStyle = '#38bdf8'; ctx.strokeRect(14, 14, 310, 108);

    players.forEach((p, idx) => {
        const y = 34 + idx * 44;
        ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = p.color;
        ctx.fillText(`P${p.id} ${p.name} (Lv.${p.lv} | ${getRank(p.lv)})`, 24, y);
        ctx.fillStyle = '#334155'; ctx.fillRect(24, y + 6, 175, 10);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(24, y + 6, 175 * (p.hp / p.maxHp), 10);
        ctx.fillStyle = '#334155'; ctx.fillRect(205, y + 6, 105, 10);
        ctx.fillStyle = '#3b82f6'; ctx.fillRect(205, y + 6, 105 * (p.mp / p.maxMp), 10);
    });

    ctx.fillStyle = 'rgba(15,23,42,0.8)'; ctx.fillRect(canvas.width - 250, 14, 236, 62);
    ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'right';
    ctx.fillStyle = '#facc15'; ctx.fillText(`Vàng: ${worldStats.gold}  |  Mana: ${worldStats.mana}`, canvas.width - 26, 38);
    ctx.fillStyle = '#c084fc'; ctx.fillText(`Lính Bóng Tối: ${shadows.length}/${worldStats.maxShadows}`, canvas.width - 26, 60);

    ctx.fillStyle = 'rgba(15,23,42,0.75)'; ctx.fillRect(0, canvas.height - 32, canvas.width, 32);
    ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#e2e8f0';
    ctx.fillText('P1: WASD đi | J chém | K lướt | L triệu hồi bóng | E tương tác/trích xuất   •   P2: Mũi tên | 1/Enter chém | 2/Shift lướt | 3/Space Kiếm Vũ', canvas.width / 2, canvas.height - 11);

    if (toastTimer > 0) {
        ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(canvas.width / 2 - 220, 74, 440, 42);
        ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#f8fafc';
        ctx.fillText(toastMsg, canvas.width / 2, 100);
    }

    if (gameState === 'DUNGEON' && enemies.length > 0 && enemies.every(e => e.dead)) {
        ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#4ade80';
        ctx.fillText(dungeonWave < 3 ? 'ĐÃ DỌN SẠCH TẦNG! Bấm [E] để sang tầng tiếp theo!' : 'ĐÃ HẠ BOSS CUỐI! Bấm [E] để về thành phố!', canvas.width / 2, canvas.height / 2);
    }
}

let lastTime = performance.now();
function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
