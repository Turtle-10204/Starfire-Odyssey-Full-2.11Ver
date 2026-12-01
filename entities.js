// =====================================================================
// entities.js — 敵人、道具、金幣、浮動文字的生成/更新/繪製。
// =====================================================================

function checkOneWayPlatformLandingForEnemy(en, prevBottom) {
  if (typeof oneWayPlatforms === "undefined" || !Array.isArray(oneWayPlatforms)) return false;
  let currBottom = en.y + en.h / 2;
  let halfW = en.w / 2 - 2;
  for (let plat of oneWayPlatforms) {
    if (en.x + halfW > plat.x && en.x - halfW < plat.x + plat.w) {
      if (prevBottom <= plat.y + 6 && currBottom >= plat.y) {
        en.y = plat.y - en.h / 2;
        en.vy = 0;
        return true;
      }
    }
  }
  return false;
}

// 連續擊倒獎勵表：第 1~7 隻依序給予 200 ~ 8000 分，第 8 隻起（含之後每一隻）直接獎勵 1UP（無 10000 分）
const COMBO_SCORE_STEPS = [200, 400, 800, 1000, 2000, 4000, 8000];
let airStompCombo = 0; // 空中連續踩踏擊倒數（雙腳落地時歸零；踢龜殼不算）
let starKillCombo = 0; // 無敵星星期間連續撞飛擊倒數（星星結束或新吃星星時歸零）

function awardComboKill(comboCount, x, y, sfxName = "kick") {
  if (comboCount <= COMBO_SCORE_STEPS.length) {
    let pts = COMBO_SCORE_STEPS[comboCount - 1];
    score += pts;
    if (sfxName) playSFX(sfxName);
    floatingTexts.push({
      text: "+" + pts,
      x: x,
      y: y - 20,
      vy: -1.5,
      life: 48
    });
  } else {
    triggerOneUp(x, y);
  }
}

function triggerOneUp(x, y) {
  lives++;
  playSFX("1up");
  floatingTexts.push({
    text: "1UP",
    x: x - 18,
    y: y - 20,
    vy: -1.8,
    life: 95,
    isOneUp: true
  });
}

function addCoinAndScore(cx, cy) {
  score += 100;
  coinCount++;
  playSFX("coin");
  coins.push({
    x: cx,
    y: cy,
    vy: -8,
    life: 20
  });
  if (coinCount >= 10) {
    coinCount -= 10;
    triggerOneUp(characterX, characterY - 30);
  }
}

