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

    // Kỹ năng P2 (bàn phím dự phòng khi không cắm tay cầm)
    if (e.code === 'Digit1' || e.code === 'Numpad1') attack(p2, 'THRUST');
    if (e.code === 'Digit2' || e.code === 'Numpad2') swordDance(p2);
    if (e.code === 'Digit3' || e.code === 'Numpad3') dash(p2);
});
window.addEventListener('keyup', (e) => keys[e.code] = false);

// Khởi tạo 2 nhân vật
const p1 = {
    id: 'P1', name: 'Sung Jin-Woo', x: 420, y: 360, w: 28, h: 38,
    speed: 3.6, color: '#38bdf8', cloak: '#0f172a',
    hp: 100, maxHp: 100, mp: 100, maxMp: 100, lv: 24,
    dir: 1, atkTimer: 0, dashTimer: 0, hitTimer: 0,
    exp: 0
};

const p2 = {
    id: 'P2', name: 'Cha Hae-In', x: 500, y: 360, w: 28, h: 38,
    speed: 3.8, color: '#facc15', cloak: '#f8fafc',
    hp: 100, maxHp: 100, mp: 100, maxMp: 100, lv: 22,
    dir: -1, atkTimer: 0, dashTimer: 0, hitTimer: 0,
    exp: 0
};

// Danh sách lính bóng tối, quái, vật phẩm và hiệu ứng
let shadows = [];
let enemies = [];
let effects = [];
let loots = [];

// Các địa điểm trong Thế giới thực
const realBuildings = [
    { x: 60,  y: 70,  w: 220, h: 120, color: '#334155', label: 'HIỆP HỘI THỢ SĂN', type: 'GUILD' },
    { x: 680, y: 200, w: 210, h: 100, color: '#475569', label: 'ĐO SỨC MẠNH (RANK)', type: 'RANK' },
    { x: 680, y: 340, w: 210, h: 110, color: '#1e3a8a', label: 'PHÒNG GYM', type: 'GYM' }
];

const realPortal = { x: 480, y: 120, r: 42 };
const dungeonExit = { x: 80, y: 270, r: 36 };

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
        p1.x = 160; p1.y = 240;
        p2.x = 160; p2.y = 300;
        spawnDungeonWave();
        setDialog('Đã tiến vào Hầm Ngục! Tiêu diệt Quỷ Vương Golem và đàn Goblin để nhặt Tinh Thạch.');
    } else {
        worldNameEl.textContent = 'THẾ GIỚI THỰC';
        subStatusEl.textContent = 'Hiệp hội Thợ săn';
        enemies = [];
        p1.x = 440; p1.y = 220;
        p2.x = 520; p2.y = 220;
        p1.hp = p1.maxHp; p1.mp = p1.maxMp;
        p2.hp = p2.maxHp; p2.mp = p2.maxMp;
        setDialog('Đã trở về Thế giới thực! Máu và Mana đã được hồi phục hoàn toàn.');
    }
}

function spawnDungeonWave() {
    enemies = [
        { x: 680, y: 240, w: 68, h: 82, hp: 400, maxHp: 400, name: 'Quỷ Vương Golem', isBoss: true, speed: 0.9 },
        { x: 580, y: 140, w: 30, h: 36, hp: 80, maxHp: 80, name: 'Goblin', isBoss: false, speed: 1.4 },
        { x: 620, y: 380, w: 30, h: 36, hp: 80, maxHp: 80, name: 'Goblin', isBoss: false, speed: 1.4 },
        { x: 760, y: 360, w: 30, h: 36, hp: 80, maxHp: 80, name: 'Goblin', isBoss: false, speed: 1.4 }
    ];
}

// Kỹ năng tấn công cơ bản
function attack(player, type) {
    player.atkTimer = 12;
    const hitX = player.x + player.dir * 45;
    const hitY = player.y;

    effects.push({
        x: hitX, y: hitY, r: type === 'SLASH' ? 42 : 34,
        color: type === 'SLASH' ? '#38bdf8' : '#fde047',
        life: 14
    });

    if (currentWorld === 'DUNGEON') {
        enemies.forEach((en) => {
            const dist = Math.hypot((en.x + en.w/2) - hitX, (en.y + en.h/2) - hitY);
            if (dist < 65) {
                const dmg = type === 'SLASH' ? 35 : 30;
                en.hp -= dmg;
                effects.push({ text: `-${dmg}`, x: en.x + en.w/2, y: en.y, color: '#ef4444', life: 28 });
            }
        });
    }
}

// P1: Trích xuất bóng tối (Arise!)
function summonShadows(player) {
    if (player.mp < 25) return setDialog('P1 không đủ MP để Trích Xuất Bóng Tối!');
    player.mp -= 25;
    effects.push({ x: player.x, y: player.y, r: 90, color: '#a855f7', life: 25 });
    setDialog('P1: "TRÍCH XUẤT! (ARISE!)" — Lính bóng tối đã xuất trận!');

    for (let i = 0; i < 2; i++) {
        if (shadows.length < 5) {
            shadows.push({
                x: player.x + (Math.random() * 60 - 30),
                y: player.y + (Math.random() * 60 - 30),
                atkCd: 0
            });
        }
    }
}

