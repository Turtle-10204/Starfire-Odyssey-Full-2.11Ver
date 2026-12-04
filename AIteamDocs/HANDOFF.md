# HANDOFF 補寫與狀態修正（2026-12-04，Claude）

**用途**：把漏記的交接紀錄補上，並修正過期的狀態。請把第二節貼到 HackMD 的「交接紀錄」最上面，再依第三節逐條修改舊紀錄。

**資料來源與限制**
-   根據 GitHub `main` 的 git 紀錄與程式差異，由 Claude 靜態分析寫成，**不是原實作者寫的**。「修改者」與「實測結果」我無法得知，標為待填。
-   HackMD 原文我只讀到工具整理的摘要，不是全文。如果某筆在原文其實已經有紀錄，請略過那一筆。
-   12/03 有幾筆 commit 互相覆蓋（例如先刪掉 `LEVEL_FIREBARS` 又加回來），下面寫的是**最後淨結果**，不是逐筆過程。

---

## 一、目前基準

-   **最新 commit：`2e14204`（12/03 23:31，已在 GitHub `main`）**。HANDOFF 原本寫「最新為 `808fbf4`、`2e14204` 未上傳」，已過期。
-   檔案鎖：目前無人佔用。

---

## 二、補寫的交接紀錄（由新到舊，貼到最上面）

### 2026-12-04 --- Claude --- 12/03 版靜態審查與自動化測試（未改程式）

-   基準：`2e14204`
-   改動檔案：無（只做審查與測試）
-   做了什麼：
    -   以載入順序合併全部 20 個 js 檔做靜態掃描：沒有拼錯或未定義的變數、沒有重複宣告。
    -   在無頭瀏覽器實際執行遊戲：1-1～1-4、2-1～2-5、2-1 秘室共 10 個場景，每關讓角色跑跳數秒，**沒有任何執行期錯誤**。
    -   地圖編輯器 V3.6：匯入遊戲的 `world_maps.js`，7 個場景逐一「合併匯出」，再與原檔逐欄比對：**磚塊、敵人、移動平台全部相同**（無損）。編輯器會自動補上起點欄位，實測只影響開場高度，落地位置相同。
    -   實測跳躍：大小隻都約 6 格高、走路跳水平約 6.3 格（無頭瀏覽器量測，實機可能略有差異）。
-   發現的問題（尚未修）：
    1.  **2-1 背景沒跟上新地圖**：2-1 已是 28 列，但 `world2_atmosphere.js` 的金字塔、棕櫚樹、石門底座寫死在 y=520（15 列時代的地面），也沒有跟著垂直鏡頭。實際地面在第 15、25 欄為第 20 列，第 118、126 欄為第 10 列，棕櫚樹會浮空或埋入地下。
    2.  **編輯器跳躍輔助線偏低**：框只畫 4.5 格（大隻）／3.5 格（小隻），實際約 6 格，且大小隻相同。
-   實測：靜態掃描＋無頭瀏覽器自動化測試；**沒有測音效、手機操作、遊玩手感**；測試時直接跳過開場畫面，開場流程未驗證。
-   給下一位：下一個任務是修第 1 項（Claude 實作，GPT 審查）。

### 2026-12-03 --- 修改者待填 --- 星幣跨房間同步、流沙行為調整、2-1 與秘室改用編輯器資料（9 筆 commit）