function spawnLevelEnemies(lvl) {
  enemies = [];
  airStompCombo = 0;
  starKillCombo = 0;
  const createEnemy = (type, col, row) => {
    let h = type === "goomba" ? 30 : 38;
    return {
      type: type,
      x: col * TILE_SIZE + 20,
      y: row * TILE_SIZE - h / 2 - 12,
      baseY: row * TILE_SIZE - h / 2 - 24,
      w: 30,
      h: h,
      vx: -1.4,
      vy: 0,
      shellMoving: false,
      shellKillCombo: 0,
      dead: false,
      flyPhase: random(TWO_PI),
      stunTimer: 0,
      isChronoStun: false,
      knockbackX: 0
    };
  };

  let wNum = (typeof currentWorld !== "undefined") ? currentWorld : 1;
  let stageKey = wNum + "-" + lvl;

  // 優先讀取 LEVEL_ENEMIES 中對應關卡（例如 "1-1"、"2-1"）的編輯器匯出敵人陣列
  if (typeof LEVEL_ENEMIES !== "undefined" && Array.isArray(LEVEL_ENEMIES[stageKey])) {
    for (let item of LEVEL_ENEMIES[stageKey]) {
      let c = (item.col !== undefined) ? item.col : item.x;
      let r = (item.row !== undefined) ? item.row : item.y;
      if (item.type && c !== undefined && r !== undefined) {
        enemies.push(createEnemy(item.type, c, r));
      }
    }
    return;
  }

  // 若該關卡尚未設定 LEVEL_ENEMIES，則退回內建預設配置
  if (lvl === 1) {
    enemies.push(createEnemy("goomba", 22, 13));
    enemies.push(createEnemy("goomba", 42, 13));
    enemies.push(createEnemy("koopa", 56, 13));
    enemies.push(createEnemy("goomba", 82, 13));
    enemies.push(createEnemy("goomba", 85, 13));
    enemies.push(createEnemy("koopa", 118, 13));
    enemies.push(createEnemy("goomba", 142, 13));
  } else if (lvl === 2) {
    enemies.push(createEnemy("goomba", 18, 13));
    enemies.push(createEnemy("koopa", 36, 13));
    enemies.push(createEnemy("goomba", 62, 13));
    enemies.push(createEnemy("goomba", 92, 13));
    enemies.push(createEnemy("koopa", 125, 13));
  } else if (lvl === 3) {
    enemies.push(createEnemy("parakoopa", 32, 8));
    enemies.push(createEnemy("goomba", 56, 8));
    enemies.push(createEnemy("parakoopa", 72, 7));
    enemies.push(createEnemy("parakoopa", 112, 7));
    enemies.push(createEnemy("koopa", 155, 13));
  } else if (lvl === 4) {
    enemies.push(createEnemy("goomba", 33, 13));
    enemies.push(createEnemy("koopa", 64, 13));
    enemies.push(createEnemy("goomba", 142, 13));
  }
}

