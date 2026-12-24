const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const worldNameEl = document.getElementById('world-name');
const subStatusEl = document.getElementById('sub-status');
const dialogTextEl = document.getElementById('dialog-text');

// --- NẠP ẢNH ASSETS (.PNG) ---
function loadImg(src) {
    const img = new Image();
    img.src = src;
    return img;
}

const assets = {
    portal: loadImg('assets/portal.png'),
    tree: loadImg('assets/tree.png'),
    lamp: loadImg('assets/lamp.png'),
    bench: loadImg('assets/bench.png'),
    police: loadImg('assets/police.png'),
    npcMan: loadImg('assets/npc_man.png'),
    npcWoman: loadImg('assets/npc_woman.png')
};

function isLoaded(img) {
    return img && img.complete && img.naturalWidth > 0;
}

// --- TRẠNG THÁI GAME ---
let currentWorld = 'REAL'; // 'REAL' hoặc 'DUNGEON'
const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    // P1
    if (e.code === 'KeyJ') attack(p1, 'SLASH');
    if (e.code === 'KeyK') summonShadows(p1);
    if (e.code === 'KeyL') dash(p1);
    // P2 (phím dự phòng)
    if (e.code === 'Digit1' || e.code === 'Numpad1') attack(p2, 'THRUST');
    if (e.code === 'Digit2' || e.code === 'Numpad2') swordDance(p2);
    if (e.code === 'Digit3' || e.code === 'Numpad3') dash(p2);
});
window.addEventListener('keyup', (e) => keys[e.code] = false);

// --- NHÂN VẬT ---
const p1 = {
    id: 'P1', name: 'Sung Jin-Woo', x: 420, y: 310, w: 30, h: 42,
    speed: 3.6, color: '#38bdf8', lv: 24,
    hp: 100, maxHp: 100, mp: 100, maxMp: 100,
    dir: 1, atkTimer: 0, dashTimer: 0, moving: false, exp: 0
};

const p2 = {
    id: 'P2', name: 'Cha Hae-In', x: 510, y: 310, w: 30, h: 42,
    speed: 3.8, color: '#facc15', lv: 22,
    hp: 100, maxHp: 100, mp: 100, maxMp: 100,
    dir: -1, atkTimer: 0, dashTimer: 0, moving: false, exp: 0
};

let shadows = [];
let enemies = [];
let effects = [];
let loots = [];

const realPortal = { x: 480, y: 120, r: 44 };
const dungeonExit = { x: 80, y: 270, r: 36 };

// Phân bổ cảnh vật Thế giới thực (có xếp lớp trước/sau theo Y)
const realProps = [
    // Hàng cây xanh
    { type: 'tree', x: 35,  y: 195, w: 68, h: 86 },
    { type: 'tree', x: 315, y: 170, w: 68, h: 86 },
    { type: 'tree', x: 615, y: 165, w: 68, h: 86 },
    { type: 'tree', x: 875, y: 175, w: 68, h: 86 },
    { type: 'tree', x: 35,  y: 410, w: 72, h: 90 },
    { type: 'tree', x: 165, y: 425, w: 68, h: 86 },
    { type: 'tree', x: 880, y: 420, w: 72, h: 90 },

    // Cột đèn đường
    { type: 'lamp', x: 135, y: 185, w: 28, h: 82 },
    { type: 'lamp', x: 405, y: 175, w: 28, h: 82 },
    { type: 'lamp', x: 555, y: 175, w: 28, h: 82 },
    { type: 'lamp', x: 790, y: 185, w: 28, h: 82 },
    { type: 'lamp', x: 320, y: 365, w: 28, h: 82 },
    { type: 'lamp', x: 620, y: 365, w: 28, h: 82 },

    // Ghế gỗ công viên
    { type: 'bench', x: 95,  y: 425, w: 58, h: 42 },
    { type: 'bench', x: 255, y: 390, w: 58, h: 42 },
    { type: 'bench', x: 545, y: 390, w: 58, h: 42 },

    // 2 Cảnh sát gác Cổng Hầm Ngục
    { type: 'police', x: 410, y: 145, w: 32, h: 48 },
    { type: 'police', x: 525, y: 145, w: 32, h: 48 },

    // Dân thường
    { type: 'npcMan',   x: 225, y: 195, w: 30, h: 46 },
    { type: 'npcWoman', x: 710, y: 195, w: 30, h: 46 },
    { type: 'npcWoman', x: 295, y: 420, w: 30, h: 46 },
    { type: 'npcMan',   x: 610, y: 425, w: 30, h: 46 }
];

