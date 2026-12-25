// ============================================================
// ARENA BATTLER 1v1: SUNG JIN-WOO vs CHA HAE-IN
// (Chỉ giữ lại 2 nhân vật, không còn hầm ngục / quái / lính bóng tối)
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
// 1. NẠP ẢNH CHỈ 2 NHÂN VẬT: SUNG & NỮ THỢ SĂN (CHA HAE-IN)
// ============================================================
const ASSETS = {
    arenaBg: loadImg('map/Gemini_Generated_Image_b2d9a1c4a9b19116.png'), // Map đấu trường sáng
    units: {
        sung: {
            idle: loadImg('sung/screenshot_1798108454_no_bg.png'),
            run: loadImg('sung/screenshot_1798108470_no_bg.png'),
            attack: loadImg('sung/screenshot_1798108501_no_bg.png'),
            dash: loadImg('sung/screenshot_1798108517_no_bg.png'),
            down: loadImg('sung/screenshot_1798108527_no_bg.png')
        },
        cha: {
            idle: loadImg('nữ thợ săn/screenshot_1798108328_no_bg.png'),
            run: loadImg('nữ thợ săn/screenshot_1798108346_no_bg.png'),
            attack: loadImg('nữ thợ săn/screenshot_1798108398_no_bg.png'),
            dash: loadImg('nữ thợ săn/screenshot_1798108409_no_bg.png'),
            down: loadImg('nữ thợ săn/screenshot_1798108419_no_bg.png')
        }
    }
};

// ============================================================
// 2. DỮ LIỆU 2 NHÂN VẬT & 4 CHIÊU THỨC CÓ PP
// ============================================================
function makeFighter(id, name, spriteKey, x, facing, maxHp, spd, skills) {
    return {
        id, name, spriteKey,
        hp: maxHp, maxHp, spd,
        x, y: 360, facing,
        state: 'idle', stateTimer: 0,
        dodgeCd: 0, invuln: 0, protectTimer: 0,
        skills: skills.map(s => ({ ...s, maxPp: s.pp, cd: 0 }))
    };
}

const p1 = makeFighter('sung', 'Sung Jin-Woo', 'sung', 240, 1, 180, 275, [
    { name: 'Chém Bóng Tối', pp: 24, maxCd: 0.45, type: 'proj', dmg: 20, speed: 520, color: '#38bdf8', key: '1' },
    { name: 'Ám Kích', pp: 16, maxCd: 1.1, type: 'dashAtk', dmg: 30, color: '#a855f7', key: '2' },
    { name: 'Phi Đao Băng', pp: 16, maxCd: 0.8, type: 'proj', dmg: 24, speed: 620, color: '#60a5fa', key: '3' },
    { name: 'Khiên Bóng Tối', pp: 10, maxCd: 3.0, type: 'protect', duration: 1.5, color: '#94a3b8', key: '4' }
]);

const p2 = makeFighter('cha', 'Cha Hae-In', 'cha', 980, -1, 170, 290, [
    { name: 'Kiếm Quang', pp: 24, maxCd: 0.4, type: 'proj', dmg: 18, speed: 560, color: '#facc15', key: '1' },
    { name: 'Kiếm Vũ', pp: 14, maxCd: 1.3, type: 'aoe', dmg: 32, radius: 135, color: '#fde047', key: '2' },
    { name: 'Liên Trảm', pp: 16, maxCd: 0.85, type: 'proj', dmg: 22, speed: 640, color: '#fef08a', key: '3' },
    { name: 'Phòng Thủ', pp: 10, maxCd: 3.0, type: 'protect', duration: 1.5, color: '#94a3b8', key: '4' }
]);

let matchTimer = 299; // 4:59
let paused = false;
let gameOver = '';
let projectiles = [];
let effects = [];
let floatTexts = [];
let aiTimer = 0.8;
let twoPlayerMode = false; // Bấm Tab để bật/tắt chế độ 2 người cùng chơi