function updateEnemies(playerW, playerH, viewWorldW = width) {
  // 玩家雙腳落地時，空中連續踩踏連擊歸零
  if (isOnGround || gameState !== "PLAYING") {
    airStompCombo = 0;
  }
  // 無敵星星結束時，星星連擊歸零
  if (starTimer <= 0) {
    starKillCombo = 0;
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    let en = enemies[i];

    if (en.dead) {
      en.vy += gravity * 0.6;
      en.y += en.vy;
      if (en.y > levelMap.length * TILE_SIZE + 100) {
        enemies.splice(i, 1);
      }
      continue;
    }

    if (abs(en.x - characterX) > viewWorldW * 1.15) continue;

    let inChrono = (chronoFieldActive && dist(en.x, en.y, characterX, characterY) < 260);
    let timeScale = inChrono ? 0.25 : 1.0;

    // 處理暈眩倒數與被撞退滑行
    let isStunned = false;
    if (en.stunTimer && en.stunTimer > 0) {
      en.stunTimer -= deltaTime;
      if (en.stunTimer <= 0) {
        en.stunTimer = 0;
        en.isChronoStun = false;
      }
      isStunned = (en.stunTimer > 0);
    } else {
      en.isChronoStun = false;
    }

    // 所有暈眩狀態（含時間震波）均停在原地，且空中敵人會受重力掉落地面
    let isMovementLocked = isStunned;

    if (en.knockbackX && abs(en.knockbackX) > 0.1) {
      en.x += en.knockbackX;
      if (checkCollision(en.x, en.y - 2, en.w, en.h - 4)) {
        en.x -= en.knockbackX;
        en.knockbackX = 0;
      } else {
        en.knockbackX *= 0.84;
      }
    } else {
      en.knockbackX = 0;
    }

    if (en.type === "parakoopa") {
      if (!isMovementLocked) {
        en.x += en.vx * 0.8 * timeScale;
        if (checkCollision(en.x, en.y, en.w, en.h)) {
          en.x -= en.vx * 0.8 * timeScale;
          en.vx *= -1;
        }

        if (!en.flyDir) en.flyDir = -1;
        let nextY = en.y + en.flyDir * 1.6 * timeScale;
        if (abs(nextY - en.baseY) > 48 || checkCollision(en.x, nextY, en.w, en.h)) {
          en.flyDir *= -1;
        } else {
          en.y = nextY;
        }
      } else {
        // 暈眩時受重力落到地面或單向平台上
        let prevBottom = en.y + en.h / 2;
        en.vy += gravity * 0.6;
        en.y += en.vy;
        if (en.vy >= 0 && checkOneWayPlatformLandingForEnemy(en, prevBottom)) {
          // 已站在單向平台上
        } else if (checkCollision(en.x, en.y, en.w, en.h) && en.vy >= 0) {
          let guard = 0;
          while (checkCollision(en.x, en.y, en.w, en.h) && guard < 60) {
            en.y -= 1;
            guard++;
          }
          en.vy = 0;
        }
      }
    } else {
      if (!isMovementLocked) {
        en.x += en.vx * timeScale;
        if (checkCollision(en.x, en.y - 2, en.w, en.h - 4)) {
          en.x -= en.vx * timeScale;
          en.vx *= -1;
          let nudgeDir = en.vx >= 0 ? 1 : -1;
          let safety = 0;
          while (checkCollision(en.x, en.y - 2, en.w, en.h - 4) && safety < 20) {
            en.x += nudgeDir * 2;
            safety++;
          }
          if (en.type === "shell" && en.shellMoving) {
            playSFX("stomp");
          }
        }
      }

      let prevBottom = en.y + en.h / 2;
      en.vy += gravity * 0.6;
      en.y += en.vy;
      if (en.vy >= 0 && checkOneWayPlatformLandingForEnemy(en, prevBottom)) {
        // 已站在單向平台上
      } else if (checkCollision(en.x, en.y, en.w, en.h)) {
        if (en.vy >= 0) {
          let guard = 0;
          while (checkCollision(en.x, en.y, en.w, en.h) && guard < 60) {
            en.y -= 1;
            guard++;
          }
          en.vy = 0;
        }
      }

      en.vy += gravity * 0.6;
      en.y += en.vy;
      if (checkCollision(en.x, en.y, en.w, en.h)) {
        if (en.vy >= 0) {
          let guard = 0;
          while (checkCollision(en.x, en.y, en.w, en.h) && guard < 60) {
            en.y -= 1;
            guard++;
          }
          en.vy = 0;
        }
      }
    }

    // 龜殼滑行撞擊敵人：依該龜殼本次滑行擊倒數給予 200 -> 400 -> 800 -> 1000 -> 2000 -> 4000 -> 8000 -> 1UP
    if (en.type === "shell" && en.shellMoving) {
      for (let j = enemies.length - 1; j >= 0; j--) {
        if (i === j) continue;
        let other = enemies[j];
        if (!other.dead && abs(en.x - other.x) < (en.w + other.w) / 2 && abs(en.y - other.y) < (en.h + other.h) / 2) {
          other.dead = true;
          other.vy = -7;
          en.shellKillCombo = (en.shellKillCombo || 0) + 1;
          awardComboKill(en.shellKillCombo, other.x, other.y, "kick");
        }
      }
    }

    if (en.y > levelMap.length * TILE_SIZE + 100) {
      enemies.splice(i, 1);
      continue;
    }

    let hurtW = (en.type === "parakoopa") ? 18 : (en.w - 6);
    let hurtH = (en.type === "parakoopa") ? 22 : (en.h - 6);

    if (gameState === "PLAYING" &&
        abs(characterX - en.x) < (playerW + hurtW) / 2 &&
        abs(characterY - en.y) < (playerH + hurtH) / 2) {

      let midX = (characterX + en.x) / 2;
      let midY = (characterY + en.y) / 2;
      let midC = floor(midX / TILE_SIZE);
      let midR = floor(midY / TILE_SIZE);
      if (midR >= 0 && midR < levelMap.length && midC >= 0 && midC < levelMap[0].length) {
        let midTile = levelMap[midR][midC];
        if (midTile !== ' ' && midTile !== 'I' && midTile !== 'A' && midTile !== 'L' && midTile !== 'F' && midTile !== '|' && midTile !== 'C' && midTile !== 'O') {
          continue;
        }
      }

      // 無敵星星狀態撞飛敵人：依連續擊倒數量給予 200 -> 400 -> ... -> 8000 -> 1UP
      if (starTimer > 0) {
        en.dead = true;
        en.vy = -8;
        starKillCombo++;
        awardComboKill(starKillCombo, en.x, en.y, "kick");
        continue;
      }

      let playerBottom = characterY + playerH / 2;
      let isStomp = (velocityY > 0 && playerBottom <= en.y + en.h * 0.45) ||
                    (playerBottom <= en.y + 6 && characterY < en.y);

      if (isStomp) {
        // 已取消踩怪後人物閃爍（不再設 invincibleTimer = 250），時間領域內亦保持正常踩踏
        velocityY = -14;
        isOnGround = false;
        isGliding = false;
        isActionLocked = false;
        isShortJump = false;
        featherFlapsLeft = 2;

        if (en.type === "goomba") {
          en.dead = true;
          en.vy = -3;
          airStompCombo++;
          awardComboKill(airStompCombo, en.x, en.y, "stomp");
        } else if (en.type === "parakoopa") {
          en.type = "koopa";
          en.vy = 0;
          airStompCombo++;
          awardComboKill(airStompCombo, en.x, en.y, "stomp");
        } else if (en.type === "koopa") {
          en.type = "shell";
          en.y += (en.h - 26) / 2;
          en.h = 26;
          en.vx = 0;
          en.shellMoving = false;
          en.shellKillCombo = 0;
          airStompCombo++;
          awardComboKill(airStompCombo, en.x, en.y, "stomp");
        } else if (en.type === "shell") {
          if (!en.shellMoving) {
            en.shellMoving = true;
            en.shellKillCombo = 0;
            en.vx = (characterX < en.x ? 8 : -8);
            playSFX("kick");
          } else {
            // 踩停滑行中的龜殼：納入 200 -> 400 -> 800 -> ... -> 8000 -> 1UP 連擊算分
            en.shellMoving = false;
            en.shellKillCombo = 0;
            en.vx = 0;
            airStompCombo++;
            awardComboKill(airStompCombo, en.x, en.y, "stomp");
          }
        }
      } else if (inChrono && en.isChronoStun && en.stunTimer > 0) {
        // 開啟時間領域＋時間震波狀態內：正面/側面碰觸可直接踹飛秒殺
        en.dead = true;
        en.vy = -8;
        en.isChronoStun = false;
        score += 250;
        playSFX("kick");
        floatingTexts.push({ text: "CHRONO! +250", x: en.x, y: en.y - 20, vy: -1.5, life: 45 });
        continue;
      } else if (!inChrono && en.isChronoStun && en.stunTimer > 0) {
        // 關閉時間領域後：改為非致命「擊飛」，並朝被撞方向繼續前進
        let pushDir = (en.x >= characterX) ? 1 : -1;
        en.isChronoStun = false;
        en.stunTimer = 0;
        en.knockbackX = pushDir * 10.5;
        en.vy = -5.0;
        if (en.vx !== 0) {
          en.vx = abs(en.vx) * pushDir;
        } else {
          en.vx = 1.4 * pushDir;
        }
        knockbackVX = -pushDir * 6.5;
        invincibleTimer = max(invincibleTimer, 250);
        playSFX("kick");
        floatingTexts.push({ text: "KNOCKBACK!", x: en.x - 32, y: en.y - 25, vy: -1.4, life: 45 });
        continue;
      } else if (en.type === "shell" && !en.shellMoving) {
        // 側面踢出靜止龜殼：不算擊倒，不加分，重置該龜殼連擊數
        let isSpeedBoost = (powerType === "speed" && currentSprintBonus > 0.2);
        en.shellMoving = true;
        en.shellKillCombo = 0;
        en.vx = (characterX < en.x ? 1 : -1) * (isSpeedBoost ? 16 : 8);
        playSFX("kick");
        if (isSpeedBoost) {
          floatingTexts.push({ text: "2X SHELL SPEED!", x: en.x - 45, y: en.y - 25, vy: -1.4, life: 50 });
        }
      } else if (en.type === "shell" && en.shellMoving && powerType === "speed" && currentSprintBonus > 0.2) {
        let dir = (en.vx !== 0) ? Math.sign(en.vx) : (characterX < en.x ? 1 : -1);
        en.vx = dir * 16;
        en.stunTimer = 0;
        playSFX("kick");
        floatingTexts.push({ text: "2X SHELL SPEED!", x: en.x - 45, y: en.y - 25, vy: -1.4, life: 50 });
      } else if (powerLevel === 3 && powerType === "cactus" && isCrouching) {
        let pushDir = (en.x >= characterX) ? 1 : -1;
        en.dead = true;
        en.vy = -8;
        knockbackVX = -pushDir * 6.5;
        score += 250;
        playSFX("kick");
        floatingTexts.push({ text: "THORN! +250", x: en.x - 20, y: en.y - 25, vy: -1.5, life: 50 });
        continue;
      } else if (en.type !== "shell" && powerType === "speed" && currentSprintBonus >= 0.9) {
        // 加速菇滿速閾值撞擊：撞退並暈眩怪物 3 秒，雙方均向後反彈！
        let pushDir = (en.x >= characterX) ? 1 : -1;
        en.stunTimer = 3000;
        en.knockbackX = pushDir * 9.5;
        en.vy = -4.5;
        knockbackVX = -pushDir * 7.5;
        currentSprintBonus = 0.25;
        score += 150;
        playSFX("kick");
        floatingTexts.push({ text: "STUN! +150", x: en.x - 24, y: en.y - 28, vy: -1.4, life: 50 });
      } else if (isMovementLocked) {
        // 一般暈眩期間碰撞完全不會受傷
        continue;
      } else {
        takeDamage();
        return;
      }
    }
  }
}