// Tinh thể tím trong hầm ngục
const crystals = [
    { x: 60, y: 80, s: 1.2 }, { x: 140, y: 460, s: 1.0 },
    { x: 880, y: 90, s: 1.3 }, { x: 840, y: 450, s: 1.1 },
    { x: 480, y: 70, s: 0.9 }, { x: 320, y: 470, s: 0.8 }
];

function setDialog(msg) {
    dialogTextEl.textContent = msg;
}

function updateHUD() {
    document.getElementById('p1-hp').style.width = `${(p1.hp / p1.maxHp) * 100}%`;
    document.getElementById('p1-mp').style.width = `${(p1.mp / p1.maxMp) * 100}%`;
    document.getElementById('p1-lv').textContent = `Lv. ${p1.lv}`;

    document.getElementById('p2-hp').style.width = `${(p2.hp / p2.maxHp) * 100}%`;
    document.getElementById('p2-mp').style.width = `${(p2.mp / p2.maxMp) * 100}%`;
    document.getElementById('p2-lv').textContent = `Lv. ${p2.lv}`;
}

function switchWorld(target) {
    currentWorld = target;
    shadows = [];
    effects = [];
    loots = [];

    if (target === 'DUNGEON') {
        worldNameEl.textContent = 'HẦM NGỤC CẤP B';
        subStatusEl.textContent = 'Đền Thần Cổ Đại';
        p1.x = 170; p1.y = 220;
        p2.x = 170; p2.y = 310;
        spawnDungeonWave();
        setDialog('Đã tiến vào Hầm Ngục! Tiêu diệt Quỷ Vương Golem và đàn Goblin để nhặt Tinh Thạch.');
    } else {
        worldNameEl.textContent = 'THẾ GIỚI THỰC';
        subStatusEl.textContent = 'Hiệp hội Thợ săn';
        enemies = [];
        p1.x = 430; p1.y = 230;
        p2.x = 520; p2.y = 230;
        p1.hp = p1.maxHp; p1.mp = p1.maxMp;
        p2.hp = p2.maxHp; p2.mp = p2.maxMp;
        setDialog('Đã trở về Thế giới thực! Máu và Mana đã được hồi phục hoàn toàn.');
    }
}

function spawnDungeonWave() {
    enemies = [
        { x: 700, y: 220, w: 72, h: 86, hp: 420, maxHp: 420, name: 'Quỷ Vương Golem', isBoss: true, speed: 0.85 },
        { x: 560, y: 120, w: 32, h: 38, hp: 90, maxHp: 90, name: 'Goblin', isBoss: false, speed: 1.3 },
        { x: 600, y: 390, w: 32, h: 38, hp: 90, maxHp: 90, name: 'Goblin', isBoss: false, speed: 1.3 },
        { x: 790, y: 350, w: 32, h: 38, hp: 90, maxHp: 90, name: 'Goblin', isBoss: false, speed: 1.3 }
    ];
}

// --- KỸ NĂNG ---
function attack(player, type) {
    player.atkTimer = 14;
    const hitX = player.x + player.w / 2 + player.dir * 45;
    const hitY = player.y + player.h / 2;

    effects.push({
        x: hitX, y: hitY, r: type === 'SLASH' ? 42 : 34,
        color: type === 'SLASH' ? '#38bdf8' : '#fde047',
        life: 12
    });

    if (currentWorld === 'DUNGEON') {
        enemies.forEach((en) => {
            const dist = Math.hypot((en.x + en.w/2) - hitX, (en.y + en.h/2) - hitY);
            if (dist < 68) {
                const dmg = type === 'SLASH' ? 35 : 30;
                en.hp -= dmg;
                effects.push({ text: `-${dmg}`, x: en.x + en.w/2, y: en.y, color: '#ef4444', life: 28 });
            }
        });
    }
}