// P2: Kiếm vũ ánh sáng
function swordDance(player) {
    if (player.mp < 25) return setDialog('P2 không đủ MP để dùng Kiếm Vũ!');
    player.mp -= 25;
    effects.push({ x: player.x, y: player.y, r: 100, color: '#facc15', life: 24 });
    setDialog('P2: "KIẾM VŨ ÁNH SÁNG!" — Quét sát thương diện rộng!');

    if (currentWorld === 'DUNGEON') {
        enemies.forEach((en) => {
            const dist = Math.hypot((en.x + en.w/2) - player.x, (en.y + en.h/2) - player.y);
            if (dist < 130) {
                en.hp -= 65;
                effects.push({ text: `CRIT -65`, x: en.x + en.w/2, y: en.y - 10, color: '#facc15', life: 32 });
            }
        });
    }
}

// Lướt tốc biến
function dash(player) {
    player.dashTimer = 8;
    player.x += player.dir * 55;
    player.x = Math.max(20, Math.min(canvas.width - 40, player.x));
    effects.push({ x: player.x, y: player.y, r: 28, color: player.color, life: 12 });
}

// Hỗ trợ tay cầm (Gamepad API) cho Người chơi 2
function handleGamepadP2() {
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = gps[0];
    if (!gp) return;

    const deadzone = 0.25;
    if (gp.axes[0] < -deadzone) { p2.x -= p2.speed; p2.dir = -1; }
    if (gp.axes[0] > deadzone)  { p2.x += p2.speed; p2.dir = 1; }
    if (gp.axes[1] < -deadzone) p2.y -= p2.speed;
    if (gp.axes[1] > deadzone)  p2.y += p2.speed;

    // Nút A (0): Tấn công | Nút X (2): Kiếm vũ | Nút B (1): Lướt
    if (gp.buttons[0].pressed && p2.atkTimer <= 0) attack(p2, 'THRUST');
    if (gp.buttons[2].pressed && p2.atkTimer <= 0) { swordDance(p2); p2.atkTimer = 20; }
    if (gp.buttons[1].pressed && p2.dashTimer <= 0) dash(p2);
}

function update() {
    // Điều khiển P1 (WASD)
    if (keys['KeyW']) p1.y -= p1.speed;
    if (keys['KeyS']) p1.y += p1.speed;
    if (keys['KeyA']) { p1.x -= p1.speed; p1.dir = -1; }
    if (keys['KeyD']) { p1.x += p1.speed; p1.dir = 1; }

    // Điều khiển P2 (Mũi tên dự phòng)
    if (keys['ArrowUp'])    p2.y -= p2.speed;
    if (keys['ArrowDown'])  p2.y += p2.speed;
    if (keys['ArrowLeft'])  { p2.x -= p2.speed; p2.dir = -1; }
    if (keys['ArrowRight']) { p2.x += p2.speed; p2.dir = 1; }

    handleGamepadP2();

    // Giới hạn trong khung canvas
    [p1, p2].forEach(p => {
        p.x = Math.max(20, Math.min(canvas.width - 40, p.x));
        p.y = Math.max(20, Math.min(canvas.height - 50, p.y));
        if (p.atkTimer > 0) p.atkTimer--;
        if (p.dashTimer > 0) p.dashTimer--;
        if (p.mp < p.maxMp) p.mp += 0.08;
    });

    // Tương tác theo từng thế giới
    if (currentWorld === 'REAL') {
        // Kiểm tra vào Cổng Hầm Ngục
        if (Math.hypot(p1.x - realPortal.x, p1.y - realPortal.y) < 48 ||
            Math.hypot(p2.x - realPortal.x, p2.y - realPortal.y) < 48) {
            switchWorld('DUNGEON');
        }
    } else {
        // Kiểm tra thoát khỏi Hầm Ngục
        if (Math.hypot(p1.x - dungeonExit.x, p1.y - dungeonExit.y) < 42 ||
            Math.hypot(p2.x - dungeonExit.x, p2.y - dungeonExit.y) < 42) {
            switchWorld('REAL');
        }

        // Cập nhật lính bóng tối đuổi theo quái
        shadows.forEach(sh => {
            if (enemies.length > 0) {
                const target = enemies[0];
                const dx = target.x - sh.x;
                const dy = target.y - sh.y;
                const d = Math.hypot(dx, dy);
                if (d > 25) {
                    sh.x += (dx / d) * 2.3;
                    sh.y += (dy / d) * 2.3;
                } else if (sh.atkCd <= 0) {
                    target.hp -= 12;
                    effects.push({ text: `-12`, x: target.x + 20, y: target.y, color: '#c084fc', life: 20 });
                    sh.atkCd = 35;
                }
            }
            if (sh.atkCd > 0) sh.atkCd--;
        });

        // Cập nhật quái & nhặt vật phẩm
        enemies = enemies.filter(en => {
            if (en.hp <= 0) {
                loots.push({ x: en.x + en.w/2, y: en.y + en.h/2, type: en.isBoss ? 'S-RANK SWORD' : 'TINH THẠCH' });
                p1.exp += en.isBoss ? 100 : 30;
                p2.exp += en.isBoss ? 100 : 30;
                if (p1.exp >= 100) { p1.lv++; p1.exp = 0; setDialog('P1 LÊN CẤP! Sức mạnh tăng vượt trội!'); }
                if (p2.exp >= 100) { p2.lv++; p2.exp = 0; setDialog('P2 LÊN CẤP! Tốc độ kiếm tăng!'); }
                return false;
            }
            // Di chuyển về phía P1
            const dx = p1.x - en.x;
            const dy = p1.y - en.y;
            const d = Math.hypot(dx, dy);
            if (d > 20) {
                en.x += (dx / d) * en.speed;
                en.y += (dy / d) * en.speed;
            }
            return true;
        });

        // Nhặt vật phẩm
        loots = loots.filter(item => {
            if (Math.hypot(p1.x - item.x, p1.y - item.y) < 35 || Math.hypot(p2.x - item.x, p2.y - item.y) < 35) {
                setDialog(`Nhặt được vật phẩm: ${item.type}!`);
                return false;
            }
            return true;
        });
    }

    // Cập nhật hiệu ứng
    effects = effects.filter(ef => {
        ef.life--;
        if (ef.text) ef.y -= 1.2;
        return ef.life > 0;
    });

    updateHUD();
}

