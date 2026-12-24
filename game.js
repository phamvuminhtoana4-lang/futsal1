const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const worldNameEl = document.getElementById('world-name');
const subStatusEl = document.getElementById('sub-status');
const dialogTextEl = document.getElementById('dialog-text');

let currentWorld = 'REAL'; // 'REAL' hoặc 'DUNGEON'
const keys = {};

// Lắng nghe bàn phím
window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    // Kỹ năng P1
    if (e.code === 'KeyJ') attack(p1, 'SLASH');
    if (e.code === 'KeyK') summonShadows(p1);
    if (e.code === 'KeyL') dash(p1);

    // Kỹ năng P2
    if (e.code === 'Digit1' || e.code === 'Numpad1') attack(p2, 'THRUST');
    if (e.code === 'Digit2' || e.code === 'Numpad2') swordDance(p2);
    if (e.code === 'Digit3' || e.code === 'Numpad3') dash(p2);
});
window.addEventListener('keyup', (e) => keys[e.code] = false);

// Khởi tạo 2 nhân vật
const p1 = {
    id: 'P1', name: 'Sung Jin-Woo', x: 420, y: 360, w: 30, h: 42,
    speed: 3.6, color: '#38bdf8', lv: 24,
    hp: 100, maxHp: 100, mp: 100, maxMp: 100,
    dir: 1, atkTimer: 0, dashTimer: 0, moving: false, exp: 0
};

const p2 = {
    id: 'P2', name: 'Cha Hae-In', x: 500, y: 360, w: 30, h: 42,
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

// Vị trí tinh thể tím trang trí trong hầm ngục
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

        // Cập nhật lính bóng tối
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

        // Cập nhật quái & CHỐNG DỒN CỤC (separation)
        enemies = enemies.filter((en, idx) => {
            if (en.hp <= 0) {
                loots.push({ x: en.x + en.w/2, y: en.y + en.h/2, type: en.isBoss ? 'S-RANK SWORD' : 'TINH THẠCH' });
                p1.exp += en.isBoss ? 100 : 30;
                p2.exp += en.isBoss ? 100 : 30;
                if (p1.exp >= 100) { p1.lv++; p1.exp = 0; setDialog('P1 LÊN CẤP! Sức mạnh tăng vượt trội!'); }
                if (p2.exp >= 100) { p2.lv++; p2.exp = 0; setDialog('P2 LÊN CẤP! Tốc độ kiếm tăng!'); }
                return false;
            }

            // Đuổi theo người chơi gần nhất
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

            // Đẩy nhẹ ra để quái không dính chùm vào nhau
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

// --- HÀM VẼ ĐỒ HỌA CHI TIẾT ---

function drawTree(x, y) {
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(x, y + 26, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c3a21'; ctx.fillRect(x - 6, y, 12, 26);
    ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(x, y - 6, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(x - 6, y - 12, 12, 0, Math.PI * 2); ctx.fill();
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

function drawRealWorld() {
    // Vỉa hè lát gạch sáng
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }

    // Mặt đường nhựa + vạch kẻ đường
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 210, canvas.width, 140);
    ctx.fillStyle = '#f8fafc';
    for (let x = 20; x < canvas.width; x += 70) {
        ctx.fillRect(x, 277, 36, 6);
    }

    // 1. Tòa nhà Hiệp hội Thợ săn
    ctx.fillStyle = '#334155'; ctx.fillRect(50, 35, 260, 155);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(50, 35, 260, 20);
    ctx.fillStyle = '#38bdf8';
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
            ctx.fillRect(72 + c * 58, 70 + r * 42, 42, 26);
        }
    }
    ctx.fillStyle = '#0f172a'; ctx.fillRect(145, 148, 70, 42);
    ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HIỆP HỘI THỢ SĂN', 180, 50);

    // 2. Quầy Đo sức mạnh (Rank Evaluation)
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(670, 190, 230, 110);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(670, 190, 230, 28);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(685, 230, 200, 50);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText('RANK EVALUATION - ĐO SỨC MẠNH', 785, 208);

    // 3. Phòng Gym
    ctx.fillStyle = '#1e3a8a'; ctx.fillRect(670, 345, 230, 130);
    ctx.fillStyle = '#facc15'; ctx.fillRect(745, 360, 80, 28);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText('GYM', 785, 379);
    ctx.fillStyle = '#60a5fa'; ctx.fillRect(695, 405, 180, 50);

    // Cây xanh trang trí
    drawTree(35, 360); drawTree(120, 440); drawTree(340, 150); drawTree(620, 130); drawTree(920, 320);

    // Cổng Hầm Ngục xoáy năng lượng
    const t = Date.now() / 180;
    ctx.save();
    ctx.translate(realPortal.x, realPortal.y);
    ctx.beginPath(); ctx.arc(0, 0, realPortal.r + Math.sin(t) * 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, realPortal.r - 6, 0, Math.PI * 2);
    ctx.fillStyle = '#1e1b4b'; ctx.fill();
    ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, realPortal.r - 12, t, t + Math.PI * 1.4); ctx.stroke();
    ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, realPortal.r - 22, -t, -t + Math.PI * 1.2); ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('CỔNG HẦM NGỤC', realPortal.x, realPortal.y - 54);
}

