(() => {
  "use strict";

  const WIDTH = 1280;
  const HEIGHT = 720;
  const GROUND_Y = 610;
  const GRAVITY = 2100;
  const ARENA_LEFT = 70;
  const ARENA_RIGHT = WIDTH - 70;

  // =========================================================
  // DỮ LIỆU 5 NHÂN VẬT KHỚP 100% TÊN THƯ MỤC & FILE TRÊN GITHUB
  // =========================================================
  const CHARACTER_DATA = {
    sung: {
      name: "Sung Jin-Woo",
      shortName: "Sung",
      folder: "sung",
      maxHp: 1100,
      speed: 370,
      jumpPower: 780,
      baseHeight: 205,
      color: "#a855f7",
      accent: "#38bdf8",
      skillName: "Ice Dagger",
      ultName: "Shadow Arise",
      skillType: "dagger",
      basicDamage: 55,
      heavyDamage: 105,
      skillDamage: 90,
      ultDamage: 240,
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
      maxHp: 1000,
      speed: 400,
      jumpPower: 800,
      baseHeight: 200,
      color: "#facc15",
      accent: "#fef08a",
      skillName: "Piercing Thrust",
      ultName: "Sword Dance",
      skillType: "lightBeam",
      basicDamage: 52,
      heavyDamage: 98,
      skillDamage: 95,
      ultDamage: 230,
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
      name: "Igris (Tướng Quân)",
      shortName: "Igris",
      folder: "tướng quân",
      maxHp: 1200,
      speed: 330,
      jumpPower: 740,
      baseHeight: 230,
      color: "#ef4444",
      accent: "#a855f7",
      skillName: "Shadow Spear",
      ultName: "Shadow Roar",
      skillType: "spear",
      basicDamage: 62,
      heavyDamage: 120,
      skillDamage: 100,
      ultDamage: 250,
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
      name: "Beru (Kiến Vương)",
      shortName: "Beru",
      folder: "kiến vương",
      maxHp: 1120,
      speed: 420,
      jumpPower: 830,
      baseHeight: 225,
      color: "#9333ea",
      accent: "#e879f9",
      skillName: "Shadow Scream",
      ultName: "Ant King Rage",
      skillType: "sonic",
      basicDamage: 58,
      heavyDamage: 112,
      skillDamage: 92,
      ultDamage: 245,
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
      name: "Thomas Andre (Rank S)",
      shortName: "Thomas",
      folder: "hổ rank S",
      maxHp: 1320,
      speed: 315,
      jumpPower: 720,
      baseHeight: 220,
      color: "#f59e0b",
      accent: "#fde047",
      skillName: "Telekinesis Pull",
      ultName: "Goliath Release",
      skillType: "pull",
      basicDamage: 65,
      heavyDamage: 128,
      skillDamage: 80,
      ultDamage: 260,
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

  const CHAR_IDS = Object.keys(CHARACTER_DATA);

  // =========================================================
  // DOM ELEMENTS
  // =========================================================
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const loadingOverlay = document.getElementById("loading-overlay");
  const loadingText = document.getElementById("loading-text");
  const loadingBar = document.getElementById("loading-bar");
  const selectOverlay = document.getElementById("select-overlay");
  const resultOverlay = document.getElementById("result-overlay");
  const resultTitle = document.getElementById("result-title");
  const resultSub = document.getElementById("result-sub");
  const errorBanner = document.getElementById("error-banner");

  const modeAiBtn = document.getElementById("mode-ai");
  const modePvpBtn = document.getElementById("mode-pvp");
  const p2Header = document.getElementById("p2-header");
  const p1Grid = document.getElementById("p1-grid");
  const p2Grid = document.getElementById("p2-grid");
  const btnStart = document.getElementById("btn-start");
  const btnMenu = document.getElementById("btn-menu");
  const btnRematch = document.getElementById("btn-rematch");
  const btnBackSelect = document.getElementById("btn-back-select");
  const roundTimerEl = document.getElementById("round-timer");

  // =========================================================
  // TẢI TOÀN BỘ ẢNH (PRELOAD)
  // =========================================================
  const spriteCache = {};
  const failedPaths = [];

  function getSpriteUrl(charId, state) {
    const ch = CHARACTER_DATA[charId];
    return encodeURI(`./${ch.folder}/${ch.sprites[state]}`);
  }

  function preloadAllSprites() {
    const tasks = [];
    for (const charId of CHAR_IDS) {
      spriteCache[charId] = {};
      const ch = CHARACTER_DATA[charId];
      for (const state of Object.keys(ch.sprites)) {
        const url = getSpriteUrl(charId, state);
        tasks.push({ charId, state, url });
      }
    }

    let done = 0;
    const total = tasks.length;

    return Promise.all(
      tasks.map(
        (task) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              spriteCache[task.charId][task.state] = img;
              done++;
              updateLoadProgress(done, total);
              resolve();
            };
            img.onerror = () => {
              spriteCache[task.charId][task.state] = null;
              failedPaths.push(`${task.charId}.${task.state}: ${decodeURI(task.url)}`);
              console.warn("Không tải được ảnh:", decodeURI(task.url));
              done++;
              updateLoadProgress(done, total);
              resolve();
            };
            img.src = task.url;
          })
      )
    );
  }

  function updateLoadProgress(done, total) {
    const pct = Math.round((done / total) * 100);
    loadingText.textContent = `Đang tải ảnh nhân vật... ${done}/${total} (${pct}%)`;
    loadingBar.style.width = `${pct}%`;
  }

  // =========================================================
  // TRẠNG THÁI GAME
  // =========================================================
  let gamePhase = "loading"; // loading | select | fight | over
  let vsAI = true;
  let selectedP1 = "sung";
  let selectedP2 = "chahaein";
  let roundTimer = 99;
  let screenShake = 0;
  let hitStop = 0;
  let gameTime = 0;
  let overDelay = 0;

  let p1 = null;
  let p2 = null;
  let projectiles = [];
  let particles = [];
  let afterimages = [];
  let popups = [];

  // Input
  const keys = new Set();
  const justPressed = new Set();

  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
    if (!keys.has(e.code)) {
      justPressed.add(e.code);
    }
    keys.add(e.code);
  });

  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });

  window.addEventListener("blur", () => {
    keys.clear();
    justPressed.clear();
  });

  // =========================================================
  // UI CHỌN NHÂN VẬT
  // =========================================================
  function buildSelectGrids() {
    p1Grid.innerHTML = "";
    p2Grid.innerHTML = "";

    for (const id of CHAR_IDS) {
      const ch = CHARACTER_DATA[id];
      const thumbUrl = getSpriteUrl(id, "idle");

      const card1 = document.createElement("button");
      card1.type = "button";
      card1.className = "char-card" + (selectedP1 === id ? " selected-p1" : "");
      card1.innerHTML = `<img src="${thumbUrl}" alt="${ch.shortName}" /><span>${ch.shortName}</span>`;
      card1.onclick = () => {
        selectedP1 = id;
        buildSelectGrids();
      };
      p1Grid.appendChild(card1);

      const card2 = document.createElement("button");
      card2.type = "button";
      card2.className = "char-card" + (selectedP2 === id ? " selected-p2" : "");
      card2.innerHTML = `<img src="${thumbUrl}" alt="${ch.shortName}" /><span>${ch.shortName}</span>`;
      card2.onclick = () => {
        selectedP2 = id;
        buildSelectGrids();
      };
      p2Grid.appendChild(card2);
    }
  }

  modeAiBtn.onclick = () => {
    vsAI = true;
    modeAiBtn.classList.add("active");
    modePvpBtn.classList.remove("active");
    p2Header.textContent = "Đối thủ (AI)";
  };

  modePvpBtn.onclick = () => {
    vsAI = false;
    modePvpBtn.classList.add("active");
    modeAiBtn.classList.remove("active");
    p2Header.textContent = "Người chơi 2 (P2)";
  };

  btnStart.onclick = startMatch;
  btnRematch.onclick = startMatch;
  btnBackSelect.onclick = openSelect;
  btnMenu.onclick = openSelect;

  function openSelect() {
    gamePhase = "select";
    resultOverlay.classList.add("hidden");
    selectOverlay.classList.remove("hidden");
    buildSelectGrids();
  }

  // =========================================================
  // KHỞI TẠO ĐẤU SĨ
  // =========================================================
  function createFighter(charId, x, facing, slot) {
    const data = CHARACTER_DATA[charId];
    return {
      slot,
      charId,
      data,
      x,
      y: GROUND_Y,
      vx: 0,
      vy: 0,
      facing,
      hp: data.maxHp,
      mp: 30,
      state: "idle",
      stateTimer: 0,
      stateDuration: 0,
      moveTime: 0,
      invulnTimer: 0,
      dashCooldown: 0,
      skillCooldown: 0,
      hasHit: false,
      afterimageTimer: 0,
      aiTimer: 0.25,
      aiIntent: "idle",
    };
  }

  function startMatch() {
    p1 = createFighter(selectedP1, 300, 1, 1);
    p2 = createFighter(selectedP2, WIDTH - 300, -1, 2);
    projectiles = [];
    particles = [];
    afterimages = [];
    popups = [];
    roundTimer = 99;
    screenShake = 0;
    hitStop = 0;
    overDelay = 0;
    gamePhase = "fight";

    selectOverlay.classList.add("hidden");
    resultOverlay.classList.add("hidden");
    updateHudStatic();
    updateHudDynamic();
  }

  function updateHudStatic() {
    document.getElementById("p1-portrait").src = getSpriteUrl(p1.charId, "idle");
    document.getElementById("p1-name").textContent = p1.data.name;
    document.getElementById("p1-skills-label").textContent =
      `[H] ${p1.data.skillName}  |  [R] ${p1.data.ultName}`;

    document.getElementById("p2-portrait").src = getSpriteUrl(p2.charId, "idle");
    document.getElementById("p2-name").textContent =
      vsAI ? `${p2.data.name} (AI)` : p2.data.name;
    document.getElementById("p2-skills-label").textContent =
      `[L] ${p2.data.skillName}  |  [U] ${p2.data.ultName}`;
  }

  function updateHudDynamic() {
    if (!p1 || !p2) return;
    document.getElementById("p1-hp-text").textContent = `${Math.ceil(p1.hp)}/${p1.data.maxHp}`;
    document.getElementById("p1-hp-fill").style.width = `${Math.max(0, (p1.hp / p1.data.maxHp) * 100)}%`;
    document.getElementById("p1-mp-fill").style.width = `${Math.max(0, Math.min(100, p1.mp))}%`;

    document.getElementById("p2-hp-text").textContent = `${Math.ceil(p2.hp)}/${p2.data.maxHp}`;
    document.getElementById("p2-hp-fill").style.width = `${Math.max(0, (p2.hp / p2.data.maxHp) * 100)}%`;
    document.getElementById("p2-mp-fill").style.width = `${Math.max(0, Math.min(100, p2.mp))}%`;

    roundTimerEl.textContent = String(Math.ceil(roundTimer)).padStart(2, "0");
  }

  // =========================================================
  // ĐIỀU KHIỂN P1 / P2 / AI
  // =========================================================
  function readP1Input() {
    return {
      left: keys.has("KeyA"),
      right: keys.has("KeyD"),
      jump: justPressed.has("KeyW"),
      block: keys.has("KeyS"),
      dash: justPressed.has("KeyQ"),
      basic: justPressed.has("KeyF"),
      heavy: justPressed.has("KeyG"),
      skill: justPressed.has("KeyH"),
      ult: justPressed.has("KeyR"),
    };
  }

  function readP2Input() {
    return {
      left: keys.has("ArrowLeft"),
      right: keys.has("ArrowRight"),
      jump: justPressed.has("ArrowUp"),
      block: keys.has("ArrowDown"),
      dash: justPressed.has("Slash") || justPressed.has("ShiftRight") || justPressed.has("Numpad0"),
      basic: justPressed.has("KeyJ") || justPressed.has("Numpad1"),
      heavy: justPressed.has("KeyK") || justPressed.has("Numpad2"),
      skill: justPressed.has("KeyL") || justPressed.has("Numpad3"),
      ult: justPressed.has("KeyU") || justPressed.has("Numpad4"),
    };
  }

  function readAIInput(ai, target, dt) {
    const inp = {
      left: false, right: false, jump: false, block: false,
      dash: false, basic: false, heavy: false, skill: false, ult: false,
    };

    ai.aiTimer -= dt;
    const dx = target.x - ai.x;
    const dist = Math.abs(dx);
    const towardsLeft = dx < 0;

    // Phản xạ đỡ hoặc né chiêu đang bay tới
    const incoming = projectiles.find(
      (pr) => pr.owner !== ai.slot && Math.abs(pr.x - ai.x) < 230 &&
        Math.sign(pr.vx) === Math.sign(ai.x - pr.x)
    );
    if (incoming && Math.random() < 0.08) {
      if (ai.dashCooldown <= 0 && Math.random() < 0.5) {
        inp.dash = true;
      } else {
        inp.block = true;
      }
      return inp;
    }

    if (ai.aiTimer <= 0) {
      ai.aiTimer = 0.22 + Math.random() * 0.28;
      if (ai.mp >= 100 && dist < 420 && Math.random() < 0.65) {
        ai.aiIntent = "ult";
      } else if (dist > 280) {
        if (ai.skillCooldown <= 0 && Math.random() < 0.4) {
          ai.aiIntent = "skill";
        } else if (ai.dashCooldown <= 0 && Math.random() < 0.25) {
          ai.aiIntent = "dashApproach";
        } else {
          ai.aiIntent = "approach";
        }
      } else if (dist > 140) {
        const r = Math.random();
        if (r < 0.35 && ai.skillCooldown <= 0) ai.aiIntent = "skill";
        else if (r < 0.65) ai.aiIntent = "approach";
        else if (r < 0.8) ai.aiIntent = "heavy";
        else ai.aiIntent = "block";
      } else {
        const r = Math.random();
        if (r < 0.38) ai.aiIntent = "basic";
        else if (r < 0.66) ai.aiIntent = "heavy";
        else if (r < 0.82) ai.aiIntent = "block";
        else ai.aiIntent = "retreat";
      }
    }

    if (ai.aiIntent === "approach") {
      inp.left = towardsLeft;
      inp.right = !towardsLeft;
      if (target.y < GROUND_Y - 120 && Math.random() < 0.03) inp.jump = true;
    } else if (ai.aiIntent === "dashApproach") {
      inp.left = towardsLeft;
      inp.right = !towardsLeft;
      inp.dash = true;
      ai.aiIntent = "approach";
    } else if (ai.aiIntent === "retreat") {
      inp.left = !towardsLeft;
      inp.right = towardsLeft;
    } else if (ai.aiIntent === "block") {
      inp.block = true;
    } else if (ai.aiIntent === "basic") {
      inp.basic = true;
      ai.aiIntent = "idle";
    } else if (ai.aiIntent === "heavy") {
      inp.heavy = true;
      ai.aiIntent = "idle";
    } else if (ai.aiIntent === "skill") {
      inp.skill = true;
      ai.aiIntent = "approach";
    } else if (ai.aiIntent === "ult") {
      inp.ult = true;
      ai.aiIntent = "idle";
    }
    return inp;
  }

  // =========================================================
  // HIỆU ỨNG HẠT, CHỮ SÁT THƯƠNG & ĐÒN TẦM XA
  // =========================================================
  function spawnParticles(x, y, color, count, speed = 260, upward = 120) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.3 + Math.random() * 0.9) * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - upward * Math.random(),
        life: 0.25 + Math.random() * 0.35,
        maxLife: 0.6,
        size: 3 + Math.random() * 5,
        color,
      });
    }
  }

  function addPopup(x, y, text, color, size = 26) {
    popups.push({ x, y, text, color, size, life: 0.8, vy: -95 });
  }

  function spawnProjectile(fighter) {
    const ch = fighter.data;
    const startX = fighter.x + fighter.facing * 95;
    const startY = fighter.y - ch.baseHeight * 0.56;

    const specs = {
      dagger: { speed: 820, radius: 34, life: 1.5, color: "#38bdf8", accent: "#e0f2fe" },
      lightBeam: { speed: 950, radius: 38, life: 1.2, color: "#fde047", accent: "#ffffff" },
      spear: { speed: 880, radius: 40, life: 1.4, color: "#ef4444", accent: "#c084fc" },
      sonic: { speed: 690, radius: 52, life: 1.4, color: "#c084fc", accent: "#f0abfc" },
      pull: { speed: 640, radius: 50, life: 1.4, color: "#f59e0b", accent: "#fef08a" },
    };
    const sp = specs[ch.skillType] || specs.dagger;

    projectiles.push({
      owner: fighter.slot,
      type: ch.skillType,
      x: startX,
      y: startY,
      vx: fighter.facing * sp.speed,
      radius: sp.radius,
      damage: ch.skillDamage,
      color: sp.color,
      accent: sp.accent,
      life: sp.life,
      facing: fighter.facing,
      hitDone: false,
    });
    spawnParticles(startX, startY, sp.color, 10, 220, 40);
  }

  function applyDamage(attacker, defender, rawDamage, knockX, knockY, isPull = false) {
    if (defender.invulnTimer > 0 || defender.state === "down") return;

    let dmg = rawDamage;
    let blocked = false;
    if (defender.state === "block") {
      dmg = Math.round(rawDamage * 0.25);
      blocked = true;
    }

    defender.hp = Math.max(0, defender.hp - dmg);
    attacker.mp = Math.min(100, attacker.mp + (blocked ? 6 : 14));
    defender.mp = Math.min(100, defender.mp + 9);

    const hitY = defender.y - defender.data.baseHeight * 0.55;

    if (blocked) {
      defender.vx = knockX * 0.28;
      spawnParticles(defender.x, hitY, "#cbd5e1", 10, 180, 40);
      addPopup(defender.x, hitY - 40, `ĐỠ -${dmg}`, "#93c5fd", 22);
      screenShake = Math.max(screenShake, 4);
      return;
    }

    spawnParticles(defender.x, hitY, attacker.data.color, 18, 340, 110);
    addPopup(defender.x, hitY - 50, `-${dmg}`, "#fde047", rawDamage >= 150 ? 34 : 26);

    if (isPull) {
      // Chiêu Telekinesis của Thomas Andre hút đối thủ về phía mình
      defender.vx = Math.sign(attacker.x - defender.x) * 560;
      defender.vy = -240;
      addPopup(defender.x, hitY - 82, "HÚT!", "#fbbf24", 22);
    } else {
      defender.vx = knockX;
      defender.vy = Math.min(defender.vy, knockY);
    }

    defender.state = "hurt";
    defender.stateTimer = 0;
    defender.stateDuration = rawDamage >= 150 ? 0.55 : 0.34;
    hitStop = rawDamage >= 150 ? 0.09 : 0.04;
    screenShake = Math.max(screenShake, rawDamage >= 150 ? 18 : 8);

    if (defender.hp <= 0) {
      endMatch(attacker, defender);
    }
  }

  function endMatch(winner, loser) {
    if (gamePhase === "over") return;
    gamePhase = "over";
    overDelay = 1.4;
    winner.state = "victory";
    winner.vx = 0;
    loser.state = "down";
    loser.vx = -winner.facing * 180;
    spawnParticles(winner.x, winner.y - 110, winner.data.color, 35, 320, 220);

    const winLabel =
      winner.slot === 1 ? "P1 CHIẾN THẮNG!" : vsAI ? "MÁY (AI) CHIẾN THẮNG!" : "P2 CHIẾN THẮNG!";
    resultTitle.textContent = winLabel;
    resultSub.textContent = `${winner.data.name} đã đánh bại ${loser.data.name}`;
  }

  // =========================================================
  // CẬP NHẬT NHÂN VẬT
  // =========================================================
  function startAction(f, state, duration) {
    f.state = state;
    f.stateTimer = 0;
    f.stateDuration = duration;
    f.hasHit = false;
  }

  function updateFighter(f, opp, inp, dt) {
    f.invulnTimer = Math.max(0, f.invulnTimer - dt);
    f.dashCooldown = Math.max(0, f.dashCooldown - dt);
    f.skillCooldown = Math.max(0, f.skillCooldown - dt);

    // Passive MP regen nhẹ
    if (gamePhase === "fight") {
      f.mp = Math.min(100, f.mp + dt * 4.5);
    }

    const lockedStates = ["basic", "heavy", "skill", "ult", "dash", "hurt", "victory", "down"];
    const isLocked = lockedStates.includes(f.state);

    if (gamePhase === "fight" && !isLocked) {
      // Quay mặt về phía đối thủ
      if (Math.abs(opp.x - f.x) > 10) {
        f.facing = opp.x >= f.x ? 1 : -1;
      }

      if (inp.ult && f.mp >= 100) {
        f.mp = 0;
        f.vx = 0;
        f.invulnTimer = 0.65;
        startAction(f, "ult", 0.78);
        screenShake = Math.max(screenShake, 12);
        spawnParticles(f.x, f.y - 90, f.data.color, 36, 360, 260);
        addPopup(f.x, f.y - f.data.baseHeight - 30, f.data.ultName.toUpperCase() + "!", f.data.accent, 30);
      } else if (inp.skill && f.skillCooldown <= 0) {
        f.skillCooldown = 1.6;
        f.vx = 0;
        startAction(f, "skill", 0.44);
      } else if (inp.heavy) {
        f.vx = f.facing * 230;
        startAction(f, "heavy", 0.46);
      } else if (inp.basic) {
        f.vx = f.facing * 120;
        startAction(f, "basic", 0.28);
      } else if (inp.dash && f.dashCooldown <= 0) {
        const dir = inp.left ? -1 : inp.right ? 1 : f.facing;
        f.facing = dir;
        f.vx = dir * 880;
        f.invulnTimer = 0.26;
        f.dashCooldown = 0.75;
        startAction(f, "dash", 0.24);
        spawnParticles(f.x, f.y - 70, f.data.accent, 14, 240, 60);
      } else if (inp.block) {
        f.state = "block";
        f.vx = 0;
      } else {
        let dir = 0;
        if (inp.left) dir -= 1;
        if (inp.right) dir += 1;
        if (dir !== 0) {
          f.moveTime += dt;
          f.vx = dir * (f.moveTime > 0.26 ? f.data.speed * 1.18 : f.data.speed * 0.72);
          f.facing = dir;
          f.state = f.moveTime > 0.26 ? "run" : "walk";
        } else {
          f.moveTime = 0;
          f.vx *= 0.75;
          f.state = "idle";
        }
      }

      if (inp.jump && f.y >= GROUND_Y - 1 && f.state !== "block") {
        f.vy = -f.data.jumpPower;
      }
    } else if (f.state === "hurt" || f.state === "dash" || ["basic", "heavy", "skill", "ult"].includes(f.state)) {
      f.stateTimer += dt;

      // Dư ảnh khi lướt hoặc dùng chiêu cuối
      if (f.state === "dash" || f.state === "ult") {
        f.afterimageTimer -= dt;
        if (f.afterimageTimer <= 0) {
          f.afterimageTimer = 0.04;
          afterimages.push({
            charId: f.charId,
            state: f.state,
            x: f.x,
            y: f.y,
            facing: f.facing,
            height: f.data.baseHeight,
            alpha: 0.5,
          });
        }
      }

      // Kiểm tra va chạm đòn đánh
      if (f.state === "basic" && !f.hasHit && f.stateTimer >= 0.08 && f.stateTimer <= 0.2) {
        const reach = 155;
        if (Math.abs(opp.x - f.x) < reach && Math.sign(opp.x - f.x || f.facing) === f.facing && Math.abs(opp.y - f.y) < 120) {
          f.hasHit = true;
          applyDamage(f, opp, f.data.basicDamage, f.facing * 260, -160);
        }
      }

      if (f.state === "heavy" && !f.hasHit && f.stateTimer >= 0.14 && f.stateTimer <= 0.32) {
        const reach = 195;
        if (Math.abs(opp.x - f.x) < reach && Math.abs(opp.y - f.y) < 145) {
          f.hasHit = true;
          applyDamage(f, opp, f.data.heavyDamage, f.facing * 490, -340);
          spawnParticles(f.x + f.facing * 110, f.y - 40, f.data.color, 20, 320, 180);
        }
      }

      if (f.state === "skill" && !f.hasHit && f.stateTimer >= 0.15) {
        f.hasHit = true;
        spawnProjectile(f);
      }

      if (f.state === "ult" && !f.hasHit && f.stateTimer >= 0.28) {
        f.hasHit = true;
        screenShake = Math.max(screenShake, 22);
        spawnParticles(f.x, f.y - 100, f.data.color, 55, 520, 300);
        if (Math.abs(opp.x - f.x) < 440 && Math.abs(opp.y - f.y) < 250) {
          applyDamage(f, opp, f.data.ultDamage, Math.sign(opp.x - f.x || f.facing) * 650, -480);
        }
      }

      if (f.state === "dash") {
        f.vx *= 0.94;
      } else if (f.state === "hurt") {
        f.vx *= 0.9;
      } else {
        f.vx *= 0.85;
      }

      if (f.stateTimer >= f.stateDuration) {
        f.state = "idle";
        f.stateTimer = 0;
      }
    } else if (f.state === "down" || f.state === "victory") {
      f.vx *= 0.86;
    }

    // Trọng lực & giới hạn sàn đấu
    f.vy += GRAVITY * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;

    if (f.y >= GROUND_Y) {
      f.y = GROUND_Y;
      f.vy = 0;
    }
    f.x = Math.max(ARENA_LEFT, Math.min(ARENA_RIGHT, f.x));
  }

  // =========================================================
  // VÒNG LẶP CẬP NHẬT CHÍNH
  // =========================================================
  function update(dt) {
    gameTime += dt;
    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 42);

    if (hitStop > 0) {
      hitStop = Math.max(0, hitStop - dt);
      justPressed.clear();
      return;
    }

    if (gamePhase === "fight" || gamePhase === "over") {
      if (gamePhase === "fight") {
        roundTimer = Math.max(0, roundTimer - dt);
        if (roundTimer <= 0) {
          if (p1.hp >= p2.hp) endMatch(p1, p2);
          else endMatch(p2, p1);
        }
      } else {
        overDelay -= dt;
        if (overDelay <= 0 && resultOverlay.classList.contains("hidden")) {
          resultOverlay.classList.remove("hidden");
        }
      }

      const inp1 = gamePhase === "fight" ? readP1Input() : {};
      const inp2 = gamePhase === "fight" ? (vsAI ? readAIInput(p2, p1, dt) : readP2Input()) : {};

      updateFighter(p1, p2, inp1, dt);
      updateFighter(p2, p1, inp2, dt);

      // Ngăn hai nhân vật đè chồng lên nhau khi đứng gần
      const minGap = 68;
      const distX = p2.x - p1.x;
      if (Math.abs(distX) < minGap && Math.abs(p2.y - p1.y) < 110 && gamePhase === "fight") {
        const push = (minGap - Math.abs(distX)) * 0.5;
        const dir = distX >= 0 ? 1 : -1;
        p1.x = Math.max(ARENA_LEFT, p1.x - dir * push);
        p2.x = Math.min(ARENA_RIGHT, p2.x + dir * push);
      }

      // Đạn / Chiêu tầm xa
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const pr = projectiles[i];
        pr.x += pr.vx * dt;
        pr.life -= dt;

        const target = pr.owner === 1 ? p2 : p1;
        const owner = pr.owner === 1 ? p1 : p2;
        const targetY = target.y - target.data.baseHeight * 0.52;

        if (!pr.hitDone && gamePhase === "fight") {
          const dx = Math.abs(pr.x - target.x);
          const dy = Math.abs(pr.y - targetY);
          if (dx < pr.radius + 36 && dy < pr.radius + 68) {
            pr.hitDone = true;
            applyDamage(owner, target, pr.damage, pr.facing * 420, -240, pr.type === "pull");
            spawnParticles(pr.x, pr.y, pr.color, 22, 300, 90);
            projectiles.splice(i, 1);
            continue;
          }
        }

        if (pr.life <= 0 || pr.x < -100 || pr.x > WIDTH + 100) {
          projectiles.splice(i, 1);
        }
      }

      updateHudDynamic();
    }

    // Hạt hiệu ứng
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 450 * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Dư ảnh
    for (let i = afterimages.length - 1; i >= 0; i--) {
      const a = afterimages[i];
      a.alpha -= dt * 2.4;
      if (a.alpha <= 0) afterimages.splice(i, 1);
    }

    // Chữ sát thương
    for (let i = popups.length - 1; i >= 0; i--) {
      const pp = popups[i];
      pp.y += pp.vy * dt;
      pp.vy *= 0.94;
      pp.life -= dt;
      if (pp.life <= 0) popups.splice(i, 1);
    }

    justPressed.clear();
  }

  // =========================================================
  // VẼ ĐỒ HỌA
  // =========================================================
  function drawArena() {
    // Nền hầm ngục tối màu Solo Leveling
    const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    bg.addColorStop(0, "#0b0a1f");
    bg.addColorStop(0.55, "#191338");
    bg.addColorStop(1, "#090814");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Ánh trăng / Cổng Ma Thuật (Gate) phía sau
    const gateGrad = ctx.createRadialGradient(WIDTH / 2, 320, 20, WIDTH / 2, 320, 270);
    gateGrad.addColorStop(0, "rgba(168, 85, 247, 0.48)");
    gateGrad.addColorStop(0.5, "rgba(56, 189, 248, 0.16)");
    gateGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = gateGrad;
    ctx.beginPath();
    ctx.arc(WIDTH / 2, 320, 270, 0, Math.PI * 2);
    ctx.fill();

    // Cột trụ hầm ngục
    ctx.fillStyle = "#100e24";
    for (let i = 0; i < 6; i++) {
      const px = 90 + i * 220;
      ctx.fillRect(px, 120, 48, GROUND_Y - 120);
      ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
      ctx.fillRect(px + 20, 170, 8, 90);
      ctx.fillStyle = "#100e24";
    }

    // Sàn đá chiến đấu
    const floor = ctx.createLinearGradient(0, GROUND_Y, 0, HEIGHT);
    floor.addColorStop(0, "#241d47");
    floor.addColorStop(1, "#0b0917");
    ctx.fillStyle = floor;
    ctx.fillRect(0, GROUND_Y, WIDTH, HEIGHT - GROUND_Y);

    ctx.strokeStyle = "rgba(192, 132, 252, 0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(WIDTH, GROUND_Y);
    ctx.stroke();

    // Lưới sáng mặt sàn tạo chiều sâu
    ctx.strokeStyle = "rgba(139, 92, 246, 0.18)";
    ctx.lineWidth = 1.5;
    for (let x = -120; x <= WIDTH + 120; x += 90) {
      ctx.beginPath();
      ctx.moveTo(WIDTH / 2 + (x - WIDTH / 2) * 0.65, GROUND_Y);
      ctx.lineTo(x, HEIGHT);
      ctx.stroke();
    }
  }

  function drawFighterSprite(img, charId, state, x, y, facing, baseHeight, alpha = 1, boost = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(facing, 1);

    if (img) {
      const h = baseHeight * boost;
      const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
      const w = h * ratio;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, -w / 2, -h, w, h);
    } else {
      // Khung dự phòng nếu thiếu 1 ảnh nào đó
      const ch = CHARACTER_DATA[charId];
      ctx.fillStyle = ch.color;
      ctx.fillRect(-35, -baseHeight, 70, baseHeight);
      ctx.scale(facing, 1);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${ch.shortName} (${state})`, 0, -baseHeight / 2);
    }
    ctx.restore();
  }

  function drawFighter(f) {
    const img = spriteCache[f.charId]?.[f.state] || spriteCache[f.charId]?.idle;

    // Bóng đổ dưới chân
    const heightOffGround = GROUND_Y - f.y;
    const shadowScale = Math.max(0.45, 1 - heightOffGround / 450);
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.beginPath();
    ctx.ellipse(f.x, GROUND_Y + 4, 58 * shadowScale, 13 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hào quang bộc phát khi dùng Tuyệt Kỹ (rất hợp cho Thomas Andre Goliath Release!)
    if (f.state === "ult") {
      ctx.save();
      const grad = ctx.createRadialGradient(
        f.x, f.y - f.data.baseHeight * 0.5, 18,
        f.x, f.y - f.data.baseHeight * 0.5, 195 + Math.sin(gameTime * 30) * 18
      );
      grad.addColorStop(0, f.data.accent + "cc");
      grad.addColorStop(0.5, f.data.color + "77");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y - f.data.baseHeight * 0.5, 220, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Nhún nhẹ khi đi bộ / chạy / đứng chờ để nhân vật sống động
    let bobY = 0;
    if (f.state === "idle") bobY = Math.sin(gameTime * 4 + f.slot) * 3;
    else if (f.state === "walk") bobY = Math.abs(Math.sin(gameTime * 11)) * -8;
    else if (f.state === "run") bobY = Math.abs(Math.sin(gameTime * 16)) * -12;

    const boost = f.state === "ult" || f.state === "heavy" ? 1.15 : f.state === "skill" ? 1.08 : 1.0;

    drawFighterSprite(img, f.charId, f.state, f.x, f.y + bobY, f.facing, f.data.baseHeight, 1, boost);
  }

  function drawProjectile(pr) {
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.scale(pr.facing, 1);

    if (pr.type === "dagger") {
      ctx.shadowColor = pr.color;
      ctx.shadowBlur = 18;
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.moveTo(42, 0);
      ctx.lineTo(-10, -14);
      ctx.lineTo(-34, 0);
      ctx.lineTo(-10, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pr.accent;
      ctx.fillRect(-20, -4, 48, 8);
    } else if (pr.type === "spear") {
      ctx.shadowColor = pr.color;
      ctx.shadowBlur = 20;
      ctx.fillStyle = pr.accent;
      ctx.fillRect(-58, -5, 86, 10);
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.moveTo(56, 0);
      ctx.lineTo(14, -18);
      ctx.lineTo(14, 18);
      ctx.closePath();
      ctx.fill();
    } else if (pr.type === "lightBeam") {
      ctx.shadowColor = pr.color;
      ctx.shadowBlur = 24;
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 56, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.ellipse(8, 0, 34, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pr.type === "sonic" || pr.type === "pull") {
      ctx.strokeStyle = pr.color;
      ctx.shadowColor = pr.color;
      ctx.shadowBlur = 20;
      ctx.lineWidth = 6;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.ellipse(-k * 16, 0, 16 + k * 6, 48 - k * 10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function render() {
    ctx.save();
    if (screenShake > 0) {
      const sx = (Math.random() - 0.5) * screenShake;
      const sy = (Math.random() - 0.5) * screenShake;
      ctx.translate(sx, sy);
    }

    drawArena();

    if (p1 && p2) {
      // Dư ảnh
      for (const a of afterimages) {
        const img = spriteCache[a.charId]?.[a.state];
        drawFighterSprite(img, a.charId, a.state, a.x, a.y, a.facing, a.height, a.alpha, 1.05);
      }

      drawFighter(p1);
      drawFighter(p2);

      for (const pr of projectiles) drawProjectile(pr);

      // Hạt va chạm
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Chữ sát thương
      for (const pp of popups) {
        ctx.globalAlpha = Math.max(0, pp.life / 0.8);
        ctx.font = `900 ${pp.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 5;
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.color;
        ctx.fillText(pp.text, pp.x, pp.y);
      }
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  // =========================================================
  // KHỞI ĐỘNG
  // =========================================================
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  preloadAllSprites().then(() => {
    loadingOverlay.classList.add("hidden");
    if (failedPaths.length > 0) {
      errorBanner.classList.remove("hidden");
      errorBanner.textContent =
        `Chưa tìm thấy ${failedPaths.length} ảnh (kiểm tra lại tên file hoặc chạy bằng Live Server/GitHub Pages): ` +
        failedPaths.slice(0, 4).join(" | ");
    }
    openSelect();
  });

  requestAnimationFrame(loop);
})();