function drawEnemies() {
  for (let en of enemies) {
    let isStunned = (en.stunTimer && en.stunTimer > 0 && !en.dead);

    push();
    translate(en.x, en.y);
    if (en.dead) scale(1, -1);

    // 暈眩時怪物身體微微左右搖晃
    if (isStunned) {
      rotate(sin(frameCount * 0.45) * 0.14);
    }

    if (en.type === "goomba") {
      noStroke();
      fill("#8D5524");
      arc(0, 2, 30, 28, PI, TWO_PI);
      fill("#F1C27D");
      rect(-8, 2, 16, 10, 3);
      fill(255);
      ellipse(-5, -4, 6, 8);
      ellipse(5, -4, 6, 8);
      fill(0);
      ellipse(-4, -4, 3, 5);
      ellipse(4, -4, 3, 5);
      let footShift = isStunned ? 0 : sin(frameCount * 0.25) * 3;
      fill("#3D1E16");
      ellipse(-7 + footShift, 13, 10, 6);
      ellipse(7 - footShift, 13, 10, 6);
    } else if (en.type === "koopa" || en.type === "parakoopa") {
      let dir = en.vx >= 0 ? 1 : -1;
      scale(dir, 1);
      noStroke();
      fill(en.type === "parakoopa" ? "#E63946" : "#2EC4B6");
      arc(-2, 3, 28, 32, PI, TWO_PI);
      stroke(255);
      strokeWeight(1.5);
      arc(-2, 3, 28, 32, PI, TWO_PI);
      noStroke();
      fill("#FFD166");
      ellipse(10, -9, 14, 16);
      fill(255);
      ellipse(12, -11, 5, 7);
      fill(0);
      ellipse(13, -11, 2.5, 4);
      fill("#F4A261");
      let walkShift = isStunned ? 0 : sin(frameCount * 0.25) * 3;
      ellipse(-6 + walkShift, 15, 10, 7);
      ellipse(6 - walkShift, 15, 10, 7);

      if (en.type === "parakoopa") {
        fill(255);
        stroke("#ADB5BD");
        strokeWeight(1.5);
        let flap = isStunned ? 0 : sin(frameCount * 0.35) * 6;
        ellipse(-8, -9 + flap, 14, 22);
      }
    } else if (en.type === "shell") {
      noStroke();
      fill("#2EC4B6");
      arc(0, 6, 28, 24, PI, TWO_PI);
      fill(255);
      rect(-14, 6, 28, 5, 2);
    }
    pop();

    // 暈眩 3 秒期間：在怪物頭頂畫出 3 顆環繞旋轉的「眼冒金星」特效！
    if (isStunned) {
      push();
      translate(en.x, en.y - en.h / 2 - 12);
      noFill();
      stroke(255, 215, 0, 120);
      strokeWeight(1.5);
      ellipse(0, 0, 32, 10);

      for (let s = 0; s < 3; s++) {
        let ang = frameCount * 0.16 + s * (TWO_PI / 3);
        let sx = cos(ang) * 16;
        let sy = sin(ang) * 5;
        push();
        translate(sx, sy);
        rotate(frameCount * 0.1);
        noStroke();
        fill("#FFD700");
        beginShape();
        for (let p = 0; p < 10; p++) {
          let r = (p % 2 === 0) ? 5.5 : 2.3;
          let a = -HALF_PI + p * PI / 5;
          vertex(cos(a) * r, sin(a) * r);
        }
        endShape(CLOSE);
        pop();
      }
      pop();
    }
  }
}

