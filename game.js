(() => {
  "use strict";

  const WIDTH = 1280;
  const HEIGHT = 720;
  const ARENA = { left: 82, right: WIDTH - 82, top: 88, bottom: HEIGHT - 84 };
  const MATCH_SECONDS = 300; // 5:00 giống ảnh mẫu

  // Hai trụ tinh thể trên và dưới giữa sân để chắn đạn và di chuyển vòng qua
  const PILLARS = [
    { x: WIDTH / 2, y: 120, w: 126, h: 72 },
    { x: WIDTH / 2, y: HEIGHT - 126, w: 126, h: 72 },
  ];

  // =========================================================
  // 5 NHÂN VẬT KHỚP 100% THƯ MỤC & TÊN FILE TRÊN GITHUB
  // =========================================================
  const CHAR_DB = {
    sung: {
      name: "Sung Jin-Woo",
      shortName: "Sung",
      folder: "sung",
      maxHp: 1100,
      speed: 255,
      size: 116,
      radius: 26,
      color: "#a855f7",
      accent: "#38bdf8",
      awakenLabel: "ARISE",
      basicColor: "#60a5fa",
      basicDamage: 34,
      skills: [
        { name: "Ice Dagger", maxPp: 24, cd: 0.75, damage: 72, kind: "projectile", sub: "dagger", speed: 690, radius: 14, status: "slow", statusDur: 2.0, color: "#38bdf8" },
        { name: "Shadow Slash", maxPp: 20, cd: 1.8, damage: 95, kind: "dashSlash", range: 170, dashSpd: 720, status: "defDown", statusDur: 3.5, color: "#a855f7" },
        { name: "Ruler's Wave", maxPp: 16, cd: 2.6, damage: 115, kind: "wave", speed: 540, radius: 34, color: "#9333ea" },
        { name: "Protect", maxPp: 10, cd: 3.2, damage: 0, kind: "protect", dur: 0.85, color: "#38bdf8" },
      ],
      sprites: {
        idle: "9f4c713b-81d4-4a26-9c76-99f7b6058ffd_no_bg.png",
        walk: "6618e3e5-1957-4b98-ab69-1d89427a470a_no_bg.png",
        run: "f07a2fe5-3433-4b70-abba-f5c8420400f0_no_bg.png",
        dash: "3b49d9f2-f874-46fb-8eef-b0e094b58619_no_bg.png",
        block: "e106cccf-6bee-4710-bc96-67dc1ecc4f04_no_bg.png",
        basic: "7468ab5c-4292-4596-a940-92f71b273e23_no_bg.png",
        heavy: "7795ae16-b3a8-4aaa-9643-e77a28bb96b3_no_bg.png",
        skill: "e0342c62-1a71-490c-8fae-56b5d1afa7ff_no_bg.png",
        ult: "adb0f71d-5466-44df-89b2-7f65aa611a0e_no_bg.png",
        victory: "e203e320-14e7-4b5f-b86e-104210d4798d_no_bg.png",
        hurt: "5cc937d6-911d-4494-bded-b7c9e7e227eb_no_bg.png",
        down: "bc5df6a5-f67a-43ba-96d5-b3504b6ad214_no_bg.png",
      },
    },
    chahaein: {
      name: "Cha Hae-In",
      shortName: "Cha Hae-In",
      folder: "cha hea in",
      maxHp: 1020,
      speed: 275,
      size: 114,
      radius: 25,
      color: "#facc15",
      accent: "#fef08a",
      awakenLabel: "VALKYRIE",
      basicColor: "#fde047",
      basicDamage: 32,
      skills: [
        { name: "Piercing Thrust", maxPp: 24, cd: 0.72, damage: 70, kind: "projectile", sub: "beam", speed: 780, radius: 13, color: "#fde047" },
        { name: "Sword Dance", maxPp: 20, cd: 1.9, damage: 98, kind: "dashSlash", range: 175, dashSpd: 760, selfStatus: "spdUp", selfDur: 3.0, color: "#facc15" },
        { name: "Light Nova", maxPp: 16, cd: 2.5, damage: 110, kind: "aoe", radius: 165, color: "#fef08a" },
        { name: "Protect", maxPp: 10, cd: 3.2, damage: 0, kind: "protect", dur: 0.85, color: "#fde047" },
      ],
      sprites: {
        idle: "8f9960d8-d6fa-4035-a659-0b9aac7a3e00_no_bg.png",
        walk: "95832c95-6d3a-4554-b833-7138c5986e13_no_bg.png",
        run: "dd14b9e3-87c4-40a9-a4fc-a214fe1d597c_no_bg.png",
        dash: "6daba1c2-efaa-46d2-b5f3-b370f4bde5c6_no_bg.png",
        block: "55e8ca73-faeb-42f6-b4fd-754a08f89014_no_bg.png",
        basic: "50fbd77d-3151-43db-ba64-441387d81cee_no_bg.png",
        heavy: "c17103cf-a8fa-4b17-b5f6-dfea84952534_no_bg.png",
        skill: "052d60a1-a0f5-433d-9909-144cbe5bd2b6_no_bg.png",
        ult: "0c10f76d-f141-4dce-ae65-1de819156155_no_bg.png",
        victory: "55b8db51-cc4e-46de-9514-91df30a41bf3_no_bg.png",
        hurt: "91816063-9623-44a9-9548-f027bd044c1d_no_bg.png",
        down: "b5b7d8c8-7bef-4ba1-8a2e-07bdbd161859_no_bg.png",
      },
    },
    igris: {
      name: "Igris",
      shortName: "Igris",
      folder: "tướng quân",
      maxHp: 1220,
      speed: 235,
      size: 126,
      radius: 28,
      color: "#ef4444",
      accent: "#c084fc",
      awakenLabel: "BLOOD",
      basicColor: "#f87171",
      basicDamage: 38,
      skills: [
        { name: "Shadow Spear", maxPp: 24, cd: 0.85, damage: 78, kind: "projectile", sub: "spear", speed: 710, radius: 15, color: "#ef4444" },
        { name: "Blood Crush", maxPp: 18, cd: 2.0, damage: 108, kind: "dashSlash", range: 185, dashSpd: 640, status: "atkDown", statusDur: 4.0, color: "#dc2626" },
        { name: "Dark Quake", maxPp: 14, cd: 2.8, damage: 126, kind: "aoe", radius: 175, status: "atkDown", statusDur: 3.0, color: "#9333ea" },
        { name: "Protect", maxPp: 10, cd: 3.2, damage: 0, kind: "protect", dur: 0.85, color: "#ef4444" },
      ],
      sprites: {
        idle: "c7c73a50-530e-40c0-beeb-601ebd6a80eb_no_bg.png",
        walk: "19d09f37-9851-4b46-bbb8-03915091d345_no_bg.png",
        run: "8612c0cb-8529-40f0-80d8-c39e85b88d69_no_bg.png",
        dash: "5a71d32d-6519-416f-b9b2-97c7a7226f2b_no_bg.png",
        block: "beb43025-1d73-416a-bf8f-7119b63a1f22_no_bg.png",
        basic: "c0b1e926-be1c-45c6-a28e-c7f6b0a6b0f0_no_bg.png",
        heavy: "37896896-5b5d-4913-bebe-1cd10949ac93_no_bg.png",
        skill: "245a1212-dfa0-45f8-a9f2-effb092414e9_no_bg.png",
        ult: "30c3f781-33a5-4815-85d7-f8cc414d1346_no_bg.png",
        victory: "db59a1d6-cfae-492f-b5d9-0535853e617f_no_bg.png",
        hurt: "d473f7c8-ba73-4901-bf00-64f6d32be66a_no_bg.png",
        down: "88f6e6e9-49fc-4a91-84a3-cc959cc88ed7_no_bg.png",
      },
    },
    beru: {
      name: "Beru",
      shortName: "Beru",
      folder: "kiến vương",
      maxHp: 1140,
      speed: 282,
      size: 122,
      radius: 26,
      color: "#a855f7",
      accent: "#e879f9",
      awakenLabel: "ANT KING",
      basicColor: "#d946ef",
      basicDamage: 35,
      skills: [
        { name: "Shadow Scream", maxPp: 24, cd: 0.9, damage: 70, kind: "wave", speed: 560, radius: 30, status: "defDown", statusDur: 3.0, color: "#c084fc" },
        { name: "Twin Claw", maxPp: 22, cd: 1.7, damage: 96, kind: "dashSlash", range: 170, dashSpd: 790, lifesteal: 0.25, color: "#9333ea" },
        { name: "Venom Burst", maxPp: 16, cd: 2.3, damage: 46, kind: "spread", count: 3, speed: 590, radius: 13, color: "#e879f9" },
        { name: "Protect", maxPp: 10, cd: 3.2, damage: 0, kind: "protect", dur: 0.85, color: "#c084fc" },
      ],
      sprites: {
        idle: "53d3c621-7b47-4e0e-8e95-b02a8f485105_no_bg.png",
        walk: "73a28b54-c347-4230-a71c-b2d743824a4f_no_bg.png",
        run: "0b778e91-0843-4463-959b-b2db8a528efc_no_bg.png",
        dash: "2ea1753b-9754-4706-8743-62d795b3954a_no_bg.png",
        block: "609bdfd7-62a3-4cb7-b199-af423efd49c1_no_bg.png",
        basic: "a526835e-4593-4234-a9d7-81a01ae627b0_no_bg.png",
        heavy: "e38f5718-82e7-4298-8ec5-7c6c6bf452ae_no_bg.png",
        skill: "cbd45e35-7f24-4cf5-8a24-542294225840_no_bg.png",
        ult: "75fba7a7-6b19-45e2-aaa0-5253dcf92ed8_no_bg.png",
        victory: "830be075-1f4c-46e9-9d08-66d4d808a02a_no_bg.png",
        hurt: "afd20fa1-2f23-41ae-8628-7949b3b7b315_no_bg.png",
        down: "5201af4c-9be7-4d96-a77f-c0fed189cca5_no_bg.png",
      },
    },
    thomas: {
      name: "Thomas Andre",
      shortName: "Thomas",
      folder: "hổ rank S",
      maxHp: 1340,
      speed: 222,
      size: 124,
      radius: 30,
      color: "#f59e0b",
      accent: "#fde047",
      awakenLabel: "GOLIATH",
      basicColor: "#fbbf24",
      basicDamage: 40,
      skills: [
        { name: "Gravity Pull", maxPp: 20, cd: 1.25, damage: 64, kind: "projectile", sub: "pull", speed: 560, radius: 22, pull: true, status: "slow", statusDur: 2.0, color: "#f59e0b" },
        { name: "Goliath Punch", maxPp: 22, cd: 1.9, damage: 112, kind: "dashSlash", range: 175, dashSpd: 610, knockback: 520, color: "#f59e0b" },
        { name: "Quake Slam", maxPp: 14, cd: 2.9, damage: 132, kind: "aoe", radius: 190, status: "atkDown", statusDur: 3.5, color: "#fbbf24" },
        { name: "Protect", maxPp: 10, cd: 3.2, damage: 0, kind: "protect", dur: 0.85, color: "#fde047" },
      ],
      sprites: {
        idle: "b222e52b-6ae8-4727-8933-dc2599e773a1_no_bg.png",
        walk: "c63aac87-8b5c-4a28-b12e-eccccc919924_no_bg.png",
        run: "e27eb345-ba55-42b3-ba0e-eb2c0975bd69_no_bg.png",
        dash: "c6612de2-8aa4-4021-a570-5863b218669c_no_bg.png",
        block: "052063c3-dcbd-4913-8bc5-807f3d0689f3_no_bg.png",
        basic: "b2de67cc-3ced-44c3-839a-d7725a6bfa3d_no_bg.png",
        heavy: "edc8afde-78f3-4a16-9057-d36ea0d49320_no_bg.png",
        skill: "4459e7fa-0119-48ec-88aa-0dbcb8316d9d_no_bg.png",
        // Thư mục "hổ rank S" có 11 ảnh, thiếu ảnh Goliath Release -> dùng tạm Victory + hào quang vàng
        ult: "23f78742-62ba-4612-8d24-8308d7233d9c_no_bg.png",
        victory: "23f78742-62ba-4612-8d24-8308d7233d9c_no_bg.png",
        hurt: "c073b7ea-72d5-4150-819d-5abfe74a3aa2_no_bg.png",
        down: "135ad2e5-6066-409a-91f7-700fd62cdf22_no_bg.png",
      },
    },
  };

  const CHAR_IDS = Object.keys(CHAR_DB);

  // =========================================================
  // DOM REFERENCES
  // =========================================================
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const hudLayer = document.getElementById("hud-layer");
  const loadingOverlay = document.getElementById("loading-overlay");
  const loadingText = document.getElementById("loading-text");
  const loadingBar = document.getElementById("loading-bar");
  const selectOverlay = document.getElementById("select-overlay");
  const pauseOverlay = document.getElementById("pause-overlay");
  const resultOverlay = document.getElementById("result-overlay");
  const resultTitle = document.getElementById("result-title");
  const resultSub = document.getElementById("result-sub");
  const errorBanner = document.getElementById("error-banner");

  const timerEl = document.getElementById("timer");
  const weatherEl = document.getElementById("weather-label");
  const aimIndicator = document.getElementById("aim-indicator");
  const btnPause = document.getElementById("btn-pause");
  const btnDodge = document.getElementById("btn-dodge");
  const btnMega = document.getElementById("btn-mega");
  const megaFill = document.getElementById("mega-fill");
  const megaText = document.getElementById("mega-text");
  const teamDock = document.getElementById("team-dock");

  const p1SelectGrid = document.getElementById("p1-select-grid");
  const p2SelectGrid = document.getElementById("p2-select-grid");
  const p1PickedList = document.getElementById("p1-picked-list");
  const p2PickedList = document.getElementById("p2-picked-list");
  const btnStart = document.getElementById("btn-start");

  // =========================================================
  // TẢI TOÀN BỘ ẢNH SPRITE
  // =========================================================
  const sprites = {};
  const failedLoads = [];

  function spriteUrl(charId, state) {
    const ch = CHAR_DB[charId];
    return encodeURI(`./${ch.folder}/${ch.sprites[state]}`);
  }

  function preloadAll() {
    const list = [];
    for (const id of CHAR_IDS) {
      sprites[id] = {};
      for (const st of Object.keys(CHAR_DB[id].sprites)) {
        list.push({ id, st, url: spriteUrl(id, st) });
      }
    }
    let done = 0;
    return Promise.all(
      list.map(
        (item) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              sprites[item.id][item.st] = img;
              done++;
              loadingText.textContent = `Đang tải ảnh nhân vật... ${done}/${list.length}`;
              loadingBar.style.width = `${Math.round((done / list.length) * 100)}%`;
              resolve();
            };
            img.onerror = () => {
              sprites[item.id][item.st] = null;
              failedLoads.push(`${item.id}.${item.st}`);
              console.warn("Lỗi tải ảnh:", decodeURI(item.url));
              done++;
              loadingText.textContent = `Đang tải ảnh nhân vật... ${done}/${list.length}`;
              loadingBar.style.width = `${Math.round((done / list.length) * 100)}%`;
              resolve();
            };
            img.src = item.url;
          })
      )
    );
  }

  // =========================================================
  // BAKED ARENA FLOOR (Nền sân băng / hầm ngục tối ưu 60 FPS)
  // =========================================================
  let arenaTheme = "ice";
  const floorCache = document.createElement("canvas");
  floorCache.width = WIDTH;
  floorCache.height = HEIGHT;

  function buildArenaFloor() {
    const f = floorCache.getContext("2d");
    const isIce = arenaTheme === "ice";

    // Nền chuyển sắc
    const bg = f.createRadialGradient(WIDTH / 2, HEIGHT / 2, 120, WIDTH / 2, HEIGHT / 2, 760);
    if (isIce) {
      bg.addColorStop(0, "#a7cce8");
      bg.addColorStop(0.55, "#74a5d1");
      bg.addColorStop(1, "#4e7cb0");
    } else {
      bg.addColorStop(0, "#2c2254");
      bg.addColorStop(0.6, "#1b163b");
      bg.addColorStop(1, "#0f0c24");
    }
    f.fillStyle = bg;
    f.fillRect(0, 0, WIDTH, HEIGHT);

    // Lưới ô đá (giống ô gạch sân đấu băng)
    const tile = 80;
    for (let y = 0; y < HEIGHT; y += tile) {
      for (let x = 0; x < WIDTH; x += tile) {
        const alt = ((x / tile) + (y / tile)) % 2 === 0;
        f.fillStyle = isIce
          ? alt ? "rgba(255,255,255,0.09)" : "rgba(30,64,115,0.07)"
          : alt ? "rgba(168,85,247,0.06)" : "rgba(0,0,0,0.12)";
        f.fillRect(x, y, tile, tile);
        f.strokeStyle = isIce ? "rgba(42, 82, 130, 0.28)" : "rgba(139, 92, 246, 0.2)";
        f.lineWidth = 1.5;
        f.strokeRect(x + 0.5, y + 0.5, tile, tile);
      }
    }

    // Mảng băng / tinh thể nhẹ quanh rìa
    let seed = 42;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 45; i++) {
      const x = rand() * WIDTH;
      const y = rand() * HEIGHT;
      const r = 18 + rand() * 52;
      const pGrad = f.createRadialGradient(x, y, 2, x, y, r);
      if (isIce) {
        pGrad.addColorStop(0, "rgba(240, 249, 255, 0.28)");
        pGrad.addColorStop(1, "rgba(240, 249, 255, 0)");
      } else {
        pGrad.addColorStop(0, "rgba(192, 132, 252, 0.14)");
        pGrad.addColorStop(1, "rgba(192, 132, 252, 0)");
      }
      f.fillStyle = pGrad;
      f.beginPath();
      f.arc(x, y, r, 0, Math.PI * 2);
      f.fill();
    }

    // Khung viền vàng sân đấu
    const trim = isIce ? "#e2ca8b" : "#c084fc";
    const glow = isIce ? "rgba(255, 244, 200, 0.55)" : "rgba(192, 132, 252, 0.45)";
    f.save();
    f.strokeStyle = trim;
    f.lineWidth = 3;
    f.strokeRect(48, 52, WIDTH - 96, HEIGHT - 104);

    // Đường kẻ ngang chia giữa sân
    f.strokeStyle = glow;
    f.lineWidth = 2.5;
    f.beginPath();
    f.moveTo(48, HEIGHT / 2);
    f.lineTo(WIDTH - 48, HEIGHT / 2);
    f.stroke();

    // Vòng tròn vàng + ngôi sao la bàn ở trung tâm (giống ảnh mẫu)
    const cx = WIDTH / 2;
    const cy = HEIGHT / 2;
    f.strokeStyle = trim;
    f.lineWidth = 3.5;
    f.beginPath();
    f.arc(cx, cy, 132, 0, Math.PI * 2);
    f.stroke();

    f.lineWidth = 1.8;
    f.beginPath();
    f.arc(cx, cy, 114, 0, Math.PI * 2);
    f.stroke();

    // Ngôi sao 4 cánh ở tâm
    f.fillStyle = isIce ? "rgba(255, 250, 224, 0.65)" : "rgba(233, 213, 255, 0.55)";
    f.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? 78 : 22;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) f.moveTo(px, py);
      else f.lineTo(px, py);
    }
    f.closePath();
    f.fill();

    // 2 điểm hình thoi ở vị trí xuất phát
    [240, WIDTH - 240, cx - 132, cx + 132].forEach((dx) => {
      f.fillStyle = isIce ? "rgba(255,246,196,0.6)" : "rgba(216,180,254,0.6)";
      f.strokeStyle = trim;
      f.lineWidth = 2;
      f.beginPath();
      f.moveTo(dx, cy - 16);
      f.lineTo(dx + 16, cy);
      f.lineTo(dx, cy + 16);
      f.lineTo(dx - 16, cy);
      f.closePath();
      f.fill();
      f.stroke();
    });

    // Hoa tuyết trang trí mờ
    if (isIce) {
      f.strokeStyle = "rgba(255, 255, 255, 0.45)";
      f.lineWidth = 1.6;
      for (let i = 0; i < 16; i++) {
        const sx = 80 + rand() * (WIDTH - 160);
        const sy = 90 + rand() * (HEIGHT - 180);
        const sr = 6 + rand() * 8;
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          f.beginPath();
          f.moveTo(sx - Math.cos(a) * sr, sy - Math.sin(a) * sr);
          f.lineTo(sx + Math.cos(a) * sr, sy + Math.sin(a) * sr);
          f.stroke();
        }
      }
    }
    f.restore();
  }

  // =========================================================
  // TRẠNG THÁI GAME
  // =========================================================
  let phase = "loading"; // loading | select | fight | paused | over
  let aiDiff = "normal"; // easy | normal | hard
  let autoAim = true;
  let pickedP1 = ["sung", "chahaein", "igris"];
  let pickedP2 = ["beru", "thomas", "chahaein"];

  let matchTimer = MATCH_SECONDS;
  let screenShake = 0;
  let hitStop = 0;
  let gameTime = 0;
  let switchCdP1 = 0;
  let koSwapTimerP1 = 0;
  let koSwapTimerP2 = 0;

  let team1 = [];
  let team2 = [];
  let active1 = 0;
  let active2 = 0;

  let projectiles = [];
  let slashes = [];
  let aoeRings = [];
  let particles = [];
  let afterimages = [];
  let popups = [];
  let snowMotes = [];

  for (let i = 0; i < 42; i++) {
    snowMotes.push({
      x: Math.random() * WIDTH,
      y: Math.random() * HEIGHT,
      r: 1.5 + Math.random() * 2.5,
      vx: -18 - Math.random() * 24,
      vy: 16 + Math.random() * 26,
      alpha: 0.25 + Math.random() * 0.5,
    });
  }

  // Input
  const keys = new Set();
  const mouse = { x: WIDTH * 0.75, y: HEIGHT * 0.5, down: false };

  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(e.code)) {
      e.preventDefault();
    }
    const repeat = keys.has(e.code);
    keys.add(e.code);
    if (repeat) return;

    if (e.code === "KeyP" || e.code === "Escape") {
      if (phase === "fight") setPaused(true);
      else if (phase === "paused") setPaused(false);
      return;
    }

    if (e.code === "Tab" && phase === "fight") {
      autoAim = !autoAim;
      updateAimLabel();
      return;
    }

    if (phase !== "fight") return;
    if (e.code === "KeyQ") tryUseSkill(getP1(), getP2(), 0);
    else if (e.code === "KeyE") tryUseSkill(getP1(), getP2(), 1);
    else if (e.code === "Space") tryUseSkill(getP1(), getP2(), 2);
    else if (e.code === "KeyF") tryUseSkill(getP1(), getP2(), 3);
    else if (e.code === "ShiftLeft" || e.code === "ShiftRight") tryDodge(getP1(), getP1MoveVec());
    else if (e.code === "KeyR") tryAwaken(getP1(), getP2());
    else if (e.code === "Digit1") trySwitchTeam(1, 0);
    else if (e.code === "Digit2") trySwitchTeam(1, 1);
    else if (e.code === "Digit3") trySwitchTeam(1, 2);
    else if (e.code === "KeyJ") tryBasicAttack(getP1(), getP2());
  });

  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => {
    keys.clear();
    mouse.down = false;
  });

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * (WIDTH / r.width);
    mouse.y = (e.clientY - r.top) * (HEIGHT / r.height);
  });

  canvas.addEventListener("mousedown", (e) => {
    if (phase !== "fight") return;
    if (e.button === 0) {
      mouse.down = true;
      tryBasicAttack(getP1(), getP2());
    } else if (e.button === 2) {
      tryDodge(getP1(), getP1MoveVec());
    }
  });
  window.addEventListener("mouseup", () => {
    mouse.down = false;
  });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // Gắn sự kiện click trực tiếp lên các nút HUD (chơi bằng chuột cũng được!)
  btnPause.onclick = () => setPaused(phase === "fight");
  btnDodge.onclick = () => { if (phase === "fight") tryDodge(getP1(), getP1MoveVec()); };
  btnMega.onclick = () => { if (phase === "fight") tryAwaken(getP1(), getP2()); };
  aimIndicator.onclick = () => {
    autoAim = !autoAim;
    updateAimLabel();
  };
  for (let i = 0; i < 4; i++) {
    document.getElementById(`skill-${i}`).onclick = () => {
      if (phase === "fight") tryUseSkill(getP1(), getP2(), i);
    };
  }

  function updateAimLabel() {
    aimIndicator.textContent = autoAim ? "AIM: KHÓA MỤC TIÊU [Tab]" : "AIM: THEO CHUỘT [Tab]";
  }

  // =========================================================
  // MÀN HÌNH CHỌN ĐỘI 3v3 & CÀI ĐẶT
  // =========================================================
  function renderSelectUI() {
    p1SelectGrid.innerHTML = "";
    p2SelectGrid.innerHTML = "";

    for (const id of CHAR_IDS) {
      const ch = CHAR_DB[id];
      const idx1 = pickedP1.indexOf(id);
      const b1 = document.createElement("button");
      b1.type = "button";
      b1.className = "pick-card" + (idx1 >= 0 ? " picked-p1" : "");
      b1.innerHTML =
        (idx1 >= 0 ? `<div class="pick-order">#${idx1 + 1}</div>` : "") +
        `<img src="${spriteUrl(id, "idle")}" alt="${ch.shortName}" /><span>${ch.shortName}</span>`;
      b1.onclick = () => togglePick(pickedP1, id);
      p1SelectGrid.appendChild(b1);

      const idx2 = pickedP2.indexOf(id);
      const b2 = document.createElement("button");
      b2.type = "button";
      b2.className = "pick-card" + (idx2 >= 0 ? " picked-p2" : "");
      b2.innerHTML =
        (idx2 >= 0 ? `<div class="pick-order">#${idx2 + 1}</div>` : "") +
        `<img src="${spriteUrl(id, "idle")}" alt="${ch.shortName}" /><span>${ch.shortName}</span>`;
      b2.onclick = () => togglePick(pickedP2, id);
      p2SelectGrid.appendChild(b2);
    }

    p1PickedList.textContent = "Đội hình: " + pickedP1.map((id) => CHAR_DB[id].shortName).join(" · ");
    p2PickedList.textContent = "Đội hình: " + pickedP2.map((id) => CHAR_DB[id].shortName).join(" · ");
    btnStart.disabled = pickedP1.length !== 3 || pickedP2.length !== 3;
  }

  function togglePick(arr, id) {
    const idx = arr.indexOf(id);
    if (idx >= 0) arr.splice(idx, 1);
    else if (arr.length < 3) arr.push(id);
    else {
      arr.shift();
      arr.push(id);
    }
    renderSelectUI();
  }

  function bindToggleGroup(ids, callback) {
    ids.forEach((id) => {
      document.getElementById(id).onclick = () => {
        ids.forEach((other) => document.getElementById(other).classList.remove("active"));
        document.getElementById(id).classList.add("active");
        callback(id);
      };
    });
  }

  bindToggleGroup(["theme-ice", "theme-shadow"], (id) => {
    arenaTheme = id === "theme-ice" ? "ice" : "shadow";
    buildArenaFloor();
  });

  bindToggleGroup(["diff-easy", "diff-normal", "diff-hard"], (id) => {
    aiDiff = id === "diff-easy" ? "easy" : id === "diff-hard" ? "hard" : "normal";
  });

  btnStart.onclick = startMatch;
  document.getElementById("btn-resume").onclick = () => setPaused(false);
  document.getElementById("btn-restart-pause").onclick = startMatch;
  document.getElementById("btn-menu-pause").onclick = openSelect;
  document.getElementById("btn-rematch").onclick = startMatch;
  document.getElementById("btn-back-select").onclick = openSelect;

  function openSelect() {
    phase = "select";
    hudLayer.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    resultOverlay.classList.add("hidden");
    selectOverlay.classList.remove("hidden");
    renderSelectUI();
  }

  function setPaused(p) {
    if (p) {
      phase = "paused";
      pauseOverlay.classList.remove("hidden");
    } else {
      phase = "fight";
      pauseOverlay.classList.add("hidden");
    }
  }

  // =========================================================
  // KHỞI TẠO ĐỘI HÌNH & TRẬN ĐẤU
  // =========================================================
  function createMember(charId, teamId, x, y, facing) {
    const data = CHAR_DB[charId];
    return {
      charId,
      teamId,
      data,
      x,
      y,
      vx: 0,
      vy: 0,
      facing,
      hp: data.maxHp,
      ko: false,
      pp: data.skills.map((s) => s.maxPp),
      cooldowns: [0, 0, 0, 0],
      basicCd: 0,
      dodgeCd: 0,
      awakenMeter: 20, // % (0 -> 100)
      state: "idle",
      stateTimer: 0,
      hurtTimer: 0,
      dodgeTimer: 0,
      protectTimer: 0,
      protectFlash: 0,
      invulnTimer: 0,
      awakenTimer: 0,
      hitFlash: 0,
      status: { atkDown: 0, defDown: 0, slow: 0, spdUp: 0 },
      orbitAngle: 0,
      minionShotCd: 0.7,
      aiStrafeDir: Math.random() < 0.5 ? 1 : -1,
      aiStrafeTimer: 1.0,
      aiDecisionTimer: 0.25,
    };
  }

  const getP1 = () => team1[active1];
  const getP2 = () => team2[active2];

  function startMatch() {
    team1 = pickedP1.map((id) => createMember(id, 1, 240, HEIGHT / 2, 1));
    team2 = pickedP2.map((id) => createMember(id, 2, WIDTH - 240, HEIGHT / 2, -1));
    active1 = 0;
    active2 = 0;
    matchTimer = MATCH_SECONDS;
    switchCdP1 = 0;
    koSwapTimerP1 = 0;
    koSwapTimerP2 = 0;
    screenShake = 0;
    hitStop = 0;
    projectiles = [];
    slashes = [];
    aoeRings = [];
    particles = [];
    afterimages = [];
    popups = [];

    weatherEl.textContent = arenaTheme === "ice" ? "WEATHER CLEAR · ICE ARENA" : "SHADOW MIST · GATE ARENA";
    updateAimLabel();
    selectOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    resultOverlay.classList.add("hidden");
    hudLayer.classList.remove("hidden");
    phase = "fight";
    buildTeamDock();
    syncHUD();
  }

  function buildTeamDock() {
    teamDock.innerHTML = "";
    team1.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `dock-${idx}`;
      btn.className = "team-slot" + (idx === active1 ? " active" : "");
      btn.innerHTML =
        `<span class="slot-key">${idx + 1}</span>` +
        `<img src="${spriteUrl(m.charId, "idle")}" alt="${m.data.shortName}" />` +
        `<span class="slot-name">${m.data.shortName}</span>` +
        `<span class="slot-hp" id="dock-hp-${idx}">${Math.ceil(m.hp)} HP</span>`;
      btn.onclick = () => {
        if (phase === "fight") trySwitchTeam(1, idx);
      };
      teamDock.appendChild(btn);
    });
  }

  function trySwitchTeam(teamNum, newIdx) {
    const team = teamNum === 1 ? team1 : team2;
    const curIdx = teamNum === 1 ? active1 : active2;
    if (newIdx === curIdx || !team[newIdx] || team[newIdx].ko) return;
    if (teamNum === 1 && switchCdP1 > 0 && !team[curIdx].ko) return;

    const oldF = team[curIdx];
    const newF = team[newIdx];
    newF.x = oldF.x;
    newF.y = oldF.y;
    newF.facing = oldF.facing;
    newF.vx = 0;
    newF.vy = 0;
    newF.invulnTimer = 0.45;
    newF.state = "idle";
    newF.dodgeTimer = 0;
    newF.hurtTimer = 0;

    if (teamNum === 1) {
      active1 = newIdx;
      switchCdP1 = 2.0;
    } else {
      active2 = newIdx;
    }

    spawnBurst(newF.x, newF.y - 40, newF.data.color, 20, 260);
    addPopup(newF.x, newF.y - 98, `${newF.data.shortName.toUpperCase()}!`, newF.data.accent, 20);
    buildTeamDock();
    syncHUD();
  }

  // =========================================================
  // HỖ TRỢ TOÁN HỌC & VA CHẠM TRỤ BĂNG
  // =========================================================
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function resolvePillarCollision(entity, radius) {
    for (const p of PILLARS) {
      const halfW = p.w / 2;
      const halfH = p.h / 2;
      const closestX = clamp(entity.x, p.x - halfW, p.x + halfW);
      const closestY = clamp(entity.y, p.y - halfH, p.y + halfH);
      const dx = entity.x - closestX;
      const dy = entity.y - closestY;
      const dSq = dx * dx + dy * dy;
      if (dSq < radius * radius) {
        const d = Math.sqrt(dSq);
        if (d > 0.001) {
          const push = radius - d;
          entity.x += (dx / d) * push;
          entity.y += (dy / d) * push;
        } else {
          // Đẩy ra theo trục gần nhất nếu nằm đúng tâm
          const penX = halfW - Math.abs(entity.x - p.x);
          const penY = halfH - Math.abs(entity.y - p.y);
          if (penX < penY) entity.x += entity.x >= p.x ? penX + radius : -(penX + radius);
          else entity.y += entity.y >= p.y ? penY + radius : -(penY + radius);
        }
      }
    }
  }

  function pointHitsPillar(x, y, radius) {
    for (const p of PILLARS) {
      const closestX = clamp(x, p.x - p.w / 2, p.x + p.w / 2);
      const closestY = clamp(y, p.y - p.h / 2, p.y + p.h / 2);
      const dx = x - closestX;
      const dy = y - closestY;
      if (dx * dx + dy * dy < radius * radius) return true;
    }
    return false;
  }

  function lineBlockedByPillar(ax, ay, bx, by) {
    const steps = 10;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (pointHitsPillar(ax + (bx - ax) * t, ay + (by - ay) * t, 6)) return true;
    }
    return false;
  }

  function getAimAngle(attacker, target) {
    if (attacker.teamId === 1 && !autoAim) {
      return Math.atan2(mouse.y - (attacker.y - 36), mouse.x - attacker.x);
    }
    return Math.atan2(target.y - attacker.y, target.x - attacker.x);
  }

  function getP1MoveVec() {
    let vx = 0, vy = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) vx -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) vx += 1;
    if (keys.has("KeyW") || keys.has("ArrowUp")) vy -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) vy += 1;
    const len = Math.hypot(vx, vy);
    if (len > 0) {
      vx /= len;
      vy /= len;
    }
    return { x: vx, y: vy };
  }

  // =========================================================
  // HIỆU ỨNG & SÁT THƯƠNG
  // =========================================================
  function spawnBurst(x, y, color, count = 14, speed = 220) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.75) * speed;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 4.5,
        life: 0.25 + Math.random() * 0.28,
        maxLife: 0.55,
        color,
      });
    }
  }

  function addPopup(x, y, text, color, size = 20) {
    popups.push({ x, y, text, color, size, life: 0.8, vy: -52 });
  }

  function setTempState(f, state, dur) {
    f.state = state;
    f.stateTimer = dur;
  }

  function applyDamage(attacker, defender, baseDmg, options = {}) {
    if (defender.ko) return false;

    // Đang Protect (F)
    if (defender.protectTimer > 0) {
      defender.protectFlash = 0.25;
      defender.awakenMeter = Math.min(100, defender.awakenMeter + 12);
      spawnBurst(defender.x, defender.y - 38, "#fef08a", 12, 200);
      addPopup(defender.x, defender.y - 90, "PROTECT!", "#fde047", 19);
      return false;
    }

    // Đang né Dodge / bất tử đổi tướng
    if (defender.invulnTimer > 0) {
      if (defender.dodgeTimer > 0) {
        defender.awakenMeter = Math.min(100, defender.awakenMeter + 8);
        addPopup(defender.x, defender.y - 88, "DODGE!", "#fef08a", 18);
      }
      return false;
    }

    let mult = 1;
    if (attacker.status.atkDown > 0) mult *= 0.75;
    if (attacker.awakenTimer > 0) mult *= 1.35;
    if (defender.status.defDown > 0) mult *= 1.25;

    const dmg = Math.max(8, Math.round(baseDmg * mult));
    defender.hp = Math.max(0, defender.hp - dmg);
    defender.hitFlash = 0.14;
    defender.hurtTimer = Math.max(defender.hurtTimer, 0.22);
    defender.state = "hurt";
    defender.stateTimer = 0.22;

    attacker.awakenMeter = Math.min(100, attacker.awakenMeter + (dmg >= 90 ? 11 : 6));
    defender.awakenMeter = Math.min(100, defender.awakenMeter + 6);

    if (options.lifesteal) {
      const heal = Math.round(dmg * options.lifesteal);
      attacker.hp = Math.min(attacker.data.maxHp, attacker.hp + heal);
      addPopup(attacker.x, attacker.y - 98, `+${heal}`, "#4ade80", 16);
    }

    if (options.status) {
      defender.status[options.status] = Math.max(defender.status[options.status], options.statusDur || 2.5);
      const labelMap = { atkDown: "ATK-1", defDown: "DEF-1", slow: "SPD-1" };
      addPopup(defender.x, defender.y - 112, labelMap[options.status], "#f87171", 16);
    }

    if (options.pull) {
      const ang = Math.atan2(attacker.y - defender.y, attacker.x - defender.x);
      defender.vx += Math.cos(ang) * 480;
      defender.vy += Math.sin(ang) * 480;
      addPopup(defender.x, defender.y - 114, "HÚT!", "#fbbf24", 18);
    } else if (options.knockAng !== undefined && options.knockback) {
      defender.vx += Math.cos(options.knockAng) * options.knockback;
      defender.vy += Math.sin(options.knockAng) * options.knockback;
    }

    spawnBurst(defender.x, defender.y - 38, options.color || attacker.data.color, dmg >= 85 ? 18 : 10, 260);
    addPopup(defender.x, defender.y - 82, `-${dmg}`, dmg >= 100 ? "#fde047" : "#ffffff", dmg >= 100 ? 25 : 20);
    screenShake = Math.max(screenShake, dmg >= 100 ? 11 : 4);
    if (dmg >= 105) hitStop = 0.045;

    if (defender.hp <= 0) {
      handleKO(defender);
    }
    return true;
  }

  function handleKO(f) {
    f.ko = true;
    f.hp = 0;
    f.state = "down";
    f.vx = 0;
    f.vy = 0;
    spawnBurst(f.x, f.y - 30, f.data.color, 28, 300);
    addPopup(f.x, f.y - 95, "HẠ GỤC!", "#fb7185", 24);
    if (f.teamId === 1) koSwapTimerP1 = 0.85;
    else koSwapTimerP2 = 0.85;
  }

  // =========================================================
  // CHIÊU THỨC & HÀNH ĐỘNG
  // =========================================================
  function tryBasicAttack(f, opp) {
    if (f.ko || f.basicCd > 0 || f.dodgeTimer > 0) return;
    f.basicCd = 0.36;
    const ang = getAimAngle(f, opp);
    f.facing = Math.cos(ang) >= 0 ? 1 : -1;
    setTempState(f, "basic", 0.22);

    const sx = f.x + Math.cos(ang) * 32;
    const sy = f.y - 36 + Math.sin(ang) * 20;
    projectiles.push({
      ownerTeam: f.teamId,
      owner: f,
      sub: "basic",
      x: sx,
      y: sy,
      vx: Math.cos(ang) * 650,
      vy: Math.sin(ang) * 650,
      ang,
      radius: 10,
      damage: f.data.basicDamage,
      color: f.data.basicColor,
      accent: "#ffffff",
      life: 0.72,
      knockback: 120,
    });
  }

  function tryDodge(f, moveVec) {
    if (f.ko || f.dodgeCd > 0) return;
    f.dodgeCd = 1.4;
    f.dodgeTimer = 0.3;
    f.invulnTimer = Math.max(f.invulnTimer, 0.34);
    setTempState(f, "dash", 0.3);

    let dx = moveVec.x, dy = moveVec.y;
    if (dx === 0 && dy === 0) {
      dx = -f.facing;
      dy = 0;
    }
    f.facing = dx >= 0 ? 1 : -1;
    f.vx = dx * 760;
    f.vy = dy * 760;
    spawnBurst(f.x, f.y - 30, "#fde047", 10, 170);
  }

  function tryUseSkill(f, opp, idx) {
    if (f.ko || f.dodgeTimer > 0) return;
    const sk = f.data.skills[idx];
    if (!sk || f.cooldowns[idx] > 0 || f.pp[idx] <= 0) return;

    f.pp[idx] -= 1;
    f.cooldowns[idx] = sk.cd;
    const ang = getAimAngle(f, opp);
    f.facing = Math.cos(ang) >= 0 ? 1 : -1;

    if (sk.kind === "protect") {
      f.protectTimer = sk.dur;
      setTempState(f, "block", sk.dur);
      spawnBurst(f.x, f.y - 36, sk.color, 10, 140);
      return;
    }

    if (sk.kind === "projectile") {
      setTempState(f, "skill", 0.3);
      projectiles.push({
        ownerTeam: f.teamId,
        owner: f,
        sub: sk.sub,
        x: f.x + Math.cos(ang) * 38,
        y: f.y - 36 + Math.sin(ang) * 24,
        vx: Math.cos(ang) * sk.speed,
        vy: Math.sin(ang) * sk.speed,
        ang,
        radius: sk.radius,
        damage: sk.damage,
        color: sk.color,
        accent: "#ffffff",
        life: 1.5,
        status: sk.status,
        statusDur: sk.statusDur,
        pull: sk.pull,
        knockback: sk.pull ? 0 : 250,
      });
      return;
    }

    if (sk.kind === "wave") {
      setTempState(f, "skill", 0.34);
      projectiles.push({
        ownerTeam: f.teamId,
        owner: f,
        sub: "wave",
        x: f.x + Math.cos(ang) * 44,
        y: f.y - 32 + Math.sin(ang) * 26,
        vx: Math.cos(ang) * sk.speed,
        vy: Math.sin(ang) * sk.speed,
        ang,
        radius: sk.radius,
        damage: sk.damage,
        color: sk.color,
        accent: "#f3e8ff",
        life: 1.15,
        status: sk.status,
        statusDur: sk.statusDur,
        knockback: 360,
        piercePillar: true,
      });
      return;
    }

    if (sk.kind === "spread") {
      setTempState(f, "skill", 0.32);
      const count = sk.count || 3;
      for (let i = 0; i < count; i++) {
        const offset = (i - (count - 1) / 2) * 0.24;
        const a = ang + offset;
        projectiles.push({
          ownerTeam: f.teamId,
          owner: f,
          sub: "venom",
          x: f.x + Math.cos(a) * 34,
          y: f.y - 34 + Math.sin(a) * 20,
          vx: Math.cos(a) * sk.speed,
          vy: Math.sin(a) * sk.speed,
          ang: a,
          radius: sk.radius,
          damage: sk.damage,
          color: sk.color,
          accent: "#ffffff",
          life: 1.1,
          knockback: 180,
        });
      }
      return;
    }

    if (sk.kind === "dashSlash") {
      setTempState(f, "heavy", 0.34);
      f.vx = Math.cos(ang) * sk.dashSpd;
      f.vy = Math.sin(ang) * sk.dashSpd;
      f.invulnTimer = Math.max(f.invulnTimer, 0.22);
      if (sk.selfStatus) {
        f.status[sk.selfStatus] = sk.selfDur || 3.0;
        addPopup(f.x, f.y - 96, "SPD+1", "#fde047", 17);
      }
      const sx = f.x + Math.cos(ang) * 76;
      const sy = f.y - 28 + Math.sin(ang) * 48;
      slashes.push({ x: sx, y: sy, ang, color: sk.color, life: 0.26, maxLife: 0.26, radius: 74 });
      const dist = Math.hypot(opp.x - f.x, opp.y - f.y);
      if (dist < sk.range) {
        applyDamage(f, opp, sk.damage, {
          color: sk.color,
          status: sk.status,
          statusDur: sk.statusDur,
          lifesteal: sk.lifesteal,
          knockAng: ang,
          knockback: sk.knockback || 300,
        });
      }
      return;
    }

    if (sk.kind === "aoe") {
      setTempState(f, "heavy", 0.38);
      aoeRings.push({ x: f.x, y: f.y - 12, maxR: sk.radius, color: sk.color, life: 0.38, maxLife: 0.38 });
      screenShake = Math.max(screenShake, 8);
      const dist = Math.hypot(opp.x - f.x, opp.y - f.y);
      if (dist < sk.radius + opp.data.radius) {
        const kAng = Math.atan2(opp.y - f.y, opp.x - f.x);
        applyDamage(f, opp, sk.damage, {
          color: sk.color,
          status: sk.status,
          statusDur: sk.statusDur,
          knockAng: kAng,
          knockback: 390,
        });
      }
    }
  }

  function tryAwaken(f, opp) {
    if (f.ko || f.awakenMeter < 100 || f.awakenTimer > 0) return;
    f.awakenMeter = 0;
    f.awakenTimer = 10.5;
    f.invulnTimer = Math.max(f.invulnTimer, 0.55);
    const heal = Math.round(f.data.maxHp * 0.14);
    f.hp = Math.min(f.data.maxHp, f.hp + heal);
    setTempState(f, "ult", 0.55);

    aoeRings.push({ x: f.x, y: f.y - 16, maxR: 220, color: f.data.color, life: 0.5, maxLife: 0.5 });
    spawnBurst(f.x, f.y - 40, f.data.accent, 34, 340);
    addPopup(f.x, f.y - 108, `${f.data.awakenLabel}!`, f.data.accent, 27);
    addPopup(f.x, f.y - 80, `+${heal} HP`, "#4ade80", 18);
    screenShake = Math.max(screenShake, 14);

    if (Math.hypot(opp.x - f.x, opp.y - f.y) < 230) {
      applyDamage(f, opp, 115, {
        color: f.data.color,
        knockAng: Math.atan2(opp.y - f.y, opp.x - f.x),
        knockback: 450,
      });
    }
  }

  // =========================================================
  // AI THÔNG MINH (né đạn, núp trụ, đổi tướng khi yếu)
  // =========================================================
  function updateAI(ai, target, dt) {
    if (ai.ko || target.ko) return { x: 0, y: 0 };

    const cfg = {
      easy: { reaction: 0.9, skillRate: 0.35, dodgeChance: 0.08, speedMult: 0.78 },
      normal: { reaction: 0.45, skillRate: 0.65, dodgeChance: 0.25, speedMult: 0.95 },
      hard: { reaction: 0.24, skillRate: 0.88, dodgeChance: 0.46, speedMult: 1.08 },
    }[aiDiff];

    // Tự đổi tướng nếu AI yếu máu và còn đồng đội khỏe
    if (ai.hp / ai.data.maxHp < 0.22 && Math.random() < 0.006) {
      const healthyIdx = team2.findIndex((m, idx) => idx !== active2 && !m.ko && m.hp / m.data.maxHp > 0.45);
      if (healthyIdx >= 0) {
        trySwitchTeam(2, healthyIdx);
        return { x: 0, y: 0 };
      }
    }

    // Phản xạ né đạn / Protect
    const threat = projectiles.find(
      (pr) => pr.ownerTeam !== 2 && Math.hypot(pr.x - ai.x, pr.y - (ai.y - 32)) < 155
    );
    if (threat && Math.random() < cfg.dodgeChance * 0.22) {
      if (ai.dodgeCd <= 0) {
        const perp = { x: -threat.vy / Math.hypot(threat.vx, threat.vy), y: threat.vx / Math.hypot(threat.vx, threat.vy) };
        tryDodge(ai, perp);
      } else if (ai.cooldowns[3] <= 0 && ai.pp[3] > 0) {
        tryUseSkill(ai, target, 3);
      }
    }

    if (ai.awakenMeter >= 100 && Math.random() < 0.04) {
      tryAwaken(ai, target);
    }

    const dx = target.x - ai.x;
    const dy = target.y - ai.y;
    const dist = Math.hypot(dx, dy);
    const blocked = lineBlockedByPillar(ai.x, ai.y, target.x, target.y);

    ai.aiStrafeTimer -= dt;
    if (ai.aiStrafeTimer <= 0) {
      ai.aiStrafeTimer = 0.8 + Math.random() * 1.1;
      ai.aiStrafeDir = Math.random() < 0.5 ? 1 : -1;
    }

    let mx = 0, my = 0;
    if (blocked) {
      // Lách vòng ra giữa theo trục Y để né trụ
      mx = dx / Math.max(1, dist);
      my = ai.y < HEIGHT / 2 ? 0.9 : -0.9;
    } else if (dist > 340) {
      mx = dx / Math.max(1, dist);
      my = dy / Math.max(1, dist) + ai.aiStrafeDir * 0.22;
    } else if (dist < 170) {
      mx = -dx / Math.max(1, dist) * 0.65;
      my = -dy / Math.max(1, dist) * 0.65 + ai.aiStrafeDir * 0.7;
    } else {
      mx = (-dy / Math.max(1, dist)) * ai.aiStrafeDir * 0.85;
      my = (dx / Math.max(1, dist)) * ai.aiStrafeDir * 0.85;
    }

    ai.aiDecisionTimer -= dt;
    if (ai.aiDecisionTimer <= 0 && !blocked) {
      ai.aiDecisionTimer = cfg.reaction + Math.random() * 0.25;
      if (Math.random() < cfg.skillRate) {
        if (dist < 165 && ai.cooldowns[1] <= 0 && ai.pp[1] > 0) tryUseSkill(ai, target, 1);
        else if (dist < 190 && ai.data.skills[2].kind === "aoe" && ai.cooldowns[2] <= 0 && ai.pp[2] > 0) tryUseSkill(ai, target, 2);
        else if (dist < 480 && ai.cooldowns[2] <= 0 && ai.pp[2] > 0 && Math.random() < 0.5) tryUseSkill(ai, target, 2);
        else if (ai.cooldowns[0] <= 0 && ai.pp[0] > 0) tryUseSkill(ai, target, 0);
        else tryBasicAttack(ai, target);
      } else {
        tryBasicAttack(ai, target);
      }
    }

    const len = Math.hypot(mx, my);
    return len > 0 ? { x: (mx / len) * cfg.speedMult, y: (my / len) * cfg.speedMult } : { x: 0, y: 0 };
  }

  // =========================================================
  // CẬP NHẬT VÒNG LẶP CHÍNH
  // =========================================================
  function updateMember(f, opp, moveVec, dt) {
    for (let i = 0; i < 4; i++) f.cooldowns[i] = Math.max(0, f.cooldowns[i] - dt);
    f.basicCd = Math.max(0, f.basicCd - dt);
    f.dodgeCd = Math.max(0, f.dodgeCd - dt);
    f.invulnTimer = Math.max(0, f.invulnTimer - dt);
    f.hurtTimer = Math.max(0, f.hurtTimer - dt);
    f.dodgeTimer = Math.max(0, f.dodgeTimer - dt);
    f.protectTimer = Math.max(0, f.protectTimer - dt);
    f.protectFlash = Math.max(0, f.protectFlash - dt);
    f.hitFlash = Math.max(0, f.hitFlash - dt);
    f.stateTimer = Math.max(0, f.stateTimer - dt);

    for (const k of Object.keys(f.status)) {
      f.status[k] = Math.max(0, f.status[k] - dt);
    }

    if (f.awakenTimer > 0) {
      f.awakenTimer = Math.max(0, f.awakenTimer - dt);
      f.orbitAngle += dt * 3.8;
      // Riêng Sung Jin-Woo khi ARISE có 2 linh hồn bóng tối tự bắn hỗ trợ!
      if (f.charId === "sung" && !opp.ko) {
        f.minionShotCd -= dt;
        if (f.minionShotCd <= 0) {
          f.minionShotCd = 0.95;
          const ox = f.x + Math.cos(f.orbitAngle) * 56;
          const oy = f.y - 38 + Math.sin(f.orbitAngle) * 28;
          const ang = Math.atan2(opp.y - 32 - oy, opp.x - ox);
          projectiles.push({
            ownerTeam: f.teamId,
            owner: f,
            sub: "dagger",
            x: ox, y: oy,
            vx: Math.cos(ang) * 620,
            vy: Math.sin(ang) * 620,
            ang,
            radius: 10,
            damage: 32,
            color: "#c084fc",
            accent: "#f3e8ff",
            life: 1.1,
            knockback: 60,
          });
        }
      }
    } else if (!f.ko) {
      f.awakenMeter = Math.min(100, f.awakenMeter + dt * 2.2);
    }

    if (!f.ko) {
      let spdMult = 1;
      if (f.status.slow > 0) spdMult *= 0.7;
      if (f.status.spdUp > 0) spdMult *= 1.25;
      if (f.awakenTimer > 0) spdMult *= 1.15;

      if (f.dodgeTimer > 0) {
        afterimages.push({ charId: f.charId, state: "dash", x: f.x, y: f.y, facing: f.facing, size: f.data.size, alpha: 0.4 });
      } else if (f.stateTimer <= 0.1) {
        const targetVx = moveVec.x * f.data.speed * spdMult;
        const targetVy = moveVec.y * f.data.speed * spdMult;
        f.vx += (targetVx - f.vx) * Math.min(1, dt * 14);
        f.vy += (targetVy - f.vy) * Math.min(1, dt * 14);

        const moving = Math.hypot(moveVec.x, moveVec.y) > 0.08;
        if (f.stateTimer <= 0) {
          if (f.protectTimer > 0) f.state = "block";
          else if (moving) {
            f.state = Math.hypot(f.vx, f.vy) > 210 ? "run" : "walk";
            if (Math.abs(moveVec.x) > 0.1) f.facing = moveVec.x > 0 ? 1 : -1;
          } else {
            f.state = "idle";
            f.facing = opp.x >= f.x ? 1 : -1;
          }
        }
      } else {
        f.vx *= 0.88;
        f.vy *= 0.88;
      }

      f.x += f.vx * dt;
      f.y += f.vy * dt;

      f.x = clamp(f.x, ARENA.left, ARENA.right);
      f.y = clamp(f.y, ARENA.top, ARENA.bottom);
      resolvePillarCollision(f, f.data.radius);
    }
  }

  function finishMatch(winnerTeam) {
    phase = "over";
    if (winnerTeam === 1) {
      resultTitle.textContent = "CHIẾN THẮNG!";
      resultSub.textContent = "Đội của bạn đã quét sạch đối thủ khỏi đấu trường!";
      getP1().state = "victory";
    } else {
      resultTitle.textContent = "THẤT BẠI";
      resultSub.textContent = "Đội đối thủ đã giành phần thắng. Thử đổi đội hình hoặc né đòn bằng [Shift] / [F]!";
      getP2().state = "victory";
    }
    resultOverlay.classList.remove("hidden");
  }

  function checkTeamKO(dt) {
    if (koSwapTimerP1 > 0) {
      koSwapTimerP1 -= dt;
      if (koSwapTimerP1 <= 0) {
        const nextIdx = team1.findIndex((m) => !m.ko);
        if (nextIdx < 0) finishMatch(2);
        else trySwitchTeam(1, nextIdx);
      }
    }
    if (koSwapTimerP2 > 0) {
      koSwapTimerP2 -= dt;
      if (koSwapTimerP2 <= 0) {
        const nextIdx = team2.findIndex((m) => !m.ko);
        if (nextIdx < 0) finishMatch(1);
        else trySwitchTeam(2, nextIdx);
      }
    }
  }

  function update(dt) {
    gameTime += dt;
    // Bụi tuyết / mana bay nền
    for (const s of snowMotes) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.x < 0) s.x = WIDTH;
      if (s.y > HEIGHT) s.y = 0;
    }

    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 36);
    if (phase !== "fight") return;
    if (hitStop > 0) {
      hitStop = Math.max(0, hitStop - dt);
      return;
    }

    switchCdP1 = Math.max(0, switchCdP1 - dt);
    matchTimer = Math.max(0, matchTimer - dt);
    if (matchTimer <= 0) {
      const hp1 = team1.reduce((s, m) => s + m.hp / m.data.maxHp, 0);
      const hp2 = team2.reduce((s, m) => s + m.hp / m.data.maxHp, 0);
      finishMatch(hp1 >= hp2 ? 1 : 2);
      return;
    }

    const p1 = getP1();
    const p2 = getP2();

    // Đánh thường liên tục khi giữ chuột trái
    if (mouse.down) tryBasicAttack(p1, p2);

    const mv1 = getP1MoveVec();
    const mv2 = updateAI(p2, p1, dt);

    updateMember(p1, p2, mv1, dt);
    updateMember(p2, p1, mv2, dt);

    // Đẩy nhẹ nếu hai nhân vật chạm nhau
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy);
    const minD = p1.data.radius + p2.data.radius;
    if (dist > 0.1 && dist < minD && !p1.ko && !p2.ko) {
      const push = (minD - dist) * 0.5;
      p1.x -= (dx / dist) * push;
      p1.y -= (dy / dist) * push;
      p2.x += (dx / dist) * push;
      p2.y += (dy / dist) * push;
    }

    // Đạn & kỹ năng tầm xa
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i];
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.life -= dt;

      if (!pr.piercePillar && pointHitsPillar(pr.x, pr.y, pr.radius * 0.7)) {
        spawnBurst(pr.x, pr.y, "#e0f2fe", 8, 160);
        projectiles.splice(i, 1);
        continue;
      }

      const target = pr.ownerTeam === 1 ? p2 : p1;
      if (!target.ko && Math.hypot(pr.x - target.x, pr.y - (target.y - 34)) < pr.radius + target.data.radius) {
        const hit = applyDamage(pr.owner, target, pr.damage, {
          color: pr.color,
          status: pr.status,
          statusDur: pr.statusDur,
          pull: pr.pull,
          knockAng: pr.ang,
          knockback: pr.knockback,
        });
        if (hit || target.protectTimer > 0) {
          projectiles.splice(i, 1);
          continue;
        }
      }

      if (pr.life <= 0 || pr.x < 20 || pr.x > WIDTH - 20 || pr.y < 20 || pr.y > HEIGHT - 20) {
        projectiles.splice(i, 1);
      }
    }

    for (let i = slashes.length - 1; i >= 0; i--) {
      slashes[i].life -= dt;
      if (slashes[i].life <= 0) slashes.splice(i, 1);
    }
    for (let i = aoeRings.length - 1; i >= 0; i--) {
      aoeRings[i].life -= dt;
      if (aoeRings[i].life <= 0) aoeRings.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.92;
      p.vy *= 0.92;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = afterimages.length - 1; i >= 0; i--) {
      afterimages[i].alpha -= dt * 2.1;
      if (afterimages[i].alpha <= 0) afterimages.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const pp = popups[i];
      pp.y += pp.vy * dt;
      pp.vy *= 0.92;
      pp.life -= dt;
      if (pp.life <= 0) popups.splice(i, 1);
    }

    checkTeamKO(dt);
    syncHUD();
  }

  // =========================================================
  // CẬP NHẬT HUD DOM
  // =========================================================
  function renderStatusBadges(el, f) {
    const out = [];
    if (f.awakenTimer > 0) out.push(`<span class="stat-badge awaken">${f.data.awakenLabel} ${Math.ceil(f.awakenTimer)}s</span>`);
    if (f.status.atkDown > 0) out.push(`<span class="stat-badge down">ATK-1</span>`);
    if (f.status.defDown > 0) out.push(`<span class="stat-badge down">DEF-1</span>`);
    if (f.status.slow > 0) out.push(`<span class="stat-badge down">SPD-1</span>`);
    if (f.status.spdUp > 0) out.push(`<span class="stat-badge up">SPD+1</span>`);
    el.innerHTML = out.join("");
  }

  function syncHUD() {
    const p1 = getP1();
    const p2 = getP2();
    if (!p1 || !p2) return;

    const mins = Math.floor(matchTimer / 60);
    const secs = Math.floor(matchTimer % 60);
    timerEl.textContent = `${mins}:${String(secs).padStart(2, "0")}`;

    document.getElementById("p1-name").textContent = p1.data.name;
    document.getElementById("p1-hp-text").textContent = `${Math.ceil(p1.hp)} / ${p1.data.maxHp} HP`;
    document.getElementById("p1-hp-fill").style.width = `${(p1.hp / p1.data.maxHp) * 100}%`;
    renderStatusBadges(document.getElementById("p1-status"), p1);

    document.getElementById("p2-name").textContent = p2.data.name;
    document.getElementById("p2-hp-text").textContent = `${Math.ceil(p2.hp)} / ${p2.data.maxHp} HP`;
    document.getElementById("p2-hp-fill").style.width = `${(p2.hp / p2.data.maxHp) * 100}%`;
    renderStatusBadges(document.getElementById("p2-status"), p2);

    document.getElementById("p1-dots").innerHTML = team1.map((m) => `<span class="t-dot${m.ko ? " ko" : ""}"></span>`).join("");
    document.getElementById("p2-dots").innerHTML = team2.map((m) => `<span class="t-dot${m.ko ? " ko" : ""}"></span>`).join("");

    team1.forEach((m, i) => {
      const slot = document.getElementById(`dock-${i}`);
      const hpEl = document.getElementById(`dock-hp-${i}`);
      if (!slot || !hpEl) return;
      slot.className = "team-slot" + (i === active1 ? " active" : "") + (m.ko ? " ko" : "");
      slot.disabled = m.ko;
      hpEl.textContent = m.ko ? "KO" : `${Math.ceil(m.hp)} HP`;
    });

    p1.data.skills.forEach((sk, i) => {
      const btn = document.getElementById(`skill-${i}`);
      document.getElementById(`sk${i}-name`).textContent = sk.name;
      document.getElementById(`sk${i}-pp`).textContent = `${p1.pp[i]} / ${sk.maxPp} PP`;
      btn.classList.toggle("no-pp", p1.pp[i] <= 0);
      const mask = document.getElementById(`cd-sk${i}`);
      mask.style.height = `${Math.min(100, (p1.cooldowns[i] / sk.cd) * 100)}%`;
    });

    document.getElementById("cd-dodge").style.height = `${Math.min(100, (p1.dodgeCd / 1.4) * 100)}%`;

    const pct = Math.floor(p1.awakenMeter);
    megaFill.style.transform = `scale(${Math.max(0.25, pct / 100)})`;
    btnMega.classList.toggle("ready", pct >= 100 && p1.awakenTimer <= 0);
    megaText.innerHTML = p1.awakenTimer > 0
      ? `${p1.data.awakenLabel}<br/><small>${Math.ceil(p1.awakenTimer)}s</small>`
      : `${p1.data.awakenLabel}<br/><small>${pct}% [R]</small>`;
  }

  // =========================================================
  // VẼ ĐỒ HỌA TOP-DOWN (trụ tinh thể, bóng đổ, vòng chọn mục tiêu)
  // =========================================================
  function drawPillar(p) {
    const isIce = arenaTheme === "ice";
    const x = p.x - p.w / 2;
    const y = p.y - p.h / 2;
    const lift = 30; // chiều cao khối tinh thể nổi 2.5D

    ctx.save();
    // Bóng đổ
    ctx.fillStyle = "rgba(10, 22, 42, 0.34)";
    ctx.beginPath();
    ctx.roundRect(x + 8, y + 10, p.w, p.h, 12);
    ctx.fill();

    // Mặt trước tối
    ctx.fillStyle = isIce ? "#296985" : "#2f2057";
    ctx.strokeStyle = isIce ? "#163b4f" : "#1b1133";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y - lift + p.h - 26, p.w, lift + 24, 10);
    ctx.fill();
    ctx.stroke();

    // Mặt đỉnh tinh thể xanh ngọc (giống trụ ảnh mẫu)
    const topGrad = ctx.createLinearGradient(x, y - lift, x + p.w, y + p.h - lift);
    if (isIce) {
      topGrad.addColorStop(0, "#b8f4ff");
      topGrad.addColorStop(0.5, "#67c7db");
      topGrad.addColorStop(1, "#3f9cb5");
    } else {
      topGrad.addColorStop(0, "#c084fc");
      topGrad.addColorStop(0.5, "#6b21a8");
      topGrad.addColorStop(1, "#3b0764");
    }
    ctx.fillStyle = topGrad;
    ctx.beginPath();
    ctx.moveTo(x + 14, y - lift);
    ctx.lineTo(x + p.w - 14, y - lift);
    ctx.lineTo(x + p.w, y - lift + 18);
    ctx.lineTo(x + p.w, y + p.h - lift - 14);
    ctx.lineTo(x + p.w - 14, y + p.h - lift);
    ctx.lineTo(x + 14, y + p.h - lift);
    ctx.lineTo(x, y + p.h - lift - 14);
    ctx.lineTo(x, y - lift + 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Đường sáng chữ X mặt trên
    ctx.strokeStyle = isIce ? "rgba(255,255,255,0.72)" : "rgba(243,232,255,0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 18, y - lift + 8);
    ctx.lineTo(x + p.w - 18, y + p.h - lift - 8);
    ctx.moveTo(x + p.w - 18, y - lift + 8);
    ctx.lineTo(x + 18, y + p.h - lift - 8);
    ctx.stroke();
    ctx.restore();
  }

  function drawFighter(f) {
    const img = sprites[f.charId]?.[f.state] || sprites[f.charId]?.idle;
    const isMoving = f.state === "walk" || f.state === "run";
    const bob = isMoving ? Math.abs(Math.sin(gameTime * 15)) * -7 : Math.sin(gameTime * 4) * 2;

    // Vòng chân phân biệt P1 / P2 + mũi tên hướng nhắm
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
    ctx.beginPath();
    ctx.ellipse(f.x, f.y + 4, f.data.radius * 1.15, f.data.radius * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = f.teamId === 1 ? "rgba(52, 211, 153, 0.9)" : "rgba(251, 113, 133, 0.9)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y + 2, f.data.radius * 1.25, f.data.radius * 0.54, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Mũi tên hướng nhắm cho P1
    if (f.teamId === 1 && !f.ko && phase === "fight") {
      const ang = getAimAngle(f, getP2());
      const ax = f.x + Math.cos(ang) * 44;
      const ay = f.y + Math.sin(ang) * 22;
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(ax, ay, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hào quang thức tỉnh MEGA / ARISE
    if (f.awakenTimer > 0) {
      const g = ctx.createRadialGradient(f.x, f.y - 36, 12, f.x, f.y - 36, 78 + Math.sin(gameTime * 22) * 8);
      g.addColorStop(0, f.data.accent + "cc");
      g.addColorStop(0.55, f.data.color + "77");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y - 36, 86, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sprite nhân vật
    ctx.translate(f.x, f.y + bob);
    ctx.scale(f.facing, 1);
    const h = f.data.size * (f.awakenTimer > 0 ? 1.1 : 1);
    if (img) {
      const w = h * (img.naturalWidth / Math.max(1, img.naturalHeight));
      ctx.imageSmoothingEnabled = false;
      if (f.hitFlash > 0) ctx.filter = "brightness(2.4)";
      ctx.drawImage(img, -w / 2, -h + 10, w, h);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = f.data.color;
      ctx.fillRect(-24, -h + 20, 48, h - 20);
    }
    ctx.restore();

    // Khiên Protect lục giác bọc người
    if (f.protectTimer > 0) {
      ctx.save();
      ctx.strokeStyle = f.protectFlash > 0 ? "#ffffff" : f.data.accent;
      ctx.fillStyle = f.data.color + "33";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(f.x, f.y - 38, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 2 chiến binh bóng tối xoay quanh Sung Jin-Woo khi bật ARISE
    if (f.charId === "sung" && f.awakenTimer > 0) {
      for (let k = 0; k < 2; k++) {
        const a = f.orbitAngle + k * Math.PI;
        const ox = f.x + Math.cos(a) * 56;
        const oy = f.y - 32 + Math.sin(a) * 24;
        ctx.fillStyle = "#c084fc";
        ctx.shadowColor = "#a855f7";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(ox, oy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  function drawProjectile(pr) {
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.rotate(pr.ang);
    ctx.shadowColor = pr.color;
    ctx.shadowBlur = 14;

    if (pr.sub === "dagger" || pr.sub === "basic") {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.moveTo(pr.radius * 1.9, 0);
      ctx.lineTo(-pr.radius * 0.4, -pr.radius * 0.72);
      ctx.lineTo(-pr.radius * 1.3, 0);
      ctx.lineTo(-pr.radius * 0.4, pr.radius * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pr.accent;
      ctx.fillRect(-pr.radius * 0.7, -2.5, pr.radius * 1.6, 5);
    } else if (pr.sub === "spear") {
      ctx.fillStyle = pr.accent;
      ctx.fillRect(-34, -3.5, 48, 7);
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(6, -12);
      ctx.lineTo(6, 12);
      ctx.closePath();
      ctx.fill();
    } else if (pr.sub === "beam") {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 28, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.ellipse(4, 0, 16, 4, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pr.sub === "wave") {
      ctx.strokeStyle = pr.color;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(-8, 0, pr.radius, -1.05, 1.05);
      ctx.stroke();
      ctx.strokeStyle = pr.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-2, 0, pr.radius * 0.85, -0.95, 0.95);
      ctx.stroke();
    } else if (pr.sub === "pull") {
      ctx.strokeStyle = pr.color;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(0, 0, pr.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(0, 0, pr.radius * 0.52, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.arc(0, 0, pr.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function render() {
    ctx.save();
    if (screenShake > 0) {
      ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    }

    // Nền sân đã bake sẵn
    ctx.drawImage(floorCache, 0, 0);

    // Bụi tuyết / hạt năng lượng
    ctx.fillStyle = arenaTheme === "ice" ? "#ffffff" : "#e9d5ff";
    for (const s of snowMotes) {
      ctx.globalAlpha = s.alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Vòng AoE trên mặt đất
    for (const ring of aoeRings) {
      const p = 1 - ring.life / ring.maxLife;
      ctx.save();
      ctx.globalAlpha = ring.life / ring.maxLife;
      ctx.strokeStyle = ring.color;
      ctx.fillStyle = ring.color + "33";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, ring.maxR * p, ring.maxR * p * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Dư ảnh né đòn
    for (const a of afterimages) {
      const img = sprites[a.charId]?.[a.state];
      if (!img) continue;
      ctx.save();
      ctx.globalAlpha = a.alpha;
      ctx.translate(a.x, a.y);
      ctx.scale(a.facing, 1);
      const w = a.size * (img.naturalWidth / Math.max(1, img.naturalHeight));
      ctx.drawImage(img, -w / 2, -a.size + 10, w, a.size);
      ctx.restore();
    }

    // Sắp xếp theo chiều sâu trục Y (để đi sau/trước 2 trụ tinh thể tự nhiên)
    const drawList = [];
    PILLARS.forEach((p) => drawList.push({ y: p.y + p.h / 2, fn: () => drawPillar(p) }));
    if (team1.length && team2.length) {
      const f1 = getP1();
      const f2 = getP2();
      drawList.push({ y: f1.y, fn: () => drawFighter(f1) });
      drawList.push({ y: f2.y, fn: () => drawFighter(f2) });
    }
    drawList.sort((a, b) => a.y - b.y);
    drawList.forEach((it) => it.fn());

    // Vệt chém cận chiến
    for (const sl of slashes) {
      ctx.save();
      ctx.globalAlpha = sl.life / sl.maxLife;
      ctx.translate(sl.x, sl.y);
      ctx.rotate(sl.ang);
      ctx.strokeStyle = sl.color;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(-18, 0, sl.radius, -0.9, 0.9);
      ctx.stroke();
      ctx.restore();
    }

    for (const pr of projectiles) drawProjectile(pr);

    // Hạt nổ
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Chữ sát thương & trạng thái
    for (const pp of popups) {
      ctx.globalAlpha = Math.max(0, pp.life / 0.8);
      ctx.font = `900 ${pp.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#0f172a";
      ctx.strokeText(pp.text, pp.x, pp.y);
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, pp.x, pp.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  // =========================================================
  // KHỞI ĐỘNG
  // =========================================================
  let lastTs = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  buildArenaFloor();
  preloadAll().then(() => {
    loadingOverlay.classList.add("hidden");
    if (failedLoads.length > 0) {
      errorBanner.classList.remove("hidden");
      errorBanner.textContent = `Thiếu ${failedLoads.length} ảnh (kiểm tra lại tên file hoặc chạy bằng Live Server/GitHub Pages): ${failedLoads.slice(0, 5).join(", ")}`;
    }
    openSelect();
  });

  requestAnimationFrame(loop);
})();