function getObstacles() {
    const cx = canvas.width / 2;
    return [
        { x: cx - 55, y: 84, w: 110, h: 68 },
        { x: cx - 55, y: canvas.height - 215, w: 110, h: 68 }
    ];
}

function rectCircleHit(rx, ry, rw, rh, cx, cy, cr) {
    const nx = Math.max(rx, Math.min(cx, rx + rw));
    const ny = Math.max(ry, Math.min(cy, ry + rh));
    return Math.hypot(cx - nx, cy - ny) < cr;
}

function addFloat(x, y, text, color = '#fff', size = 20) {
    floatTexts.push({ x, y, text, color, size, life: 0.9, vy: -45 });
}

// ============================================================
// 3. ĐIỀU KHIỂN
// ============================================================
const keys = {};
const uiButtons = [];

window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (k === 'p') paused = !paused;
    if (k === 'tab') { e.preventDefault(); twoPlayerMode = !twoPlayerMode; }
    if (k === 'r' && gameOver) location.reload();
    if (paused || gameOver) return;

    // P1: Sung Jin-Woo
    if (k === '1' || k === 'j') useSkill(p1, p2, 0);
    if (k === '2' || k === 'k') useSkill(p1, p2, 1);
    if (k === '3' || k === 'l') useSkill(p1, p2, 2);
    if (k === '4' || k === 'i') useSkill(p1, p2, 3);
    if (k === ' ') { e.preventDefault(); doDodge(p1, 'wasd'); }
});
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

canvas.addEventListener('mousedown', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (const b of uiButtons) {
        if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) {
            b.onClick();
            return;
        }
    }
});

function moveWithObstacles(ent, dx, dy, r = 24) {
    const obs = getObstacles();
    const nx = Math.max(60, Math.min(canvas.width - 60, ent.x + dx));
    if (!obs.some(o => rectCircleHit(o.x, o.y, o.w, o.h, nx, ent.y, r))) ent.x = nx;
    const ny = Math.max(115, Math.min(canvas.height - 95, ent.y + dy));
    if (!obs.some(o => rectCircleHit(o.x, o.y, o.w, o.h, ent.x, ny, r))) ent.y = ny;
}

function doDodge(f, mode) {
    if (f.hp <= 0 || f.dodgeCd > 0) return;
    let dx = 0, dy = 0;
    if (mode === 'wasd') {
        if (keys['a']) dx -= 1; if (keys['d']) dx += 1;
        if (keys['w']) dy -= 1; if (keys['s']) dy += 1;
    } else {
        if (keys['arrowleft']) dx -= 1; if (keys['arrowright']) dx += 1;
        if (keys['arrowup']) dy -= 1; if (keys['arrowdown']) dy += 1;
    }
    if (dx === 0 && dy === 0) dx = f.facing;
    const len = Math.hypot(dx, dy);
    moveWithObstacles(f, (dx / len) * 145, (dy / len) * 145);
    f.invuln = 0.4; f.dodgeCd = 0.9;
    f.state = 'dash'; f.stateTimer = 0.24;
    addFloat(f.x, f.y - 45, 'DODGE!', '#fde047', 16);
}

function useSkill(caster, target, idx) {
    if (caster.hp <= 0 || target.hp <= 0) return;
    const sk = caster.skills[idx];
    if (!sk || sk.pp <= 0 || sk.cd > 0) return;

    sk.pp--; sk.cd = sk.maxCd;
    caster.state = 'attack'; caster.stateTimer = 0.24;

    const dx = target.x - caster.x, dy = target.y - caster.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    caster.facing = dx >= 0 ? 1 : -1;

    if (sk.type === 'proj') {
        projectiles.push({
            owner: caster.id, x: caster.x, y: caster.y - 10,
            vx: (dx / dist) * sk.speed, vy: (dy / dist) * sk.speed,
            dmg: sk.dmg, color: sk.color, life: 1.8, r: 10
        });
    } else if (sk.type === 'dashAtk') {
        moveWithObstacles(caster, (dx / dist) * Math.min(dist, 220), (dy / dist) * Math.min(dist, 220));
        if (Math.hypot(target.x - caster.x, target.y - caster.y) < 105) applyDamage(target, sk.dmg);
    } else if (sk.type === 'aoe') {
        effects.push({ x: caster.x, y: caster.y, r: sk.radius, color: sk.color, life: 0.3, maxLife: 0.3 });
        if (Math.hypot(target.x - caster.x, target.y - caster.y) < sk.radius + 40) applyDamage(target, sk.dmg);
    } else if (sk.type === 'protect') {
        caster.protectTimer = sk.duration;
        addFloat(caster.x, caster.y - 55, 'PROTECT!', '#93c5fd', 18);
    }
}