function summonShadows(player) {
    if (player.mp < 25) return setDialog('P1 không đủ MP để Trích Xuất Bóng Tối!');
    player.mp -= 25;
    effects.push({ x: player.x + player.w/2, y: player.y + player.h/2, r: 90, color: '#a855f7', life: 25 });
    setDialog('P1: "TRÍCH XUẤT! (ARISE!)" — Lính bóng tối đã xuất trận!');

    for (let i = 0; i < 2; i++) {
        if (shadows.length < 5) {
            shadows.push({
                x: player.x + (Math.random() * 80 - 40),
                y: player.y + (Math.random() * 80 - 40),
                atkCd: 0
            });
        }
    }
}

function swordDance(player) {
    if (player.mp < 25) return setDialog('P2 không đủ MP để dùng Kiếm Vũ!');
    player.mp -= 25;
    effects.push({ x: player.x + player.w/2, y: player.y + player.h/2, r: 110, color: '#facc15', life: 24 });
    setDialog('P2: "KIẾM VŨ ÁNH SÁNG!" — Quét sát thương diện rộng!');

    if (currentWorld === 'DUNGEON') {
        enemies.forEach((en) => {
            const dist = Math.hypot((en.x + en.w/2) - (player.x + player.w/2), (en.y + en.h/2) - (player.y + player.h/2));
            if (dist < 135) {
                en.hp -= 65;
                effects.push({ text: `CRIT -65`, x: en.x + en.w/2, y: en.y - 10, color: '#facc15', life: 32 });
            }
        });
    }
}

function dash(player) {
    player.dashTimer = 8;
    player.x += player.dir * 55;
    player.x = Math.max(20, Math.min(canvas.width - 50, player.x));
    effects.push({ x: player.x + player.w/2, y: player.y + player.h/2, r: 28, color: player.color, life: 12 });
}

function handleGamepadP2() {
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = gps[0];
    if (!gp) return;

    const deadzone = 0.25;
    if (gp.axes[0] < -deadzone) { p2.x -= p2.speed; p2.dir = -1; p2.moving = true; }
    if (gp.axes[0] > deadzone)  { p2.x += p2.speed; p2.dir = 1; p2.moving = true; }
    if (gp.axes[1] < -deadzone) { p2.y -= p2.speed; p2.moving = true; }
    if (gp.axes[1] > deadzone)  { p2.y += p2.speed; p2.moving = true; }

    if (gp.buttons[0].pressed && p2.atkTimer <= 0) attack(p2, 'THRUST');
    if (gp.buttons[2].pressed && p2.atkTimer <= 0) { swordDance(p2); p2.atkTimer = 20; }
    if (gp.buttons[1].pressed && p2.dashTimer <= 0) dash(p2);
}

