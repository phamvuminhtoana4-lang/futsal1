const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const worldNameEl = document.getElementById('world-name');
const subStatusEl = document.getElementById('sub-status');
const dialogTextEl = document.getElementById('dialog-text');

// --- NẠP TOÀN BỘ ẢNH ĐÚNG ĐƯỜNG DẪN THƯ MỤC TRÊN GITHUB CỦA BẠN ---
function loadImg(src) {
    const img = new Image();
    img.src = encodeURI(src); // Tự động xử lý dấu tiếng Việt & dấu cách cho GitHub Pages
    return img;
}

const assets = {
    // 1. Thế giới thực (phòng tập & cảnh)
    guild: loadImg('phòng tập/screenshot_1798107319.png'),
    rankBooth: loadImg('phòng tập/screenshot_1798107369.png'),
    gym: loadImg('phòng tập/screenshot_1798107388.png'),

    portal: loadImg('cảnh/screenshot_1798107406.png'),
    tree: loadImg('cảnh/screenshot_1798108001.png'),
    lamp: loadImg('cảnh/screenshot_1798108020.png'),
    bench: loadImg('cảnh/screenshot_1798108027.png'),
    police: loadImg('cảnh/screenshot_1798108038.png'),
    npcMan: loadImg('cảnh/screenshot_1798108044.png'),
    npcWoman: loadImg('cảnh/screenshot_1798108051.png'),

    // 2. Nhân vật P1 - Sung Jin-Woo (sung)
    p1Idle: loadImg('sung/screenshot_1798108454.png'),
    p1Run: loadImg('sung/screenshot_1798108465.png'),
    p1Atk: loadImg('sung/screenshot_1798108470.png'),
    p1Skill: loadImg('sung/screenshot_1798108476.png'),
    p1Dash: loadImg('sung/screenshot_1798108476.png'),

    // 3. Nhân vật P2 - Cha Hae-In (nữ thợ săn)
    p2Idle: loadImg('nữ thợ săn/screenshot_1798108328.png'),
    p2Run: loadImg('nữ thợ săn/screenshot_1798108341.png'),
    p2Atk: loadImg('nữ thợ săn/screenshot_1798108373.png'),
    p2Skill: loadImg('nữ thợ săn/screenshot_1798108398.png'),
    p2Dash: loadImg('nữ thợ săn/screenshot_1798108403.png'),

    // 4. Hầm ngục (quái vật)
    bossGolem: loadImg('quái vật/screenshot_1798108090.png'),
    shadowKnight: loadImg('quái vật/screenshot_1798108116.png'),
    goblin: loadImg('quái vật/screenshot_1798108123.png'),
    crystal: loadImg('quái vật/screenshot_1798108167.png'),
    chest: loadImg('quái vật/screenshot_1798108173.png'),
    swordLoot: loadImg('quái vật/screenshot_1798108184.png'),
    gold: loadImg('quái vật/screenshot_1798108195.png')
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
    id: 'P1', name: 'Sung Jin-Woo', x: 420, y: 300, w: 48, h: 64,
    speed: 3.6, color: '#38bdf8', lv: 24,
    hp: 100, maxHp: 100, mp: 100, maxMp: 100,
    dir: 1, atkTimer: 0, skillTimer: 0, dashTimer: 0, moving: false, exp: 0
};

const p2 = {
    id: 'P2', name: 'Cha Hae-In', x: 500, y: 300, w: 48, h: 64,
    speed: 3.8, color: '#facc15', lv: 22,
    hp: 100, maxHp: 100, mp: 100, maxMp: 100,
    dir: -1, atkTimer: 0, skillTimer: 0, dashTimer: 0, moving: false, exp: 0
};

let shadows = [];
let enemies = [];
let effects = [];
let loots = [];

const realPortal = { x: 480, y: 115, r: 46 };
const dungeonExit = { x: 80, y: 270, r: 36 };