function applyDamage(target, dmg) {
    if (target.invuln > 0) return;
    if (target.protectTimer > 0) {
        addFloat(target.x, target.y - 50, 'ĐÃ CHẶN!', '#93c5fd', 18);
        return;
    }
    target.hp = Math.max(0, target.hp - dmg);
    target.invuln = 0.4;
    addFloat(target.x, target.y - 50, `-${dmg}`, '#f87171', 20);
    if (target.hp <= 0) {
        target.state = 'down';
        gameOver = target.id === 'cha' ? 'SUNG JIN-WOO CHIẾN THẮNG!' : 'CHA HAE-IN CHIẾN THẮNG!';
    }
}

// ============================================================
// 4. VÒNG LẶP CẬP NHẬT
// ============================================================
function tickFighter(f, dt) {
    f.dodgeCd = Math.max(0, f.dodgeCd - dt);
    f.invuln = Math.max(0, f.invuln - dt);
    f.protectTimer = Math.max(0, f.protectTimer - dt);
    f.skills.forEach(s => { s.cd = Math.max(0, s.cd - dt); });
    if (f.stateTimer > 0) f.stateTimer -= dt;
}

function update(dt) {
    if (paused || gameOver) return;
    matchTimer = Math.max(0, matchTimer - dt);
    if (matchTimer <= 0) { gameOver = 'HẾT GIỜ!'; return; }

    tickFighter(p1, dt);
    tickFighter(p2, dt);

    // Di chuyển P1 (WASD)
    if (p1.stateTimer <= 0) {
        let mx = 0, my = 0;
        if (keys['a']) mx -= 1; if (keys['d']) mx += 1;
        if (keys['w']) my -= 1; if (keys['s']) my += 1;
        if (mx !== 0 || my !== 0) {
            const len = Math.hypot(mx, my);
            moveWithObstacles(p1, (mx / len) * p1.spd * dt, (my / len) * p1.spd * dt);
            if (mx !== 0) p1.facing = mx > 0 ? 1 : -1;
            p1.state = 'run';
        } else p1.state = 'idle';
    }

    // P2: Chế độ 2 người (Mũi tên) hoặc AI tự đánh
    if (twoPlayerMode) {
        if (p2.stateTimer <= 0) {
            let mx = 0, my = 0;
            if (keys['arrowleft']) mx -= 1; if (keys['arrowright']) mx += 1;
            if (keys['arrowup']) my -= 1; if (keys['arrowdown']) my += 1;
            if (mx !== 0 || my !== 0) {
                const len = Math.hypot(mx, my);
                moveWithObstacles(p2, (mx / len) * p2.spd * dt, (my / len) * p2.spd * dt);
                if (mx !== 0) p2.facing = mx > 0 ? 1 : -1;
                p2.state = 'run';
            } else p2.state = 'idle';
        }
    } else {
        const dx = p1.x - p2.x, dy = p1.y - p2.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        p2.facing = dx >= 0 ? 1 : -1;
        if (p2.stateTimer <= 0) {
            if (dist > 250) { moveWithObstacles(p2, (dx / dist) * p2.spd * 0.65 * dt, (dy / dist) * p2.spd * 0.65 * dt); p2.state = 'run'; }
            else if (dist < 140) { moveWithObstacles(p2, -(dx / dist) * p2.spd * 0.55 * dt, -(dy / dist) * p2.spd * 0.55 * dt); p2.state = 'run'; }
            else p2.state = 'idle';
        }
        aiTimer -= dt;
        if (aiTimer <= 0) {
            aiTimer = 1.0 + Math.random() * 0.6;
            const choice = dist < 130 ? 1 : (Math.random() < 0.7 ? 0 : 2);
            useSkill(p2, p1, choice);
        }
    }

    // Cập nhật đạn
    const obs = getObstacles();
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const pr = projectiles[i];
        pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.life -= dt;
        if (pr.life <= 0 || obs.some(o => rectCircleHit(o.x, o.y, o.w, o.h, pr.x, pr.y, pr.r))) {
            projectiles.splice(i, 1); continue;
        }
        const target = pr.owner === 'sung' ? p2 : p1;
        if (Math.hypot(pr.x - target.x, pr.y - target.y) < 34) {
            applyDamage(target, pr.dmg); projectiles.splice(i, 1);
        }
    }

    for (let i = effects.length - 1; i >= 0; i--) {
        effects[i].life -= dt;
        if (effects[i].life <= 0) effects.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
        floatTexts[i].y += floatTexts[i].vy * dt;
        floatTexts[i].life -= dt;
        if (floatTexts[i].life <= 0) floatTexts.splice(i, 1);
    }
}