// --- CẬP NHẬT LOGIC ---
function update() {
    p1.moving = false;
    p2.moving = false;

    if (keys['KeyW']) { p1.y -= p1.speed; p1.moving = true; }
    if (keys['KeyS']) { p1.y += p1.speed; p1.moving = true; }
    if (keys['KeyA']) { p1.x -= p1.speed; p1.dir = -1; p1.moving = true; }
    if (keys['KeyD']) { p1.x += p1.speed; p1.dir = 1; p1.moving = true; }

    if (keys['ArrowUp'])    { p2.y -= p2.speed; p2.moving = true; }
    if (keys['ArrowDown'])  { p2.y += p2.speed; p2.moving = true; }
    if (keys['ArrowLeft'])  { p2.x -= p2.speed; p2.dir = -1; p2.moving = true; }
    if (keys['ArrowRight']) { p2.x += p2.speed; p2.dir = 1; p2.moving = true; }

    handleGamepadP2();

    [p1, p2].forEach(p => {
        p.x = Math.max(20, Math.min(canvas.width - 50, p.x));
        p.y = Math.max(20, Math.min(canvas.height - 60, p.y));
        if (p.atkTimer > 0) p.atkTimer--;
        if (p.dashTimer > 0) p.dashTimer--;
        if (p.mp < p.maxMp) p.mp += 0.08;
    });

    if (currentWorld === 'REAL') {
        if (Math.hypot((p1.x+15) - realPortal.x, (p1.y+21) - realPortal.y) < 48 ||
            Math.hypot((p2.x+15) - realPortal.x, (p2.y+21) - realPortal.y) < 48) {
            switchWorld('DUNGEON');
        }
    } else {
        if (Math.hypot((p1.x+15) - dungeonExit.x, (p1.y+21) - dungeonExit.y) < 42 ||
            Math.hypot((p2.x+15) - dungeonExit.x, (p2.y+21) - dungeonExit.y) < 42) {
            switchWorld('REAL');
        }

        shadows.forEach(sh => {
            if (enemies.length > 0) {
                const target = enemies[0];
                const dx = (target.x + target.w/2) - sh.x;
                const dy = (target.y + target.h/2) - sh.y;
                const d = Math.hypot(dx, dy);
                if (d > 38) {
                    sh.x += (dx / d) * 2.4;
                    sh.y += (dy / d) * 2.4;
                } else if (sh.atkCd <= 0) {
                    target.hp -= 12;
                    effects.push({ text: `-12`, x: target.x + target.w/2, y: target.y, color: '#c084fc', life: 20 });
                    sh.atkCd = 35;
                }
            }
            if (sh.atkCd > 0) sh.atkCd--;
        });

        enemies = enemies.filter((en, idx) => {
            if (en.hp <= 0) {
                loots.push({ x: en.x + en.w/2, y: en.y + en.h/2, type: en.isBoss ? 'S-RANK SWORD' : 'TINH THẠCH' });
                p1.exp += en.isBoss ? 100 : 30;
                p2.exp += en.isBoss ? 100 : 30;
                if (p1.exp >= 100) { p1.lv++; p1.exp = 0; setDialog('P1 LÊN CẤP! Sức mạnh tăng vượt trội!'); }
                if (p2.exp >= 100) { p2.lv++; p2.exp = 0; setDialog('P2 LÊN CẤP! Tốc độ kiếm tăng!'); }
                return false;
            }

            const d1 = Math.hypot(p1.x - en.x, p1.y - en.y);
            const d2 = Math.hypot(p2.x - en.x, p2.y - en.y);
            const target = d1 < d2 ? p1 : p2;
            const dx = (target.x + target.w/2) - (en.x + en.w/2);
            const dy = (target.y + target.h/2) - (en.y + en.h/2);
            const d = Math.hypot(dx, dy);

            if (d > 42) {
                en.x += (dx / d) * en.speed;
                en.y += (dy / d) * en.speed;
            }

            // Chống quái dính chùm
            enemies.forEach((other, oIdx) => {
                if (idx === oIdx) return;
                const sx = (en.x + en.w/2) - (other.x + other.w/2);
                const sy = (en.y + en.h/2) - (other.y + other.h/2);
                const sd = Math.hypot(sx, sy);
                const minDist = (en.w + other.w) * 0.6;
                if (sd > 0 && sd < minDist) {
                    const push = (minDist - sd) * 0.08;
                    en.x += (sx / sd) * push;
                    en.y += (sy / sd) * push;
                }
            });

            return true;
        });

        loots = loots.filter(item => {
            if (Math.hypot(p1.x - item.x, p1.y - item.y) < 35 || Math.hypot(p2.x - item.x, p2.y - item.y) < 35) {
                setDialog(`Nhặt được vật phẩm: ${item.type}!`);
                return false;
            }
            return true;
        });
    }

    effects = effects.filter(ef => {
        ef.life--;
        if (ef.text) ef.y -= 1.2;
        return ef.life > 0;
    });

    updateHUD();
}

// --- VẼ ĐỒ HỌA ---
function drawPropFallback(prop) {
    ctx.fillStyle = prop.type === 'tree' ? '#15803d' : '#64748b';
    ctx.fillRect(prop.x, prop.y, prop.w, prop.h);
}

