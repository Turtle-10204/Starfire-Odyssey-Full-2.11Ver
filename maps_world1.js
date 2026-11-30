// =====================================================================
// maps_world1.js — 世界 1 的關卡地圖字串與 loadLevelMap。（世界 2 地圖在 world_maps.js）
// =====================================================================

let LEVEL_ENEMIES = {};
const MAP_1_1 = [
  "                                                                                                                                                                      Z                                             ",
  "                                                                                                                                                                    OO  OO                                          ",
  "                                                                                                                Z                                                  O      O                OOOO                     ",
  "                                                                                                       OOOOOOOOO                                                  OGGGGGGGGO OOOO    OO   O    O                    ",
  "                                                                                                       BBBBBBBBBB*                                               OGG      GGO    OOOO  OOO      O                   ",
  "                                                                                               OOOOO                                                            OGG        GG    BBBB  BBB       |                  ",
  "                                                                                               BBBBB                                                           OGG          GG                   F                  ",
  "           ???                                                                                                                                                OGG    ??M?    GG                  F                  ",
  "                                                      ??       OOOO                       OOOO            OOO    BB                                          OGGG            GGG                 F                  ",
  "          OOOOO           OO                                  OP   O                      BBBB           O   O                                   OOO         GGG              GGG                F        CCC       ",
  "          BBMBB           PP                   OO            OPP    O    ?M?  PP                        O     O                                 O   O    OO  GG    ????????    GG                F       CCCCC      ",
  "                    OO    PP    OO            OOOO   BBBB   OPPP    PO        PP       PP               P     P  BBBB                          OP   PO   ??  G                  G                F       CCCCC      ",
  "                    PP    PP    PP           OPOOPO        OPPPP    PPO       PP       PP               P     P                               OPP   PPO     O                                    F       CCCCC      ",
  "                    PP    PP    PP           PPOOPP       OPPPPP    PPPO      PP       PP               P     P                               PPP   PPP     O    G         G                     S       CCCCC      ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG  GGGGGGGGGGGGGGG====GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG  G           GG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG  G       Z   GG    GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG     OOOOO    G    GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG     BBBBBBB      GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG                 GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGG  G             GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  "
];
LEVEL_ENEMIES["1-1"] = [
  {
    "type": "goomba",
    "col": 24,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 30,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 53,
    "row": 20
  },
  {
    "type": "goomba",
    "col": 58,
    "row": 20
  },
  {
    "type": "koopa",
    "col": 81,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 84,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 94,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 96,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 98,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 100,
    "row": 13
  },
  {
    "type": "koopa",
    "col": 103,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 118,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 121,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 125,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 128,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 131,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 134,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 137,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 140,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 164,
    "row": 13
  },
  {
    "type": "goomba",
    "col": 168,
    "row": 13
  }
];


const MAP_1_2_INTRO = [
  "                              ",
  "                              ",
  "                              ",
  "                              ",
  "                              ",
  "                              ",
  "                              ",
  "                              ",
  "                    PP        ",
  "                    PP        ",
  "                    PP        ",
  "                  HHPP        ",
  "                  HHPP        ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGG"
];

const MAP_1_2 = [
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                          SSSSSS                                                    ",
  "                                                                                                                                                                                                                    ",
  "                  Z                                                                                                                                         Z                                                       ",
  "                    OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO  OOOOOOOOOOOOOOOOOO                                    ",
  "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB                                    ",
  "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                        OO                          ",
  "                                                                                                                                                                                        II                          ",
  "                                                                                                                         OOOO                                                                    |                  ",
  "                                                                                                                        OP  OO                                                         OOO       F                  ",
  "               OOO                                                                                                     OPP   O       GGG                 =======                       III       F                  ",
  "                        OOOO                                                                                          OPPP   O      G   G                                                        F                  ",
  "           OO           B?MB                                    ?*?                                                  OPPPP   OO    G     G                                            OOOO       F                  ",
  "           BB       OOO      OOO                                                                                    OPPPPP    O   G       G          ????       ????                  IIII       F        CCC       ",
  "                    BBB      BBB                            ???     ???                                            OPPPPPP    O   G       GG               ?M?                                   F       CCCCC      ",
  "         P    P                                    P   P                    P   P                                 OPPPPPPP    O  G         G                                         OOOOO       F       CCCCC      ",
  "         P    P                                   PP   PP                  PP   PP                               OPPPPPPPP    OO     Z                                               IIIII       F       CCCCC      ",
  "         P    P                                  PPP   PPP                PPP   PPP                             OPPPPPPPPP     OO                   P               P                            S       CCCCC      ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG"
];
LEVEL_ENEMIES["1-2"] = [
  {
    "type": "koopa",
    "col": 25,
    "row": 25
  },
  {
    "type": "koopa",
    "col": 37,
    "row": 25
  },
  {
    "type": "koopa",
    "col": 18,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 60,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 71,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 85,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 89,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 92,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 94,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 96,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 98,
    "row": 25
  },
  {
    "type": "goomba",
    "col": 100,
    "row": 25
  },
  {
    "type": "koopa",
    "col": 103,
    "row": 25
  },
  {
    "type": "koopa",
    "col": 151,
    "row": 25
  },
  {
    "type": "koopa",
    "col": 156,
    "row": 25
  },
  {
    "type": "koopa",
    "col": 162,
    "row": 25
  }
];