// ============================================================
// 5. VẼ SÂN ĐẤU & GIAO DIỆN
// ============================================================
function drawSprite(img, x, y, w, h, facing) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    ctx.save();
    ctx.translate(x, y);
    if (facing < 0) ctx.scale(-1, 1);
    ctx.drawImage(img, -w / 2, -h + 24, w, h);
    ctx.restore();
}

function render() {
    uiButtons.length = 0;

    if (ASSETS.arenaBg && ASSETS.arenaBg.complete && ASSETS.arenaBg.naturalWidth > 0) {
        ctx.drawImage(ASSETS.arenaBg, 0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    getObstacles().forEach(o => {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)'; ctx.fillRect(o.x, o.y, o.w, o.h);
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 3; ctx.strokeRect(o.x, o.y, o.w, o.h);
    });

    effects.forEach(ef => {
        ctx.save(); ctx.globalAlpha = ef.life / ef.maxLife; ctx.fillStyle = ef.color;
        ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });

    [p1, p2].forEach(f => {
        const bank = ASSETS.units[f.spriteKey];
        drawSprite(bank[f.state] || bank.idle, f.x, f.y, 78, 92, f.facing);
        if (f.protectTimer > 0) {
            ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(f.x, f.y - 16, 46, 0, Math.PI * 2); ctx.stroke();
        }
    });

    projectiles.forEach(pr => {
        ctx.fillStyle = pr.color;
        ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.r, 0, Math.PI * 2); ctx.fill();
    });

    floatTexts.forEach(f => {
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.font = `bold ${f.size}px sans-serif`; ctx.textAlign = 'center';
        ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y);
        ctx.globalAlpha = 1;
    });

    // TOP HUD: Thanh máu P1 (trái), Timer + PAUSE (giữa), P2 (phải)
    ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(16, 12, 340, 68);
    ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#38bdf8';
    ctx.fillText(p1.name, 28, 36);
    ctx.fillStyle = '#334155'; ctx.fillRect(28, 44, 314, 12);
    ctx.fillStyle = '#34d399'; ctx.fillRect(28, 44, 314 * (p1.hp / p1.maxHp), 12);
    ctx.font = '12px sans-serif'; ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`${Math.ceil(p1.hp)} / ${p1.maxHp} HP`, 28, 72);

    const mins = Math.floor(matchTimer / 60);
    const secs = String(Math.floor(matchTimer % 60)).padStart(2, '0');
    ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(canvas.width / 2 - 58, 12, 116, 40);
    ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
    ctx.fillText(`${mins}:${secs}`, canvas.width / 2, 39);

    const pauseBtn = { x: canvas.width / 2 - 50, y: 56, w: 100, h: 28, onClick: () => { paused = !paused; } };
    uiButtons.push(pauseBtn);
    ctx.fillStyle = 'rgba(30,41,59,0.92)'; ctx.fillRect(pauseBtn.x, pauseBtn.y, pauseBtn.w, pauseBtn.h);
    ctx.font = 'bold 13px sans-serif'; ctx.fillStyle = '#f8fafc';
    ctx.fillText(paused ? 'TIẾP TỤC' : 'PAUSE', canvas.width / 2, pauseBtn.y + 19);

    ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(canvas.width - 356, 12, 340, 68);
    ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#facc15';
    ctx.fillText(`${p2.name} ${twoPlayerMode ? '(P2)' : '(AI)'}`, canvas.width - 344, 36);
    ctx.fillStyle = '#334155'; ctx.fillRect(canvas.width - 344, 44, 314, 12);
    ctx.fillStyle = '#f87171'; ctx.fillRect(canvas.width - 344, 44, 314 * (p2.hp / p2.maxHp), 12);
    ctx.font = '12px sans-serif'; ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`${Math.ceil(p2.hp)} / ${p2.maxHp} HP`, canvas.width - 344, 72);

    // Gợi ý phím chế độ
    ctx.fillStyle = 'rgba(15,23,42,0.75)'; ctx.fillRect(16, canvas.height - 46, 360, 30);
    ctx.font = '12px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`Chế độ: ${twoPlayerMode ? '2 Người' : 'Đấu AI'} [Tab để đổi]  |  P1: WASD + 1-4 + Space`, 26, canvas.height - 27);

    // BOTTOM-RIGHT: Nút DODGE + 4 Chiêu có PP của P1
    const dodgeBtn = { x: canvas.width - 180, y: canvas.height - 210, w: 150, h: 56, onClick: () => doDodge(p1, 'wasd') };
    uiButtons.push(dodgeBtn);
    ctx.fillStyle = p1.dodgeCd > 0 ? 'rgba(100,116,139,0.75)' : 'rgba(234,179,8,0.92)';
    ctx.fillRect(dodgeBtn.x, dodgeBtn.y, dodgeBtn.w, dodgeBtn.h);
    ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a';
    ctx.fillText(p1.dodgeCd > 0 ? `DODGE (${p1.dodgeCd.toFixed(1)})` : 'DODGE [Space]', dodgeBtn.x + dodgeBtn.w / 2, dodgeBtn.y + 34);

    p1.skills.forEach((sk, idx) => {
        const col = idx % 2, row = Math.floor(idx / 2);
        const bx = canvas.width - 316 + col * 148, by = canvas.height - 142 + row * 64;
        const btn = { x: bx, y: by, w: 138, h: 56, onClick: () => useSkill(p1, p2, idx) };
        uiButtons.push(btn);
        ctx.fillStyle = sk.pp > 0 && sk.cd <= 0 ? 'rgba(30,41,59,0.92)' : 'rgba(51,65,85,0.6)';
        ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
        ctx.strokeStyle = sk.color; ctx.lineWidth = 2; ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);
        ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
        ctx.fillText(`[${sk.key}] ${sk.name}`, btn.x + btn.w / 2, btn.y + 24);
        ctx.font = '11px sans-serif'; ctx.fillStyle = '#cbd5e1';
        ctx.fillText(`${sk.pp} / ${sk.maxPp} PP`, btn.x + btn.w / 2, btn.y + 42);
    });

    if (gameOver) {
        ctx.fillStyle = 'rgba(0,0,0,0.68)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = 'bold 38px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fde047';
        ctx.fillText(gameOver, canvas.width / 2, canvas.height / 2 - 12);
        ctx.font = '20px sans-serif'; ctx.fillStyle = '#fff';
        ctx.fillText('Nhấn [R] để chơi lại', canvas.width / 2, canvas.height / 2 + 30);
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