function drawRealWorldBackground() {
    // Vỉa hè lát gạch
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Dải cỏ công viên nhỏ góc dưới trái
    ctx.fillStyle = '#86efac';
    ctx.fillRect(20, 385, 220, 125);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 385, 220, 125);

    // Mặt đường nhựa + vạch kẻ
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 225, canvas.width, 130);
    ctx.fillStyle = '#f8fafc';
    for (let x = 20; x < canvas.width; x += 70) {
        ctx.fillRect(x, 287, 36, 6);
    }

    // Lối dẫn lên Cổng Hầm Ngục
    ctx.fillStyle = '#64748b';
    ctx.fillRect(435, 120, 90, 105);

    // 1. Tòa nhà Hiệp hội Thợ săn
    ctx.fillStyle = '#334155'; ctx.fillRect(50, 30, 260, 150);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(50, 30, 260, 20);
    ctx.fillStyle = '#38bdf8';
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
            ctx.fillRect(72 + c * 58, 65 + r * 40, 42, 26);
        }
    }
    ctx.fillStyle = '#0f172a'; ctx.fillRect(145, 140, 70, 40);
    ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HIỆP HỘI THỢ SĂN', 180, 45);

    // 2. Quầy Đo sức mạnh
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(670, 35, 230, 110);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(670, 35, 230, 28);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(685, 75, 200, 50);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText('RANK EVALUATION', 785, 53);

    // 3. Phòng Gym
    ctx.fillStyle = '#1e3a8a'; ctx.fillRect(670, 370, 230, 130);
    ctx.fillStyle = '#facc15'; ctx.fillRect(745, 385, 80, 28);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText('GYM', 785, 404);
    ctx.fillStyle = '#60a5fa'; ctx.fillRect(695, 430, 180, 50);

    // Cổng Hầm Ngục (ưu tiên ảnh portal.png)
    const pulse = Math.sin(Date.now() / 220) * 6;
    const pw = 96 + pulse;
    const ph = 112 + pulse;
    if (isLoaded(assets.portal)) {
        ctx.drawImage(assets.portal, realPortal.x - pw / 2, realPortal.y - ph / 2, pw, ph);
    } else {
        ctx.beginPath(); ctx.arc(realPortal.x, realPortal.y, realPortal.r + pulse/2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.35)'; ctx.fill();
        ctx.beginPath(); ctx.arc(realPortal.x, realPortal.y, realPortal.r - 8, 0, Math.PI * 2);
        ctx.fillStyle = '#1e3a8a'; ctx.fill();
    }
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('CỔNG HẦM NGỤC', realPortal.x, realPortal.y - 62);
}

function drawCrystal(x, y, s) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7e22ce';
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(12, 0); ctx.lineTo(8, 16); ctx.lineTo(-8, 16); ctx.lineTo(-12, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d8b4fe';
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 16); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
}