// Đạo cụ Thế giới thực (tự xếp lớp trước/sau theo Y)
const realProps = [
    // Hàng cây xanh
    { type: 'tree', x: 25,  y: 195, w: 68, h: 86 },
    { type: 'tree', x: 315, y: 165, w: 68, h: 86 },
    { type: 'tree', x: 605, y: 160, w: 68, h: 86 },
    { type: 'tree', x: 875, y: 170, w: 68, h: 86 },
    { type: 'tree', x: 30,  y: 410, w: 72, h: 90 },
    { type: 'tree', x: 160, y: 425, w: 68, h: 86 },
    { type: 'tree', x: 880, y: 420, w: 72, h: 90 },

    // Cột đèn đường
    { type: 'lamp', x: 130, y: 180, w: 28, h: 82 },
    { type: 'lamp', x: 400, y: 170, w: 28, h: 82 },
    { type: 'lamp', x: 555, y: 170, w: 28, h: 82 },
    { type: 'lamp', x: 785, y: 180, w: 28, h: 82 },
    { type: 'lamp', x: 320, y: 360, w: 28, h: 82 },
    { type: 'lamp', x: 620, y: 360, w: 28, h: 82 },

    // Ghế gỗ công viên
    { type: 'bench', x: 92,  y: 425, w: 58, h: 42 },
    { type: 'bench', x: 255, y: 390, w: 58, h: 42 },
    { type: 'bench', x: 545, y: 390, w: 58, h: 42 },

    // 2 Cảnh sát gác Cổng Hầm Ngục
    { type: 'police', x: 408, y: 135, w: 32, h: 48 },
    { type: 'police', x: 524, y: 135, w: 32, h: 48 },

    // Dân thường
    { type: 'npcMan',   x: 225, y: 190, w: 30, h: 46 },
    { type: 'npcWoman', x: 710, y: 190, w: 30, h: 46 },
    { type: 'npcWoman', x: 295, y: 420, w: 30, h: 46 },
    { type: 'npcMan',   x: 610, y: 425, w: 30, h: 46 }
];

// Đạo cụ trang trí Hầm ngục
const dungeonProps = [
    { type: 'crystal', x: 30,  y: 45,  w: 64, h: 72 },
    { type: 'crystal', x: 870, y: 45,  w: 64, h: 72 },
    { type: 'crystal', x: 40,  y: 425, w: 60, h: 68 },
    { type: 'crystal', x: 870, y: 425, w: 60, h: 68 },
    { type: 'chest',   x: 450, y: 55,  w: 50, h: 46 },
    { type: 'chest',   x: 760, y: 445, w: 50, h: 46 }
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
        p1.x = 165; p1.y = 200;
        p2.x = 165; p2.y = 300;
        spawnDungeonWave();
        setDialog('Đã tiến vào Hầm Ngục! Tiêu diệt Quỷ Vương Golem và đàn Goblin để nhặt S-Rank Sword.');
    } else {
        worldNameEl.textContent = 'THẾ GIỚI THỰC';
        subStatusEl.textContent = 'Hiệp hội Thợ săn';
        enemies = [];
        p1.x = 420; p1.y = 230;
        p2.x = 510; p2.y = 230;
        p1.hp = p1.maxHp; p1.mp = p1.maxMp;
        p2.hp = p2.maxHp; p2.mp = p2.maxMp;
        setDialog('Đã trở về Thế giới thực! Máu và Mana đã được hồi phục hoàn toàn.');
    }
}

function spawnDungeonWave() {
    enemies = [
        { x: 690, y: 200, w: 112, h: 120, hp: 420, maxHp: 420, name: 'Quỷ Vương Golem', isBoss: true, speed: 0.85 },
        { x: 540, y: 120, w: 54,  h: 62,  hp: 90,  maxHp: 90,  name: 'Goblin', isBoss: false, speed: 1.3 },
        { x: 580, y: 370, w: 54,  h: 62,  hp: 90,  maxHp: 90,  name: 'Goblin', isBoss: false, speed: 1.3 },
        { x: 780, y: 340, w: 54,  h: 62,  hp: 90,  maxHp: 90,  name: 'Goblin', isBoss: false, speed: 1.3 }
    ];
}