-   基準：`808fbf4` → 結果：`2e14204`（`23b5cb5`、`2ab928a`、`ebb98c5`、`1da3729`、`c99ea48`、`c529d2b`、`fbd9d86`、`b17cd1f`、`2e14204`）
-   淨改動：6 個檔案，+764／−332 行
-   改動檔案與函式：
    -   `level_tiles.js`
        -   星幣：新增 `getCurrentStarCoinRoomKey`、`countStarCoinsInMapStrings`、`getStageStarCoinLayoutInfo`、`resetRunStarCoinCache`，新增全域 `runCollectedStarCoinIndices`、`_lastScannedRoomKey`；修改 `getCurrentStarCoinStageKey`、`syncStarCoinsFromLevelMap`、`updateAndDrawStarCoins`、`commitStageStarCoins`。主地圖與秘室的星幣編號接續計算，本局在秘室吃到的星幣，回主地圖後仍算已吃。
        -   `checkFlagpole`：世界 2 的紅色秘密終點旗 `H` 現在也能走一般旗桿流程（設定 `isSecretClear`、固定 10000 分、顯示「SECRET GOAL!」）。原本函式前段就有一段專門偵測 `H` 的程式，兩條路徑都會處理 `H`；第二條有 `gameState !== "PLAYING"` 的檢查，靜態看不會重複觸發。
        -   `drawMovingPlatforms`：先畫移動軌道（虛線＋端點），再畫平台；支援 `waypoints` 與垂直範圍 `minY/maxY`。
        -   新增 `drawWorld2SandstoneTile`（世界 2 砂岩磚紋理）；修改 `drawMap`、`drawSecretBgLayer`、`drawSecretWallLayer`。
    -   `sketch.js` `updatePlayerPhysicsAndInput`：
        -   **流沙行為修正（總製作人已確認為刻意修改）**：
            -   原因：舊版只要按住跳躍鍵，每一幀都直接把角色往上搬 12 像素，沒有經過碰撞檢查，電腦版連按空白鍵會變成無限跳躍並穿牆卡住。
            -   現在改由按下跳躍鍵時觸發一次（`triggerJumpAction` 內的流沙「掙扎小跳」），不會再每幀觸發。
            -   下沉速度上限 0.42 → 0.65。
            -   移除「流沙！連跳脫困」提示文字，與特殊流沙統一。
            -   時光沙漏狀態只能站在流沙**最上層表面**，垂直流沙柱與按住 ↓ 時會下沉。
        -   仙人掌柱 `K`：腳底那一格也會判定；受傷後向上彈開，避免無敵結束後卡在刺上連續扣血。
    -   `level_flow.js`：`startLevel`、`exitToWorldMapRestoreEntry` 開頭呼叫 `resetRunStarCoinCache()`；世界 1 讀取 `LEVEL_PLATFORMS` 時補上 `dx: 0` 與 `_heightAdjustedForExpandedMap` 標記。
    -   `maps_world1.js`：`loadLevelMap` 在世界 2 把 `H` 當成旗桿欄；1-4 刪除 2 支與其他火棒重疊的火棒（原本 `cx` 1540 與 4100），只影響火球顆數，不影響遊戲進程（總製作人已確認）。
    -   `ui_hud.js` `drawNSMBHUD`：星幣狀態列改為主地圖＋秘室共用同步顯示。
    -   `world_maps.js`：**2-1 主關卡與 2-1 秘室改由編輯器資料接管**（新增 `__EDITOR_LEVEL_2_1`、`__EDITOR_CUSTOM_SUB_2_1`）。2-1：245×28、起點（第 2 欄、第 17 列）、假牆 193 格、敵人 13、平台 1、檢查點第 122 欄。秘室：135×22、起點（第 4 欄、第 3 列）、敵人 10、平台 0。原本的建關程式碼仍留在檔案裡，但這兩關不會再執行。
-   已上傳 GitHub：是（`2e14204`）
-   實測：待填
-   給下一位：
    -   2-1 與秘室之後**只能用編輯器改**，不要再改 `buildWorld2Level` 裡的舊程式碼（改了也不會生效）。
    -   commit 訊息是 GitHub 自動產生的（例如「Update print statement from 'Hello' to 'Goodbye'」實際是 `level_tiles.js` 改了 600 多行），追查時請以本紀錄為準。

### 2026-11-27～28 --- 修改者待填 --- 秘室專屬檢查點、垂直鏡頭、自訂出生點（7 筆 commit）

-   基準：`787af6a` → 結果：`ba6997a`（`495a024`、`4f5cf38`、`2bf5eba`、`0e33042`、`4eb6b75`、`be9448b`、`ba6997a`）
-   改動檔案與函式：
    -   `level_flow.js`：新增 `enterSubSecret`（進入秘室共用函式，首次進入與重生都用它）、`resetAllCheckpoints`、`getDefaultMapSpawnY`；新增 `window.subSecretCheckpointState`（秘室檢查點與主關卡分開存）；讀取地圖資料的 `spawnCol/spawnRow` 作為出生點；修改 `startLevel`、`exitToWorldMapRestoreEntry`。
    -   `sketch.js`：新增 `updateCameraPosition` 與全域 `cameraY`（**垂直鏡頭**，支援高於 15 列的地圖）；移除 `pipeFadeAlpha`；修改 `draw`、`updatePlayerPhysicsAndInput`。
    -   `level_tiles.js`：修改 `checkEnterPipe`、`checkFlagpole`（碰到秘室的 `R` 寫入秘室檢查點）、`drawPipesOnly`、`drawMap`（城堡材質選擇）。
    -   `ui_worldmap.js` `enterSelectedMapNode`：進入關卡時重設檢查點。