function drawDungeon() {
    ctx.fillStyle = '#1e1b2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#27233a';
    for (let y = 0; y < canvas.height; y += 48) {
        for (let x = 0; x < canvas.width; x += 48) {
            if (((x / 48) + (y / 48)) % 2 === 0) ctx.fillRect(x + 2, y + 2, 44, 44);
        }
    }

    crystals.forEach(c => drawCrystal(c.x, c.y, c.s));

    ctx.beginPath(); ctx.arc(dungeonExit.x, dungeonExit.y, dungeonExit.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.25)'; ctx.fill();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('VỀ THÀNH PHỐ', dungeonExit.x, dungeonExit.y - 44);

    shadows.forEach(sh => {
        ctx.fillStyle = '#09090b'; ctx.fillRect(sh.x - 10, sh.y - 12, 22, 32);
        ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 1.5; ctx.strokeRect(sh.x - 10, sh.y - 12, 22, 32);
        ctx.fillStyle = '#c084fc'; ctx.fillRect(sh.x - 4, sh.y - 6, 4, 4); ctx.fillRect(sh.x + 3, sh.y - 6, 4, 4);
    });

    loots.forEach(item => {
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(item.x, item.y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText(item.type, item.x, item.y - 13);
    });

    enemies.forEach(en => {
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.ellipse(en.x + en.w/2, en.y + en.h, en.w * 0.45, 8, 0, 0, Math.PI * 2); ctx.fill();

        if (en.isBoss) {
            ctx.fillStyle = '#450a0a'; ctx.fillRect(en.x, en.y + 18, en.w, en.h - 18);
            ctx.fillStyle = '#7f1d1d'; ctx.fillRect(en.x + 8, en.y, en.w - 16, 28);
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(en.x + 2, en.y - 10, 10, 14); ctx.fillRect(en.x + en.w - 12, en.y - 10, 10, 14);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(en.x + 18, en.y + 10, 10, 6); ctx.fillRect(en.x + en.w - 28, en.y + 10, 10, 6);
        } else {
            ctx.fillStyle = '#15803d'; ctx.fillRect(en.x + 4, en.y + 12, en.w - 8, en.h - 12);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(en.x + 6, en.y, en.w - 12, 16);
            ctx.fillStyle = '#ef4444'; ctx.fillRect(en.x + 10, en.y + 6, 4, 4); ctx.fillRect(en.x + 18, en.y + 6, 4, 4);
        }

        ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(en.name, en.x + en.w/2, en.y - 18);
        ctx.fillStyle = '#000'; ctx.fillRect(en.x, en.y - 12, en.w, 6);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(en.x, en.y - 12, en.w * Math.max(0, en.hp / en.maxHp), 6);
    });
}

function drawPlayer(p) {
    const bob = p.moving ? Math.sin(Date.now() / 80) * 3 : 0;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath(); ctx.ellipse(p.x + p.w/2, p.y + p.h, 16, 6, 0, 0, Math.PI * 2); ctx.fill();

    if (p.id === 'P1') {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(p.x + 2, p.y + 14 + bob, p.w - 4, p.h - 14);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(p.x + 8, p.y + 16 + bob, p.w - 16, 20);
        ctx.fillStyle = '#fde68a'; ctx.fillRect(p.x + 6, p.y + 2 + bob, p.w - 12, 13);
        ctx.fillStyle = '#020617'; ctx.fillRect(p.x + 4, p.y - 2 + bob, p.w - 8, 9);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(p.x + (p.dir > 0 ? p.w - 2 : -18), p.y + 20 + bob, p.atkTimer > 0 ? 26 : 16, 5);
    } else {
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(p.x + 2, p.y + 14 + bob, p.w - 4, p.h - 14);
        ctx.fillStyle = '#b91c1c'; ctx.fillRect(p.x + 6, p.y + 18 + bob, p.w - 12, 12);
        ctx.fillStyle = '#fde68a'; ctx.fillRect(p.x + 6, p.y + 2 + bob, p.w - 12, 13);
        ctx.fillStyle = '#eab308'; ctx.fillRect(p.x + 4, p.y - 2 + bob, p.w - 8, 10);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(p.x + (p.dir > 0 ? p.w - 2 : -22), p.y + 19 + bob, p.atkTimer > 0 ? 30 : 20, 4);
    }

    ctx.fillStyle = p.color; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p.id, p.x + p.w/2, p.y - 10 + bob);
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentWorld === 'REAL') {
        drawRealWorldBackground();

        // Xếp lớp trước/sau (Y-sorting)
        const renderList = [
            ...realProps.map(prop => ({
                sortY: prop.y + prop.h,
                draw: () => {
                    ctx.fillStyle = 'rgba(0,0,0,0.22)';
                    ctx.beginPath();
                    ctx.ellipse(prop.x + prop.w / 2, prop.y + prop.h - 4, prop.w * 0.35, 6, 0, 0, Math.PI * 2);
                    ctx.fill();
                    const img = assets[prop.type];
                    if (isLoaded(img)) {
                        ctx.drawImage(img, prop.x, prop.y, prop.w, prop.h);
                    } else {
                        drawPropFallback(prop);
                    }
                }
            })),
            { sortY: p1.y + p1.h, draw: () => drawPlayer(p1) },
            { sortY: p2.y + p2.h, draw: () => drawPlayer(p2) }
        ];

        renderList.sort((a, b) => a.sortY - b.sortY);
        renderList.forEach(item => item.draw());
    } else {
        drawDungeon();
        drawPlayer(p1);
        drawPlayer(p2);
    }

    effects.forEach(ef => {
        if (ef.text) {
            ctx.fillStyle = ef.color; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(ef.text, ef.x, ef.y);
        } else {
            ctx.strokeStyle = ef.color; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.stroke();
        }
    });
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