function drawPlayer(p) {
    ctx.save();
    // Bóng dưới chân
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(p.x + p.w/2, p.y + p.h, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Thân nhân vật
    ctx.fillStyle = p.cloak;
    ctx.fillRect(p.x, p.y + 12, p.w, p.h - 12);

    // Đầu
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(p.x + 4, p.y, p.w - 8, 14);

    // Hào quang / Vũ khí
    ctx.fillStyle = p.color;
    if (p.atkTimer > 0) {
        ctx.fillRect(p.x + (p.dir > 0 ? p.w : -20), p.y + 16, 22, 6);
    } else {
        ctx.fillRect(p.x + (p.dir > 0 ? p.w : -6), p.y + 20, 6, 14);
    }

    // Nhãn P1/P2
    ctx.fillStyle = p.color;
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.id, p.x + p.w/2, p.y - 8);
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentWorld === 'REAL') {
        // Nền đường phố thành phố
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 220, canvas.width, 130);

        // Vẽ các tòa nhà
        realBuildings.forEach(b => {
            ctx.fillStyle = b.color;
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.strokeStyle = '#94a3b8';
            ctx.strokeRect(b.x, b.y, b.w, b.h);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 13px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(b.label, b.x + b.w/2, b.y + b.h/2 + 5);
        });

        // Vẽ Cổng Hầm Ngục
        const pulse = Math.sin(Date.now() / 200) * 6;
        ctx.beginPath();
        ctx.arc(realPortal.x, realPortal.y, realPortal.r + pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(realPortal.x, realPortal.y, realPortal.r - 8, 0, Math.PI * 2);
        ctx.fillStyle = '#1e3a8a';
        ctx.fill();
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CỔNG HẦM NGỤC', realPortal.x, realPortal.y - 52);
    } else {
        // Nền hầm ngục
        ctx.fillStyle = '#1e1b2e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Cổng thoát về Thế giới thực
        ctx.beginPath();
        ctx.arc(dungeonExit.x, dungeonExit.y, dungeonExit.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VỀ THÀNH PHỐ', dungeonExit.x, dungeonExit.y - 42);

        // Vẽ lính bóng tối
        shadows.forEach(sh => {
            ctx.fillStyle = '#09090b';
            ctx.fillRect(sh.x, sh.y, 24, 34);
            ctx.strokeStyle = '#a855f7';
            ctx.strokeRect(sh.x, sh.y, 24, 34);
        });

        // Vẽ vật phẩm rơi
        loots.forEach(item => {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(item.x, item.y, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = 'bold 10px sans-serif';
            ctx.fillText(item.type, item.x, item.y - 12);
        });

        // Vẽ quái
        enemies.forEach(en => {
            ctx.fillStyle = en.isBoss ? '#7f1d1d' : '#166534';
            ctx.fillRect(en.x, en.y, en.w, en.h);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(en.name, en.x + en.w/2, en.y - 12);

            // Thanh máu quái
            ctx.fillStyle = '#000';
            ctx.fillRect(en.x, en.y - 7, en.w, 5);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(en.x, en.y - 7, en.w * (en.hp / en.maxHp), 5);
        });
    }

    drawPlayer(p1);
    drawPlayer(p2);

    // Vẽ hiệu ứng chiêu thức & sát thương
    effects.forEach(ef => {
        if (ef.text) {
            ctx.fillStyle = ef.color;
            ctx.font = 'bold 15px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(ef.text, ef.x, ef.y);
        } else {
            ctx.strokeStyle = ef.color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2);
            ctx.stroke();
        }
    });
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