function spawnPowerupFromBlock(tileChar, spawnX, spawnY) {
  playSFX("powerup");
  let spawnedType = "mushroom";

  if (tileChar === '*') {
    spawnedType = "star";
  } else if (powerLevel >= 2) {
    let pool = (currentWorld >= 2)
      ? ["fire", "feather", "speed", "cactus", "chrono"]
      : ["fire", "feather", "speed"];
    spawnedType = pool[nextPowerCycle % pool.length];
    nextPowerCycle++;
  }

  // 確保生成高度貼齊方塊正上方，不會飛進上一排磚塊
  let blockRow = floor((spawnY + TILE_SIZE / 2) / TILE_SIZE);
  let safeSpawnY = blockRow * TILE_SIZE - 16.5;

  items.push({
    type: spawnedType,
    x: spawnX,
    y: safeSpawnY,
    vx: 2.2,
    vy: spawnedType === "star" ? -3.2 : -1.5,
    size: 32,
    spawnDelay: 0
  });
}

function updateAndDrawItems(playerW, playerH) {
  for (let i = items.length - 1; i >= 0; i--) {
    let it = items[i];

    if (it.spawnDelay && it.spawnDelay > 0) {
      it.spawnDelay -= deltaTime;
      if (floor(it.spawnDelay / 100) % 2 === 0) {
        drawPowerupIcon(it.type, it.x, it.y, 1.0);
      }
      continue;
    }

    if (it.type !== "fire") {
      it.x += it.vx;
      if (checkCollision(it.x, it.y, it.size, it.size)) {
        it.x -= it.vx;
        it.vx *= -1;
      }
    }

    it.vy += gravity * 0.6;
    it.y += it.vy;
    if (checkCollision(it.x, it.y, it.size, it.size)) {
      if (it.vy > 0) {
        let bottomRow = floor((it.y + it.size / 2) / TILE_SIZE);
        it.y = bottomRow * TILE_SIZE - it.size / 2 - 0.1;
        it.vy = (it.type === "star") ? -10 : 0;
      }
    }

    drawPowerupIcon(it.type, it.x, it.y, 1.0);

    if (abs(characterX - it.x) < (playerW + it.size) / 2 &&
        abs(characterY - it.y) < (playerH + it.size) / 2) {
      score += 1000;
      items.splice(i, 1);

      if (it.type === "star") {
        starTimer = 8000;
        starKillCombo = 0;
        playSFX("powerup");
        floatingTexts.push({ text: "STAR POWER!", x: characterX - 45, y: characterY - 55, vy: -1.5, life: 70 });
        triggerFirstTimeItemGuide("star");
        continue;
      }

      if (it.type === "mushroom") {
        if (powerLevel === 1) {
          transformFromBig = false;
          transformToBig = true;
          powerLevel = 2;
          powerType = "mushroom";
          playSFX("powerup");
          if (!triggerFirstTimeItemGuide("mushroom")) {
            gameState = "TRANSFORM_FREEZE";
            transformTimer = 500;
            transformIsDamage = false;
          }
        } else {
          reservedItem = "mushroom";
          playSFX("coin");
          floatingTexts.push({ text: "ITEM STORED!", x: characterX - 40, y: characterY - 55, vy: -1.5, life: 60 });
        }
      } else {
        if (powerLevel === 1 || powerLevel === 2) {
          transformFromBig = (powerLevel >= 2);
          transformToBig = true;
          powerLevel = 3;
          powerType = it.type;
          playSFX("powerup");
          if (!triggerFirstTimeItemGuide(it.type)) {
            gameState = "TRANSFORM_FREEZE";
            transformTimer = 500;
            transformIsDamage = false;
          }
        } else {
          if (powerType !== it.type) {
            reservedItem = powerType;
            powerType = it.type;
            playSFX("powerup");
            floatingTexts.push({ text: "POWER SWAP!", x: characterX - 40, y: characterY - 55, vy: -1.5, life: 60 });
            triggerFirstTimeItemGuide(it.type);
          } else {
            reservedItem = it.type;
            playSFX("coin");
            floatingTexts.push({ text: "ITEM STORED!", x: characterX - 40, y: characterY - 55, vy: -1.5, life: 60 });
          }
        }
      }
      continue;
    }

    if (it.y > levelMap.length * TILE_SIZE + 100) {
      items.splice(i, 1);
    }
  }
}