// --- KỸ NĂNG ---
function attack(player, type) {
    player.atkTimer = 15;
    const hitX = player.x + player.w / 2 + player.dir * 52;
    const hitY = player.y + player.h / 2;

    effects.push({
        x: hitX, y: hitY, r: type === 'SLASH' ? 42 : 34,
        color: type === 'SLASH' ? '#38bdf8' : '#fde047',
        life: 12
    });

    if (currentWorld === 'DUNGEON') {
        enemies.forEach((en) => {
            const dist = Math.hypot((en.x + en.w/2) - hitX, (en.y + en.h/2) - hitY);
            if (dist < 78) {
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
    player.skillTimer = 24;
    effects.push({ x: player.x + player.w/2, y: player.y + player.h/2, r: 90, color: '#a855f7', life: 25 });
    setDialog('P1: "TRÍCH XUẤT! (ARISE!)" — Lính bóng tối đã xuất trận!');

    for (let i = 0; i < 2; i++) {
        if (shadows.length < 5) {
            shadows.push({
                x: player.x + (Math.random() * 80 - 40),
                y: player.y + (Math.random() * 80 - 40),
                w: 58, h: 70, atkCd: 0
            });
        }
    }
}

function swordDance(player) {
    if (player.mp < 25) return setDialog('P2 không đủ MP để dùng Kiếm Vũ!');
    player.mp -= 25;
    player.skillTimer = 24;
    effects.push({ x: player.x + player.w/2, y: player.y + player.h/2, r: 110, color: '#facc15', life: 24 });
    setDialog('P2: "KIẾM VŨ ÁNH SÁNG!" — Quét sát thương diện rộng!');

    if (currentWorld === 'DUNGEON') {
        enemies.forEach((en) => {
            const dist = Math.hypot((en.x + en.w/2) - (player.x + player.w/2), (en.y + en.h/2) - (player.y + player.h/2));
            if (dist < 145) {
                en.hp -= 65;
                effects.push({ text: `CRIT -65`, x: en.x + en.w/2, y: en.y - 10, color: '#facc15', life: 32 });
            }
        });
    }
}

function dash(player) {
    player.dashTimer = 12;
    player.x += player.dir * 60;
    player.x = Math.max(15, Math.min(canvas.width - player.w - 15, player.x));
    effects.push({ x: player.x + player.w/2, y: player.y + player.h/2, r: 30, color: player.color, life: 12 });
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
    if (gp.buttons[2].pressed && p2.skillTimer <= 0) swordDance(p2);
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
        p.x = Math.max(15, Math.min(canvas.width - p.w - 15, p.x));
        p.y = Math.max(15, Math.min(canvas.height - p.h - 15, p.y));
        if (p.atkTimer > 0) p.atkTimer--;
        if (p.skillTimer > 0) p.skillTimer--;
        if (p.dashTimer > 0) p.dashTimer--;
        if (p.mp < p.maxMp) p.mp += 0.08;
    });

    if (currentWorld === 'REAL') {
        if (Math.hypot((p1.x + p1.w/2) - realPortal.x, (p1.y + p1.h/2) - realPortal.y) < 52 ||
            Math.hypot((p2.x + p2.w/2) - realPortal.x, (p2.y + p2.h/2) - realPortal.y) < 52) {
            switchWorld('DUNGEON');
        }
    } else {
        if (Math.hypot((p1.x + p1.w/2) - dungeonExit.x, (p1.y + p1.h/2) - dungeonExit.y) < 48 ||
            Math.hypot((p2.x + p2.w/2) - dungeonExit.x, (p2.y + p2.h/2) - dungeonExit.y) < 48) {
            switchWorld('REAL');
        }

        // Lính bóng tối đuổi đánh quái
        shadows.forEach(sh => {
            if (enemies.length > 0) {
                const target = enemies[0];
                const dx = (target.x + target.w/2) - (sh.x + sh.w/2);
                const dy = (target.y + target.h/2) - (sh.y + sh.h/2);
                const d = Math.hypot(dx, dy);
                if (d > 52) {
                    sh.x += (dx / d) * 2.4;
                    sh.y += (dy / d) * 2.4;
                } else if (sh.atkCd <= 0) {
                    target.hp -= 14;
                    effects.push({ text: `-14`, x: target.x + target.w/2, y: target.y, color: '#c084fc', life: 20 });
                    sh.atkCd = 35;
                }
            }
            if (sh.atkCd > 0) sh.atkCd--;
        });

        // Quái đuổi người chơi & chống dính chùm
        enemies = enemies.filter((en, idx) => {
            if (en.hp <= 0) {
                loots.push({
                    x: en.x + en.w/2, y: en.y + en.h/2,
                    type: en.isBoss ? 'SWORD' : 'GOLD',
                    label: en.isBoss ? 'S-RANK SWORD' : 'VÀNG'
                });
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

            if (d > 58) {
                en.x += (dx / d) * en.speed;
                en.y += (dy / d) * en.speed;
            }

            enemies.forEach((other, oIdx) => {
                if (idx === oIdx) return;
                const sx = (en.x + en.w/2) - (other.x + other.w/2);
                const sy = (en.y + en.h/2) - (other.y + other.h/2);
                const sd = Math.hypot(sx, sy);
                const minDist = (en.w + other.w) * 0.52;
                if (sd > 0 && sd < minDist) {
                    const push = (minDist - sd) * 0.08;
                    en.x += (sx / sd) * push;
                    en.y += (sy / sd) * push;
                }
            });

            return true;
        });

        loots = loots.filter(item => {
            if (Math.hypot((p1.x + p1.w/2) - item.x, (p1.y + p1.h/2) - item.y) < 42 ||
                Math.hypot((p2.x + p2.w/2) - item.x, (p2.y + p2.h/2) - item.y) < 42) {
                setDialog(`Nhặt được vật phẩm: ${item.label}!`);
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

// --- VẼ NHÂN VẬT BẰNG SPRITE PNG (TỰ LẬT TRÁI/PHẢI) ---
function drawPlayer(p) {
    let img;
    if (p.id === 'P1') {
        if (p.dashTimer > 0) img = assets.p1Dash;
        else if (p.skillTimer > 0) img = assets.p1Skill;
        else if (p.atkTimer > 0) img = assets.p1Atk;
        else if (p.moving) img = assets.p1Run;
        else img = assets.p1Idle;
    } else {
        if (p.dashTimer > 0) img = assets.p2Dash;
        else if (p.skillTimer > 0) img = assets.p2Skill;
        else if (p.atkTimer > 0) img = assets.p2Atk;
        else if (p.moving) img = assets.p2Run;
        else img = assets.p2Idle;
    }

    const bob = (p.moving && !isLoaded(img)) ? Math.sin(Date.now() / 80) * 3 : 0;

    ctx.save();
    if (!isLoaded(img)) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath();
        ctx.ellipse(p.x + p.w/2, p.y + p.h, 16, 6, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    if (isLoaded(img)) {
        ctx.translate(p.x + p.w / 2, p.y);
        ctx.scale(p.dir, 1);
        ctx.drawImage(img, -p.w / 2, 0, p.w, p.h);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    } else {
        ctx.fillStyle = p.id === 'P1' ? '#0f172a' : '#f8fafc';
        ctx.fillRect(p.x + 8, p.y + 18 + bob, p.w - 16, p.h - 18);
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(p.x + 12, p.y + 4 + bob, p.w - 24, 16);
    }

    ctx.fillStyle = p.color;
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.id, p.x + p.w / 2, p.y - 6);
    ctx.restore();
}

// --- VẼ THẾ GIỚI THỰC ---
function drawRealWorldBackground() {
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

    // Lối dẫn lên cổng hầm ngục
    ctx.fillStyle = '#64748b';
    ctx.fillRect(435, 115, 90, 110);

    // 1. Tòa nhà Hiệp hội Thợ săn
    if (isLoaded(assets.guild)) {
        ctx.drawImage(assets.guild, 40, 12, 265, 185);
    } else {
        ctx.fillStyle = '#334155'; ctx.fillRect(50, 30, 250, 150);
        ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('HIỆP HỘI THỢ SĂN', 175, 105);
    }

    // 2. Quầy Đo sức mạnh
    if (isLoaded(assets.rankBooth)) {
        ctx.drawImage(assets.rankBooth, 675, 22, 210, 155);
    } else {
        ctx.fillStyle = '#f1f5f9'; ctx.fillRect(675, 35, 210, 110);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('RANK EVALUATION', 780, 95);
    }

    // 3. Phòng Gym
    if (isLoaded(assets.gym)) {
        ctx.drawImage(assets.gym, 670, 355, 220, 165);
    } else {
        ctx.fillStyle = '#1e3a8a'; ctx.fillRect(670, 370, 220, 130);
        ctx.fillStyle = '#facc15'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('GYM', 780, 440);
    }

    // Cổng Hầm Ngục
    const pulse = Math.sin(Date.now() / 220) * 6;
    const pw = 96 + pulse;
    const ph = 112 + pulse;
    if (isLoaded(assets.portal)) {
        ctx.drawImage(assets.portal, realPortal.x - pw / 2, realPortal.y - ph / 2, pw, ph);
    } else {
        ctx.beginPath(); ctx.arc(realPortal.x, realPortal.y, realPortal.r + pulse / 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.35)'; ctx.fill();
    }
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('CỔNG HẦM NGỤC', realPortal.x, realPortal.y - 62);
}

// --- VẼ HẦM NGỤC ---
function drawDungeonBackground() {
    ctx.fillStyle = '#1e1b2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#27233a';
    for (let y = 0; y < canvas.height; y += 48) {
        for (let x = 0; x < canvas.width; x += 48) {
            if (((x / 48) + (y / 48)) % 2 === 0) ctx.fillRect(x + 2, y + 2, 44, 44);
        }
    }

    // Cổng thoát về Thế giới thực
    ctx.beginPath(); ctx.arc(dungeonExit.x, dungeonExit.y, dungeonExit.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.25)'; ctx.fill();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('VỀ THÀNH PHỐ', dungeonExit.x, dungeonExit.y - 44);
}

// --- VÒNG LẶP VẼ CHÍNH (CÓ Y-SORTING) ---
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentWorld === 'REAL') {
        drawRealWorldBackground();

        const renderList = [
            ...realProps.map(prop => ({
                sortY: prop.y + prop.h,
                draw: () => {
                    ctx.fillStyle = 'rgba(0,0,0,0.22)';
                    ctx.beginPath();
                    ctx.ellipse(prop.x + prop.w / 2, prop.y + prop.h - 4, prop.w * 0.35, 6, 0, 0, Math.PI * 2);
                    ctx.fill();
                    const img = assets[prop.type];
                    if (isLoaded(img)) ctx.drawImage(img, prop.x, prop.y, prop.w, prop.h);
                }
            })),
            { sortY: p1.y + p1.h, draw: () => drawPlayer(p1) },
            { sortY: p2.y + p2.h, draw: () => drawPlayer(p2) }
        ];

        renderList.sort((a, b) => a.sortY - b.sortY);
        renderList.forEach(item => item.draw());
    } else {
        drawDungeonBackground();

        const renderList = [
            ...dungeonProps.map(prop => ({
                sortY: prop.y + prop.h,
                draw: () => {
                    const img = assets[prop.type];
                    if (isLoaded(img)) ctx.drawImage(img, prop.x, prop.y, prop.w, prop.h);
                }
            })),
            ...loots.map(item => ({
                sortY: item.y,
                draw: () => {
                    const img = item.type === 'SWORD' ? assets.swordLoot : assets.gold;
                    if (isLoaded(img)) {
                        ctx.drawImage(img, item.x - 18, item.y - 18, 36, 36);
                    } else {
                        ctx.fillStyle = '#facc15';
                        ctx.beginPath(); ctx.arc(item.x, item.y, 10, 0, Math.PI * 2); ctx.fill();
                    }
                    ctx.fillStyle = '#fef08a'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
                    ctx.fillText(item.label, item.x, item.y - 22);
                }
            })),
            ...shadows.map(sh => ({
                sortY: sh.y + sh.h,
                draw: () => {
                    if (isLoaded(assets.shadowKnight)) {
                        ctx.drawImage(assets.shadowKnight, sh.x, sh.y, sh.w, sh.h);
                    } else {
                        ctx.fillStyle = '#09090b'; ctx.fillRect(sh.x, sh.y, 32, 42);
                        ctx.strokeStyle = '#a855f7'; ctx.strokeRect(sh.x, sh.y, 32, 42);
                    }
                }
            })),
            ...enemies.map(en => ({
                sortY: en.y + en.h,
                draw: () => {
                    const img = en.isBoss ? assets.bossGolem : assets.goblin;
                    if (isLoaded(img)) {
                        ctx.drawImage(img, en.x, en.y, en.w, en.h);
                    } else {
                        ctx.fillStyle = en.isBoss ? '#7f1d1d' : '#15803d';
                        ctx.fillRect(en.x, en.y, en.w, en.h);
                    }
                    ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
                    ctx.fillText(en.name, en.x + en.w / 2, en.y - 14);
                    ctx.fillStyle = '#000'; ctx.fillRect(en.x, en.y - 9, en.w, 6);
                    ctx.fillStyle = '#ef4444'; ctx.fillRect(en.x, en.y - 9, en.w * Math.max(0, en.hp / en.maxHp), 6);
                }
            })),
            { sortY: p1.y + p1.h, draw: () => drawPlayer(p1) },
            { sortY: p2.y + p2.h, draw: () => drawPlayer(p2) }
        ];

        renderList.sort((a, b) => a.sortY - b.sortY);
        renderList.forEach(item => item.draw());
    }

    // Hiệu ứng chiêu thức & số sát thương
    effects.forEach(ef => {
        if (ef.text) {
            ctx.fillStyle = ef.color; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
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