-   對應任務單：《任務單_秘室專屬檢查點》，並完成垂直鏡頭。
-   已上傳 GitHub：是
-   實測：待填（Claude 12/04 自動化測試已涵蓋秘室載入，無錯誤；**秘室內死亡重生沒有測**）

### 2026-11-26 --- 修改者待填 --- 2-1 秘室美術收尾（8 筆 commit）

-   基準：`521773c` → 結果：`787af6a`（`6d40983`、`2567642`、`2bebd48`、`69b66ca`、`04d2c69`、`7c9ecac`、`cdbe70b`、`787af6a`）
-   改動檔案與函式：
    -   `sketch.js`：新增 `applySkyBackground`（天空顏色判斷合併成一個函式，秘室有自己的深色）；修改 `draw`、`drawDeathAnimation`、`updatePlayerPhysicsAndInput`。
    -   `assets.js` `buildTexturePack`：新增世界 2 砂岩城堡材質（`CASTLE_SAND_TOP/WALL/DOOR`）。
    -   `level_tiles.js` `drawMap`：世界 2 城堡改用砂岩材質等。
    -   `world2_atmosphere.js`：背景與秘室美術（+109 行）。
    -   `world2_sandworm.js` `updateSandwormBoss`（+18 行）。
    -   `world_maps.js` `buildWorld2SubSecretMap`：秘室地圖重寫。
-   對應任務單：《任務單_2-1秘室美術收尾》（任務 0 清除殘留平台、任務 1 天空顏色、任務 4 砂岩城堡等）。
-   已上傳 GitHub：是
-   實測：待填

---

## 三、舊紀錄的狀態修正清單

「實際」欄的 commit 是該功能第一次出現在 `main` 的位置（`git log` 查得）。**「已在 main」只代表程式已上傳，不代表已實機測試**，實測欄請總製作人依實際情況填。

| 舊紀錄 | HANDOFF 目前寫 | 實際 |
|---|---|---|
| 版本基準 | 最新 `808fbf4`，`2e14204` 未上傳 | 最新是 `2e14204`，已上傳 |
| 12-01 Gemini 火棒／Boss 筆刷 | 待驗證 1-4 與編輯器匯入匯出 | 已上傳（`5b1b800`～`808fbf4`）。編輯器匯入匯出 Claude 12/04 已驗證世界 2 無損；**1-4 火棒仍待實機**（12/03 刪除的 2 支是重疊火棒，屬正常） |
| 11-30 Gemini 城堡門洞、1-3 平台高度、`LEVEL_PLATFORMS` 雙向讀寫 | 否／未測 | 已上傳（`a3e084e` 11-30、`0e72c90` 11-30、`23b5cb5` 12-03） |
| 11-29 Gemini 星星大金幣 `Z`、未通關回溯、洞窟藍磚 | 否／部分已測 | 已上傳（`ac7b78c` 11-29），12/03 又擴充成跨房間同步 |
| 11-29 Gemini 假牆 `X` 系列、三層密室 | 否／均未測 | 已上傳（`ac7b78c` 11-29 起） |
| 11-25 Gemini 2-1 主關卡、秘室美術、遺漏補齊 | 否／待驗收 | 已上傳（`bba0996`、`521773c` 11-25，`cdbe70b` 11-26）；**2-1 背景已不符合 12/03 的新地圖**（見 12-04 紀錄） |
| 11-24 DeepSeek 死亡與變身動畫補畫單向平台 | 否／未測 | 已上傳（`4a83cd6`） |
| 待辦：編輯器 V3.5 需要遊戲端支援動態高度、垂直鏡頭、`spawnCol`、秘室檢查點 | 待辦 | 遊戲端都已實作（11-27～28） |
| 待辦：用合併覆蓋檔實測 2-1～2-5、秘室、補給室 | 待辦 | Claude 12/04 已做自動化匯入匯出比對（無損）；**仍需實機遊玩** |

---

## 四、之後上傳的建議

-   **commit 訊息請寫一句真正的說明**，例如「修正 2-1 背景高度」，不要用 GitHub 自動產生的訊息。HANDOFF 靠 commit 代號追查，訊息錯了很難找。
-   一次任務盡量一次上傳，或在 HANDOFF 寫清楚「這個任務涵蓋哪幾個 commit」。