const MAP_1_3 = [
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                 |                  ",
  "                         OOO                                                         ?                                                                                                           F                  ",
  "                                          TTTTT                                                                                                                                TTTTTT            F                  ",
  "                        TTTT                                                      BBBBBBB                                     TTTTT                                                              F                  ",
  "                                                                                                                                                                     TTTT                        F                  ",
  "            B?MB                  TTTTT               TTTTTTT                                            TTTTTT                                           SS                                     F        CCC       ",
  "                                                                               BBBBBBBBBBBBB                                                             SSS                                     F       CCCCC      ",
  "                                                                                                                                                        SSSS                                     F       CCCCC      ",
  "                                                                                                   TTTT                                                SSSSS                                     F       CCCCC      ",
  "                                                                               TTTTTTTTTTTTT                                                          SSSSSS                                     S       CCCCC      ",
  "GGGGGGGGGGGGGGGGGG                                                                                                                               GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "GGGGGGGGGGGGGGGGGG                                                                                                                               GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG"
];

const MAP_1_4 = [
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "G                                                                                                                                                                                                                  G",
  "G                                                                                                                                                                                                                  G",
  "G                                                                                                                                                                                                                  G",
  "G                                                                                                                                                                                                                  G",
  "                OOO                                 BBBBBBBBBBB                                                                                                                                                    G",
  "G                     ?                             B         B                                                                                                                                                    G",
  "G                                                   B   ?M?   B                                                                                 BBBBBBBB                                                           G",
  "G         B?MB                                      B         B                                                                                 B      B                                                           G",
  "G                                                   BBBBBBBBBBB                                     GGGGGGGGGG                                  B   I  B                                       A                   G",
  "G                                                                              GGG                  G        G                                                                                 S                   G",
  "G                        S                                                                          G        G                                                         DDDDDDDDDDDDDDDDDDDDDDDDD     CCCCCCCC      G",
  "G                       SS                                              E                           G        G                                                         G                       G     C      C      G",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGG",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGLLLLLLLLLLLLLLLLLLLLLLLGGGGGGGGGGGGGGGGGGG"
];

let levelMap = [];

let flagCol = -1; 

let nextPowerCycle = 0;

function loadLevelMap(sourceMap, secretOverlayMap = null) {
  flagDropY = 0;
  levelMap = [];
  secretWallMap = [];
  flagCol = -1;
  bridgeTiles = [];
  for (let r = 0; r < sourceMap.length; r++) {
    let rowArr = sourceMap[r].split('');
    let overlayStr = (Array.isArray(secretOverlayMap) && typeof secretOverlayMap[r] === "string") ? secretOverlayMap[r] : "";
    let secretRow = Array(rowArr.length).fill(' ');

    for (let c = 0; c < rowArr.length; c++) {
      // 支援雙圖層傳入前景假牆字串
      if (overlayStr[c] === 'X') {
        secretRow[c] = 'X';
      }
      // 同時相容單層地圖直接寫 'X'：自動抽離到前景假牆圖層，底層維持可通行空白
      if (rowArr[c] === 'X') {
        secretRow[c] = 'X';
        rowArr[c] = ' ';
      }
      if (rowArr[c] === '|' || rowArr[c] === 'F') {
        flagCol = c;
      }
      if (rowArr[c] === 'D') {
        bridgeTiles.push({ r: r, c: c });
      }
    }
    levelMap.push(rowArr);
    secretWallMap.push(secretRow);
  }
  bridgeTiles.sort((a, b) => b.c - a.c);
}

const SECRET_1_1 = [
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                    XXXXXX                                          ",
  "                                                                                                                                                                   XXXXXXXX                                         ",
  "                                                                                                                                                                  XXXXXXXXXX                                        ",
  "                                                                                                                                                                 XXXXXXXXXXXX                                       ",
  "                                                                                                                                                                 XXXXXXXXXXXX                                       ",
  "                                                                                                                                                                XXXXXXXXXXXXXX                                      ",
  "                                                                                                                                                               XXXXXXXXXXXXXXXX                                     ",
  "                                                                                                                                                              XXXXXXXXXXXXXXXXXX                                    ",
  "                                                                                                                                                             XXXXXXXXXXXXXXXXXXXX                                   ",
  "                                                                                                                                                             XXXXXXXXXXXXXXXXXXXX                                   ",
  "                                               XX               XXXX                                                                                                                                                ",
  "                                               XX XXXXXXXXXXX  XXXXX                                                                                                                                                ",
  "                                               XX XXXXXXXXXXX  XXXX                                                                                                                                                 ",
  "                                               XXXXXXXXXXXXXX XXXX                                                                                                                                                  ",
  "                                               XXXXXXXXXXXXXXXXXX                                                                                                                                                   ",
  "                                               XXXXXXXXXXXXXXXXX                                                                                                                                                    ",
  "                                               XX XXXXXXXXXXXXX                                                                                                                                                     ",
  "                                                                                                                                                                                                                    "
];

const SECRET_1_2 = [
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                          XXXXXX                                                    ",
  "                                                                                                                                                          XXXXXX                                                    ",
  "                                                                                                                                                          XXXXXX                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                     XXX                                                                            ",
  "                                                                                                                                    XXXXX                                                                           ",
  "                                                                                                                                   XXXXXXX                                                                          ",
  "                                                                                                                                   XXXXXXX                                                                          ",
  "                                                                                                                                  XXXXXXXXX                                                                         ",
  "                                                                                                                                 XXXXXXXXXXX                                                                        ",
  "                                                                                                                                 XXXXXXXXXXX                                                                        ",
  "                                                                                                                                                                                                                    ",
  "                                                                                                                                                                                                                    "
];