function drawDungeon() {
    // Nền đá hầm ngục lát ô
    ctx.fillStyle = '#1e1b2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#27233a';
    for (let y = 0; y < canvas.height; y += 48) {
        for (let x = 0; x < canvas.width; x += 48) {
            if (((x / 48) + (y / 48)) % 2 === 0) {
                ctx.fillRect(x + 2, y + 2, 44, 44);
            }
        }
    }

    // Tinh thể tím
    crystals.forEach(c => drawCrystal(c.x, c.y, c.s));

    // Cổng thoát về Thế giới thực
    ctx.beginPath(); ctx.arc(dungeonExit.x, dungeonExit.y, dungeonExit.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.25)'; ctx.fill();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('VỀ THÀNH PHỐ', dungeonExit.x, dungeonExit.y - 44);

    // Lính bóng tối (áo giáp đen + mắt tím phát sáng)
    shadows.forEach(sh => {
        ctx.fillStyle = '#09090b'; ctx.fillRect(sh.x - 10, sh.y - 12, 22, 32);
        ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 1.5; ctx.strokeRect(sh.x - 10, sh.y - 12, 22, 32);
        ctx.fillStyle = '#c084fc'; ctx.fillRect(sh.x - 4, sh.y - 6, 4, 4); ctx.fillRect(sh.x + 3, sh.y - 6, 4, 4);
    });

    // Vật phẩm rơi
    loots.forEach(item => {
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(item.x, item.y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText(item.type, item.x, item.y - 13);
    });

    // Vẽ Quái & Boss
    enemies.forEach(en => {
        // Bóng dưới chân
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.ellipse(en.x + en.w/2, en.y + en.h, en.w * 0.45, 8, 0, 0, Math.PI * 2); ctx.fill();

        if (en.isBoss) {
            // Quỷ Vương Golem
            ctx.fillStyle = '#450a0a'; ctx.fillRect(en.x, en.y + 18, en.w, en.h - 18);
            ctx.fillStyle = '#7f1d1d'; ctx.fillRect(en.x + 8, en.y, en.w - 16, 28);
            // Sừng
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(en.x + 2, en.y - 10, 10, 14); ctx.fillRect(en.x + en.w - 12, en.y - 10, 10, 14);
            // Mắt đỏ rực
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(en.x + 18, en.y + 10, 10, 6); ctx.fillRect(en.x + en.w - 28, en.y + 10, 10, 6);
        } else {
            // Goblin
            ctx.fillStyle = '#15803d'; ctx.fillRect(en.x + 4, en.y + 12, en.w - 8, en.h - 12);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(en.x + 6, en.y, en.w - 12, 16);
            ctx.fillStyle = '#ef4444'; ctx.fillRect(en.x + 10, en.y + 6, 4, 4); ctx.fillRect(en.x + 18, en.y + 6, 4, 4);
        }

        // Tên & thanh máu
        ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(en.name, en.x + en.w/2, en.y - 18);
        ctx.fillStyle = '#000'; ctx.fillRect(en.x, en.y - 12, en.w, 6);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(en.x, en.y - 12, en.w * Math.max(0, en.hp / en.maxHp), 6);
    });
}

function drawPlayer(p) {
    const bob = p.moving ? Math.sin(Date.now() / 80) * 3 : 0;
    ctx.save();
    // Bóng dưới chân
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath(); ctx.ellipse(p.x + p.w/2, p.y + p.h, 16, 6, 0, 0, Math.PI * 2); ctx.fill();

    if (p.id === 'P1') {
        // Sung Jin-Woo (Áo khoác đen, tóc đen, song dao xanh)
        ctx.fillStyle = '#0f172a'; ctx.fillRect(p.x + 2, p.y + 14 + bob, p.w - 4, p.h - 14);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(p.x + 8, p.y + 16 + bob, p.w - 16, 20);
        ctx.fillStyle = '#fde68a'; ctx.fillRect(p.x + 6, p.y + 2 + bob, p.w - 12, 13);
        ctx.fillStyle = '#020617'; ctx.fillRect(p.x + 4, p.y - 2 + bob, p.w - 8, 9);
        // Song dao
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(p.x + (p.dir > 0 ? p.w - 2 : -18), p.y + 20 + bob, p.atkTimer > 0 ? 26 : 16, 5);
    } else {
        // Cha Hae-In (Giáp trắng đỏ, tóc vàng, kiếm ánh sáng)
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(p.x + 2, p.y + 14 + bob, p.w - 4, p.h - 14);
        ctx.fillStyle = '#b91c1c'; ctx.fillRect(p.x + 6, p.y + 18 + bob, p.w - 12, 12);
        ctx.fillStyle = '#fde68a'; ctx.fillRect(p.x + 6, p.y + 2 + bob, p.w - 12, 13);
        ctx.fillStyle = '#eab308'; ctx.fillRect(p.x + 4, p.y - 2 + bob, p.w - 8, 10);
        // Kiếm ánh sáng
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
        drawRealWorld();
    } else {
        drawDungeon();
    }

    drawPlayer(p1);
    drawPlayer(p2);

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