function updateAndDrawFloatingTexts() {
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    let ft = floatingTexts[i];
    ft.y += ft.vy;
    ft.life--;

    push();
    if (ft.isOneUp) {
      fill("#4CD137");
      stroke(0);
      strokeWeight(5);
      textSize(30);
      textStyle(BOLD);
    } else {
      fill("#FFD700");
      stroke(0);
      strokeWeight(4);
      textSize(24);
      textStyle(NORMAL);
    }
    textAlign(LEFT, CENTER);
    text(ft.text, ft.x, ft.y);
    pop();

    if (ft.life <= 0) {
      floatingTexts.splice(i, 1);
    }
  }
}

function updateAndDrawCoins() {
  for (let i = coins.length - 1; i >= 0; i--) {
    let c = coins[i];
    c.y += c.vy; 
    c.vy += 0.6; 
    c.life--;

    fill("#FFD700");
    stroke("#B8860B");
    strokeWeight(2);
    ellipse(c.x, c.y, 16, 22);
    noStroke();

    if (c.life <= 0) {
      coins.splice(i, 1);
    }
  }
}

function checkCollectOpenCoins(cx_w, cy_h) {
  let startCol = floor((characterX - cx_w / 2) / TILE_SIZE);
  let endCol   = floor((characterX + cx_w / 2) / TILE_SIZE);
  let startRow = floor((characterY - cy_h / 2) / TILE_SIZE);
  let endRow   = floor((characterY + cy_h / 2) / TILE_SIZE);

  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      if (r >= 0 && r < levelMap.length && c >= 0 && c < levelMap[0].length) {
        if (levelMap[r][c] === 'O') {
          levelMap[r][c] = ' ';
          addCoinAndScore(c * TILE_SIZE + TILE_SIZE / 2, r * TILE_SIZE + TILE_SIZE / 2);
        }
      }
    }
  }
}
