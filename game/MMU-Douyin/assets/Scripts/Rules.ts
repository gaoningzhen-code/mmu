// @ts-nocheck
// Generated from engine/ and data/. Run node scripts/build-cocos-engine.mjs to refresh.
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// data/maps.json
var maps_default = [
  {
    id: "map_1",
    name: "\u8352\u91CE\u5E73\u539F",
    requiredLevel: 1,
    monsterIds: [
      "map_1_mob_1",
      "map_1_mob_2",
      "map_1_mob_3",
      "map_1_mob_4",
      "map_1_mob_5",
      "map_1_mob_6"
    ],
    bossId: "map_1_boss",
    equipmentIds: [
      "map_1_weapon",
      "map_1_helmet",
      "map_1_armor",
      "map_1_pants",
      "map_1_boots"
    ],
    secondsPerKill: 6
  },
  {
    id: "map_2",
    name: "\u5E7D\u5F71\u68EE\u6797",
    requiredLevel: 40,
    monsterIds: [
      "map_2_mob_1",
      "map_2_mob_2",
      "map_2_mob_3",
      "map_2_mob_4",
      "map_2_mob_5",
      "map_2_mob_6"
    ],
    bossId: "map_2_boss",
    equipmentIds: [
      "map_2_weapon",
      "map_2_helmet",
      "map_2_armor",
      "map_2_pants",
      "map_2_boots"
    ],
    secondsPerKill: 6
  },
  {
    id: "map_3",
    name: "\u5BD2\u971C\u51B0\u539F",
    requiredLevel: 85,
    monsterIds: [
      "map_3_mob_1",
      "map_3_mob_2",
      "map_3_mob_3",
      "map_3_mob_4",
      "map_3_mob_5",
      "map_3_mob_6"
    ],
    bossId: "map_3_boss",
    equipmentIds: [
      "map_3_weapon",
      "map_3_helmet",
      "map_3_armor",
      "map_3_pants",
      "map_3_boots"
    ],
    secondsPerKill: 6
  },
  {
    id: "map_4",
    name: "\u7194\u5CA9\u5730\u72F1",
    requiredLevel: 130,
    monsterIds: [
      "map_4_mob_1",
      "map_4_mob_2",
      "map_4_mob_3",
      "map_4_mob_4",
      "map_4_mob_5",
      "map_4_mob_6"
    ],
    bossId: "map_4_boss",
    equipmentIds: [
      "map_4_weapon",
      "map_4_helmet",
      "map_4_armor",
      "map_4_pants",
      "map_4_boots"
    ],
    secondsPerKill: 6
  },
  {
    id: "map_5",
    name: "\u6DF7\u6C8C\u6DF1\u6E0A",
    requiredLevel: 180,
    monsterIds: [
      "map_5_mob_1",
      "map_5_mob_2",
      "map_5_mob_3",
      "map_5_mob_4",
      "map_5_mob_5",
      "map_5_mob_6"
    ],
    bossId: "map_5_boss",
    equipmentIds: [
      "map_5_weapon",
      "map_5_helmet",
      "map_5_armor",
      "map_5_pants",
      "map_5_boots"
    ],
    secondsPerKill: 6
  }
];

// data/monsters.json
var monsters_default = [
  {
    id: "map_1_mob_1",
    name: "\u6E38\u8361\u7360\u517D\xB7\u8352\u91CE\u5E73\u539F",
    kind: "normal",
    level: 1,
    hp: 25,
    attack: 4,
    defense: 0,
    exp: 20,
    gold: 8,
    dropTableId: "map_1_mob_1"
  },
  {
    id: "map_1_mob_2",
    name: "\u88C2\u722A\u730E\u624B\xB7\u8352\u91CE\u5E73\u539F",
    kind: "normal",
    level: 2,
    hp: 25,
    attack: 4,
    defense: 0,
    exp: 20,
    gold: 8,
    dropTableId: "map_1_mob_2"
  },
  {
    id: "map_1_mob_3",
    name: "\u5CA9\u58F3\u54E8\u5175\xB7\u8352\u91CE\u5E73\u539F",
    kind: "normal",
    level: 3,
    hp: 25,
    attack: 4,
    defense: 0,
    exp: 20,
    gold: 8,
    dropTableId: "map_1_mob_3"
  },
  {
    id: "map_1_mob_4",
    name: "\u9EEF\u5F71\u884C\u8005\xB7\u8352\u91CE\u5E73\u539F",
    kind: "normal",
    level: 4,
    hp: 25,
    attack: 4,
    defense: 0,
    exp: 20,
    gold: 8,
    dropTableId: "map_1_mob_4"
  },
  {
    id: "map_1_mob_5",
    name: "\u8352\u606F\u672F\u58EB\xB7\u8352\u91CE\u5E73\u539F",
    kind: "normal",
    level: 5,
    hp: 25,
    attack: 4,
    defense: 0,
    exp: 20,
    gold: 8,
    dropTableId: "map_1_mob_5"
  },
  {
    id: "map_1_mob_6",
    name: "\u8D64\u7EB9\u7EDF\u9886\xB7\u8352\u91CE\u5E73\u539F",
    kind: "elite",
    level: 6,
    hp: 75,
    attack: 4,
    defense: 0,
    exp: 60,
    gold: 24,
    dropTableId: "map_1_mob_6"
  },
  {
    id: "map_1_boss",
    name: "\u8352\u539F\u88C2\u810A",
    kind: "boss",
    level: 16,
    hp: 500,
    attack: 12,
    defense: 5,
    exp: 400,
    gold: 160,
    dropTableId: "map_1_boss"
  },
  {
    id: "map_2_mob_1",
    name: "\u6E38\u8361\u7360\u517D\xB7\u5E7D\u5F71\u68EE\u6797",
    kind: "normal",
    level: 40,
    hp: 125,
    attack: 16,
    defense: 5,
    exp: 38,
    gold: 20,
    dropTableId: "map_2_mob_1"
  },
  {
    id: "map_2_mob_2",
    name: "\u88C2\u722A\u730E\u624B\xB7\u5E7D\u5F71\u68EE\u6797",
    kind: "normal",
    level: 41,
    hp: 125,
    attack: 16,
    defense: 5,
    exp: 38,
    gold: 20,
    dropTableId: "map_2_mob_2"
  },
  {
    id: "map_2_mob_3",
    name: "\u5CA9\u58F3\u54E8\u5175\xB7\u5E7D\u5F71\u68EE\u6797",
    kind: "normal",
    level: 42,
    hp: 125,
    attack: 16,
    defense: 5,
    exp: 38,
    gold: 20,
    dropTableId: "map_2_mob_3"
  },
  {
    id: "map_2_mob_4",
    name: "\u9EEF\u5F71\u884C\u8005\xB7\u5E7D\u5F71\u68EE\u6797",
    kind: "normal",
    level: 43,
    hp: 125,
    attack: 16,
    defense: 5,
    exp: 38,
    gold: 20,
    dropTableId: "map_2_mob_4"
  },
  {
    id: "map_2_mob_5",
    name: "\u8352\u606F\u672F\u58EB\xB7\u5E7D\u5F71\u68EE\u6797",
    kind: "normal",
    level: 44,
    hp: 125,
    attack: 16,
    defense: 5,
    exp: 38,
    gold: 20,
    dropTableId: "map_2_mob_5"
  },
  {
    id: "map_2_mob_6",
    name: "\u8D64\u7EB9\u7EDF\u9886\xB7\u5E7D\u5F71\u68EE\u6797",
    kind: "elite",
    level: 45,
    hp: 375,
    attack: 16,
    defense: 5,
    exp: 114,
    gold: 60,
    dropTableId: "map_2_mob_6"
  },
  {
    id: "map_2_boss",
    name: "\u5E7D\u6728\u9B47\u738B",
    kind: "boss",
    level: 55,
    hp: 2500,
    attack: 37,
    defense: 15,
    exp: 760,
    gold: 400,
    dropTableId: "map_2_boss"
  },
  {
    id: "map_3_mob_1",
    name: "\u6E38\u8361\u7360\u517D\xB7\u5BD2\u971C\u51B0\u539F",
    kind: "normal",
    level: 85,
    hp: 225,
    attack: 28,
    defense: 10,
    exp: 65,
    gold: 32,
    dropTableId: "map_3_mob_1"
  },
  {
    id: "map_3_mob_2",
    name: "\u88C2\u722A\u730E\u624B\xB7\u5BD2\u971C\u51B0\u539F",
    kind: "normal",
    level: 86,
    hp: 225,
    attack: 28,
    defense: 10,
    exp: 65,
    gold: 32,
    dropTableId: "map_3_mob_2"
  },
  {
    id: "map_3_mob_3",
    name: "\u5CA9\u58F3\u54E8\u5175\xB7\u5BD2\u971C\u51B0\u539F",
    kind: "normal",
    level: 87,
    hp: 225,
    attack: 28,
    defense: 10,
    exp: 65,
    gold: 32,
    dropTableId: "map_3_mob_3"
  },
  {
    id: "map_3_mob_4",
    name: "\u9EEF\u5F71\u884C\u8005\xB7\u5BD2\u971C\u51B0\u539F",
    kind: "normal",
    level: 88,
    hp: 225,
    attack: 28,
    defense: 10,
    exp: 65,
    gold: 32,
    dropTableId: "map_3_mob_4"
  },
  {
    id: "map_3_mob_5",
    name: "\u8352\u606F\u672F\u58EB\xB7\u5BD2\u971C\u51B0\u539F",
    kind: "normal",
    level: 89,
    hp: 225,
    attack: 28,
    defense: 10,
    exp: 65,
    gold: 32,
    dropTableId: "map_3_mob_5"
  },
  {
    id: "map_3_mob_6",
    name: "\u8D64\u7EB9\u7EDF\u9886\xB7\u5BD2\u971C\u51B0\u539F",
    kind: "elite",
    level: 90,
    hp: 675,
    attack: 28,
    defense: 10,
    exp: 195,
    gold: 96,
    dropTableId: "map_3_mob_6"
  },
  {
    id: "map_3_boss",
    name: "\u971C\u606F\u5DE8\u7075",
    kind: "boss",
    level: 100,
    hp: 4500,
    attack: 62,
    defense: 25,
    exp: 1300,
    gold: 640,
    dropTableId: "map_3_boss"
  },
  {
    id: "map_4_mob_1",
    name: "\u6E38\u8361\u7360\u517D\xB7\u7194\u5CA9\u5730\u72F1",
    kind: "normal",
    level: 130,
    hp: 325,
    attack: 40,
    defense: 15,
    exp: 100,
    gold: 44,
    dropTableId: "map_4_mob_1"
  },
  {
    id: "map_4_mob_2",
    name: "\u88C2\u722A\u730E\u624B\xB7\u7194\u5CA9\u5730\u72F1",
    kind: "normal",
    level: 131,
    hp: 325,
    attack: 40,
    defense: 15,
    exp: 100,
    gold: 44,
    dropTableId: "map_4_mob_2"
  },
  {
    id: "map_4_mob_3",
    name: "\u5CA9\u58F3\u54E8\u5175\xB7\u7194\u5CA9\u5730\u72F1",
    kind: "normal",
    level: 132,
    hp: 325,
    attack: 40,
    defense: 15,
    exp: 100,
    gold: 44,
    dropTableId: "map_4_mob_3"
  },
  {
    id: "map_4_mob_4",
    name: "\u9EEF\u5F71\u884C\u8005\xB7\u7194\u5CA9\u5730\u72F1",
    kind: "normal",
    level: 133,
    hp: 325,
    attack: 40,
    defense: 15,
    exp: 100,
    gold: 44,
    dropTableId: "map_4_mob_4"
  },
  {
    id: "map_4_mob_5",
    name: "\u8352\u606F\u672F\u58EB\xB7\u7194\u5CA9\u5730\u72F1",
    kind: "normal",
    level: 134,
    hp: 325,
    attack: 40,
    defense: 15,
    exp: 100,
    gold: 44,
    dropTableId: "map_4_mob_5"
  },
  {
    id: "map_4_mob_6",
    name: "\u8D64\u7EB9\u7EDF\u9886\xB7\u7194\u5CA9\u5730\u72F1",
    kind: "elite",
    level: 135,
    hp: 975,
    attack: 40,
    defense: 15,
    exp: 300,
    gold: 132,
    dropTableId: "map_4_mob_6"
  },
  {
    id: "map_4_boss",
    name: "\u7194\u5FC3\u66B4\u541B",
    kind: "boss",
    level: 145,
    hp: 6500,
    attack: 87,
    defense: 35,
    exp: 2e3,
    gold: 880,
    dropTableId: "map_4_boss"
  },
  {
    id: "map_5_mob_1",
    name: "\u6E38\u8361\u7360\u517D\xB7\u6DF7\u6C8C\u6DF1\u6E0A",
    kind: "normal",
    level: 180,
    hp: 425,
    attack: 52,
    defense: 20,
    exp: 150,
    gold: 56,
    dropTableId: "map_5_mob_1"
  },
  {
    id: "map_5_mob_2",
    name: "\u88C2\u722A\u730E\u624B\xB7\u6DF7\u6C8C\u6DF1\u6E0A",
    kind: "normal",
    level: 181,
    hp: 425,
    attack: 52,
    defense: 20,
    exp: 150,
    gold: 56,
    dropTableId: "map_5_mob_2"
  },
  {
    id: "map_5_mob_3",
    name: "\u5CA9\u58F3\u54E8\u5175\xB7\u6DF7\u6C8C\u6DF1\u6E0A",
    kind: "normal",
    level: 182,
    hp: 425,
    attack: 52,
    defense: 20,
    exp: 150,
    gold: 56,
    dropTableId: "map_5_mob_3"
  },
  {
    id: "map_5_mob_4",
    name: "\u9EEF\u5F71\u884C\u8005\xB7\u6DF7\u6C8C\u6DF1\u6E0A",
    kind: "normal",
    level: 183,
    hp: 425,
    attack: 52,
    defense: 20,
    exp: 150,
    gold: 56,
    dropTableId: "map_5_mob_4"
  },
  {
    id: "map_5_mob_5",
    name: "\u8352\u606F\u672F\u58EB\xB7\u6DF7\u6C8C\u6DF1\u6E0A",
    kind: "normal",
    level: 184,
    hp: 425,
    attack: 52,
    defense: 20,
    exp: 150,
    gold: 56,
    dropTableId: "map_5_mob_5"
  },
  {
    id: "map_5_mob_6",
    name: "\u8D64\u7EB9\u7EDF\u9886\xB7\u6DF7\u6C8C\u6DF1\u6E0A",
    kind: "elite",
    level: 185,
    hp: 1275,
    attack: 52,
    defense: 20,
    exp: 450,
    gold: 168,
    dropTableId: "map_5_mob_6"
  },
  {
    id: "map_5_boss",
    name: "\u865A\u7A7A\u7EC7\u4E3B",
    kind: "boss",
    level: 195,
    hp: 8500,
    attack: 112,
    defense: 45,
    exp: 3e3,
    gold: 1120,
    dropTableId: "map_5_boss"
  }
];

// data/items.json
var items_default = [
  {
    id: "map_1_weapon",
    name: "\u6668\u7802\u5203",
    kind: "equipment",
    slot: "weapon",
    level: 1,
    quality: "white",
    attrs: {
      attack: 10,
      defense: 0
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_1_helmet",
    name: "\u6668\u7802\u51A0",
    kind: "equipment",
    slot: "helmet",
    level: 1,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 3
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_1_armor",
    name: "\u6668\u7802\u94E0",
    kind: "equipment",
    slot: "armor",
    level: 1,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 3
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_1_pants",
    name: "\u6668\u7802\u62A4\u817F",
    kind: "equipment",
    slot: "pants",
    level: 1,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 3
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_1_boots",
    name: "\u6668\u7802\u6218\u9774",
    kind: "equipment",
    slot: "boots",
    level: 1,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 3
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_2_weapon",
    name: "\u66AE\u6797\u5203",
    kind: "equipment",
    slot: "weapon",
    level: 40,
    quality: "white",
    attrs: {
      attack: 30,
      defense: 0
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_2_helmet",
    name: "\u66AE\u6797\u51A0",
    kind: "equipment",
    slot: "helmet",
    level: 40,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 11
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_2_armor",
    name: "\u66AE\u6797\u94E0",
    kind: "equipment",
    slot: "armor",
    level: 40,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 11
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_2_pants",
    name: "\u66AE\u6797\u62A4\u817F",
    kind: "equipment",
    slot: "pants",
    level: 40,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 11
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_2_boots",
    name: "\u66AE\u6797\u6218\u9774",
    kind: "equipment",
    slot: "boots",
    level: 40,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 11
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_3_weapon",
    name: "\u971C\u7FBD\u5203",
    kind: "equipment",
    slot: "weapon",
    level: 85,
    quality: "white",
    attrs: {
      attack: 50,
      defense: 0
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_3_helmet",
    name: "\u971C\u7FBD\u51A0",
    kind: "equipment",
    slot: "helmet",
    level: 85,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 19
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_3_armor",
    name: "\u971C\u7FBD\u94E0",
    kind: "equipment",
    slot: "armor",
    level: 85,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 19
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_3_pants",
    name: "\u971C\u7FBD\u62A4\u817F",
    kind: "equipment",
    slot: "pants",
    level: 85,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 19
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_3_boots",
    name: "\u971C\u7FBD\u6218\u9774",
    kind: "equipment",
    slot: "boots",
    level: 85,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 19
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_4_weapon",
    name: "\u8D64\u66DC\u5203",
    kind: "equipment",
    slot: "weapon",
    level: 130,
    quality: "white",
    attrs: {
      attack: 70,
      defense: 0
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_4_helmet",
    name: "\u8D64\u66DC\u51A0",
    kind: "equipment",
    slot: "helmet",
    level: 130,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 27
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_4_armor",
    name: "\u8D64\u66DC\u94E0",
    kind: "equipment",
    slot: "armor",
    level: 130,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 27
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_4_pants",
    name: "\u8D64\u66DC\u62A4\u817F",
    kind: "equipment",
    slot: "pants",
    level: 130,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 27
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_4_boots",
    name: "\u8D64\u66DC\u6218\u9774",
    kind: "equipment",
    slot: "boots",
    level: 130,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 27
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_5_weapon",
    name: "\u661F\u6E0A\u5203",
    kind: "equipment",
    slot: "weapon",
    level: 180,
    quality: "white",
    attrs: {
      attack: 90,
      defense: 0
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_5_helmet",
    name: "\u661F\u6E0A\u51A0",
    kind: "equipment",
    slot: "helmet",
    level: 180,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 35
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_5_armor",
    name: "\u661F\u6E0A\u94E0",
    kind: "equipment",
    slot: "armor",
    level: 180,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 35
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_5_pants",
    name: "\u661F\u6E0A\u62A4\u817F",
    kind: "equipment",
    slot: "pants",
    level: 180,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 35
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "map_5_boots",
    name: "\u661F\u6E0A\u6218\u9774",
    kind: "equipment",
    slot: "boots",
    level: 180,
    quality: "white",
    attrs: {
      attack: 0,
      defense: 35
    },
    affixPool: [
      "attackPercent",
      "defensePercent",
      "critChance",
      "lifeSteal"
    ]
  },
  {
    id: "starlight",
    name: "\u661F\u8F89\u77F3",
    kind: "gem",
    quality: "white",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  },
  {
    id: "dawn",
    name: "\u7834\u6653\u77F3",
    kind: "gem",
    quality: "blue",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  },
  {
    id: "evernight",
    name: "\u6C38\u591C\u77F3",
    kind: "gem",
    quality: "purple",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  },
  {
    id: "genesis",
    name: "\u521B\u4E16\u77F3",
    kind: "gem",
    quality: "gold",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  },
  {
    id: "guard",
    name: "\u661F\u76FE\u7B26",
    kind: "guard",
    quality: "purple",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  },
  {
    id: "renewal",
    name: "\u590D\u751F\u6676\u6838",
    kind: "material",
    quality: "purple",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  },
  {
    id: "fluorescent",
    name: "\u6D41\u5149\u6676\u6838",
    kind: "material",
    quality: "gold",
    level: 1,
    attrs: {
      attack: 0,
      defense: 0
    },
    affixPool: []
  }
];

// data/drops.json
var drops_default = {
  difficultyMultipliers: {
    easy: 1,
    hard: 1.5,
    hell: 2
  },
  tables: {
    map_1_mob_1: {
      mapId: "map_1",
      monsterId: "map_1_mob_1",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_1_mob_2: {
      mapId: "map_1",
      monsterId: "map_1_mob_2",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_1_mob_3: {
      mapId: "map_1",
      monsterId: "map_1_mob_3",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_1_mob_4: {
      mapId: "map_1",
      monsterId: "map_1_mob_4",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_1_mob_5: {
      mapId: "map_1",
      monsterId: "map_1_mob_5",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_1_mob_6: {
      mapId: "map_1",
      monsterId: "map_1_mob_6",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0.65
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.3
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 0.05
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_1_boss: {
      mapId: "map_1",
      monsterId: "map_1_boss",
      equipment: [
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "blue",
          probability: 0
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "purple",
          probability: 0.8
        },
        {
          itemIds: [
            "map_1_weapon",
            "map_1_helmet",
            "map_1_armor",
            "map_1_pants",
            "map_1_boots"
          ],
          quality: "gold",
          probability: 0.2
        }
      ],
      gemChance: 1,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        3,
        5
      ]
    },
    map_2_mob_1: {
      mapId: "map_2",
      monsterId: "map_2_mob_1",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_2_mob_2: {
      mapId: "map_2",
      monsterId: "map_2_mob_2",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_2_mob_3: {
      mapId: "map_2",
      monsterId: "map_2_mob_3",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_2_mob_4: {
      mapId: "map_2",
      monsterId: "map_2_mob_4",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_2_mob_5: {
      mapId: "map_2",
      monsterId: "map_2_mob_5",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_2_mob_6: {
      mapId: "map_2",
      monsterId: "map_2_mob_6",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0.65
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.3
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 0.05
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_2_boss: {
      mapId: "map_2",
      monsterId: "map_2_boss",
      equipment: [
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "blue",
          probability: 0
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "purple",
          probability: 0.8
        },
        {
          itemIds: [
            "map_2_weapon",
            "map_2_helmet",
            "map_2_armor",
            "map_2_pants",
            "map_2_boots"
          ],
          quality: "gold",
          probability: 0.2
        }
      ],
      gemChance: 1,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        3,
        5
      ]
    },
    map_3_mob_1: {
      mapId: "map_3",
      monsterId: "map_3_mob_1",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_3_mob_2: {
      mapId: "map_3",
      monsterId: "map_3_mob_2",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_3_mob_3: {
      mapId: "map_3",
      monsterId: "map_3_mob_3",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_3_mob_4: {
      mapId: "map_3",
      monsterId: "map_3_mob_4",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_3_mob_5: {
      mapId: "map_3",
      monsterId: "map_3_mob_5",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_3_mob_6: {
      mapId: "map_3",
      monsterId: "map_3_mob_6",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0.65
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.3
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 0.05
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_3_boss: {
      mapId: "map_3",
      monsterId: "map_3_boss",
      equipment: [
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "blue",
          probability: 0
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "purple",
          probability: 0.8
        },
        {
          itemIds: [
            "map_3_weapon",
            "map_3_helmet",
            "map_3_armor",
            "map_3_pants",
            "map_3_boots"
          ],
          quality: "gold",
          probability: 0.2
        }
      ],
      gemChance: 1,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        3,
        5
      ]
    },
    map_4_mob_1: {
      mapId: "map_4",
      monsterId: "map_4_mob_1",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_4_mob_2: {
      mapId: "map_4",
      monsterId: "map_4_mob_2",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_4_mob_3: {
      mapId: "map_4",
      monsterId: "map_4_mob_3",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_4_mob_4: {
      mapId: "map_4",
      monsterId: "map_4_mob_4",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_4_mob_5: {
      mapId: "map_4",
      monsterId: "map_4_mob_5",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_4_mob_6: {
      mapId: "map_4",
      monsterId: "map_4_mob_6",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0.65
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.3
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 0.05
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_4_boss: {
      mapId: "map_4",
      monsterId: "map_4_boss",
      equipment: [
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "blue",
          probability: 0
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "purple",
          probability: 0.8
        },
        {
          itemIds: [
            "map_4_weapon",
            "map_4_helmet",
            "map_4_armor",
            "map_4_pants",
            "map_4_boots"
          ],
          quality: "gold",
          probability: 0.2
        }
      ],
      gemChance: 1,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        3,
        5
      ]
    },
    map_5_mob_1: {
      mapId: "map_5",
      monsterId: "map_5_mob_1",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_5_mob_2: {
      mapId: "map_5",
      monsterId: "map_5_mob_2",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_5_mob_3: {
      mapId: "map_5",
      monsterId: "map_5_mob_3",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_5_mob_4: {
      mapId: "map_5",
      monsterId: "map_5_mob_4",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_5_mob_5: {
      mapId: "map_5",
      monsterId: "map_5_mob_5",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0.2
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0.05
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.01
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 1e-3
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_5_mob_6: {
      mapId: "map_5",
      monsterId: "map_5_mob_6",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0.65
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.3
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 0.05
        }
      ],
      gemChance: 0.32,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        1,
        1
      ]
    },
    map_5_boss: {
      mapId: "map_5",
      monsterId: "map_5_boss",
      equipment: [
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "white",
          probability: 0
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "blue",
          probability: 0
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "purple",
          probability: 0.8
        },
        {
          itemIds: [
            "map_5_weapon",
            "map_5_helmet",
            "map_5_armor",
            "map_5_pants",
            "map_5_boots"
          ],
          quality: "gold",
          probability: 0.2
        }
      ],
      gemChance: 1,
      gemIds: [
        "starlight",
        "dawn",
        "evernight",
        "genesis"
      ],
      gemCount: [
        3,
        5
      ]
    }
  }
};

// data/enhance.json
var enhance_default = {
  luckPerFailure: 2,
  luckBonusPerPoint: 0.01,
  maxLuckBonus: 0.2,
  levels: [
    {
      targetLevel: 1,
      band: "safe",
      successRate: 1,
      gemType: "starlight",
      gemCount: 1,
      failure: "none",
      destroyChance: 0
    },
    {
      targetLevel: 2,
      band: "safe",
      successRate: 1,
      gemType: "starlight",
      gemCount: 1,
      failure: "none",
      destroyChance: 0
    },
    {
      targetLevel: 3,
      band: "safe",
      successRate: 1,
      gemType: "starlight",
      gemCount: 1,
      failure: "none",
      destroyChance: 0
    },
    {
      targetLevel: 4,
      band: "safe",
      successRate: 1,
      gemType: "starlight",
      gemCount: 2,
      failure: "none",
      destroyChance: 0
    },
    {
      targetLevel: 5,
      band: "safe",
      successRate: 1,
      gemType: "starlight",
      gemCount: 2,
      failure: "none",
      destroyChance: 0
    },
    {
      targetLevel: 6,
      band: "safe",
      successRate: 1,
      gemType: "starlight",
      gemCount: 2,
      failure: "none",
      destroyChance: 0
    },
    {
      targetLevel: 7,
      band: "risk",
      successRate: 0.75,
      gemType: "dawn",
      gemCount: 2,
      failure: "downgrade",
      destroyChance: 0
    },
    {
      targetLevel: 8,
      band: "risk",
      successRate: 0.65,
      gemType: "dawn",
      gemCount: 3,
      failure: "downgrade",
      destroyChance: 0
    },
    {
      targetLevel: 9,
      band: "risk",
      successRate: 0.55,
      gemType: "dawn",
      gemCount: 4,
      failure: "downgrade",
      destroyChance: 0
    },
    {
      targetLevel: 10,
      band: "break",
      successRate: 0.5,
      gemType: "evernight",
      gemCount: 3,
      failure: "breakOrReset",
      destroyChance: 0.5
    },
    {
      targetLevel: 11,
      band: "break",
      successRate: 0.4,
      gemType: "evernight",
      gemCount: 4,
      failure: "breakOrReset",
      destroyChance: 0.5
    },
    {
      targetLevel: 12,
      band: "break",
      successRate: 0.3,
      gemType: "evernight",
      gemCount: 6,
      failure: "breakOrReset",
      destroyChance: 0.5
    },
    {
      targetLevel: 13,
      band: "extreme",
      successRate: 0.25,
      gemType: "genesis",
      gemCount: 5,
      failure: "destroy",
      destroyChance: 1
    },
    {
      targetLevel: 14,
      band: "extreme",
      successRate: 0.18,
      gemType: "genesis",
      gemCount: 7,
      failure: "destroy",
      destroyChance: 1
    },
    {
      targetLevel: 15,
      band: "extreme",
      successRate: 0.12,
      gemType: "genesis",
      gemCount: 10,
      failure: "destroy",
      destroyChance: 1
    }
  ]
};

// data/events.json
var events_default = [
  {
    id: "ash_corridor",
    name: "\u7070\u70EC\u56DE\u5ECA",
    cron: "0 */2 * * *",
    durationSeconds: 900,
    timezoneOffsetMinutes: 480,
    requiredLevel: 40,
    requiredPower: 1e3,
    waves: [
      {
        id: "ash_1",
        monsterIds: [
          "map_2_mob_1"
        ],
        dropMonsterId: "map_2_mob_6"
      },
      {
        id: "ash_2",
        monsterIds: [
          "map_2_mob_1",
          "map_2_mob_1"
        ],
        dropMonsterId: "map_2_mob_6"
      },
      {
        id: "ash_3",
        monsterIds: [
          "map_2_mob_1",
          "map_2_mob_1",
          "map_2_mob_1"
        ],
        dropMonsterId: "map_2_boss"
      }
    ],
    bossId: "map_2_boss",
    finalRewards: {
      renewal: 2,
      fluorescent: 1
    }
  },
  {
    id: "star_arena",
    name: "\u661F\u6E0A\u8BD5\u573A",
    cron: "30 */2 * * *",
    durationSeconds: 900,
    timezoneOffsetMinutes: 480,
    requiredLevel: 85,
    requiredPower: 3e3,
    waves: [
      {
        id: "star_1",
        monsterIds: [
          "map_3_mob_2"
        ],
        dropMonsterId: "map_3_mob_6"
      },
      {
        id: "star_2",
        monsterIds: [
          "map_3_mob_2",
          "map_3_mob_2"
        ],
        dropMonsterId: "map_3_mob_6"
      },
      {
        id: "star_3",
        monsterIds: [
          "map_3_mob_2",
          "map_3_mob_2",
          "map_3_mob_2"
        ],
        dropMonsterId: "map_3_boss"
      }
    ],
    bossId: "map_3_boss",
    finalRewards: {
      renewal: 4,
      fluorescent: 2
    }
  }
];

// engine/config.ts
var maps = maps_default;
var monsters = monsters_default;
var itemTemplates = items_default;
var dropsConfig = drops_default;
var enhanceConfig = enhance_default;
var eventConfigs = events_default;
function getMap(id) {
  const map = maps.find((m) => m.id === id);
  if (!map) throw new Error(`Unknown map: ${id}`);
  return map;
}
function getMonster(id) {
  const monster = monsters.find((m) => m.id === id);
  if (!monster) throw new Error(`Unknown monster: ${id}`);
  return monster;
}
function getItemTemplate(id) {
  const item = itemTemplates.find((i) => i.id === id);
  if (!item) throw new Error(`Unknown item: ${id}`);
  return item;
}

// engine/random.ts
function random(rng) {
  const n = rng();
  if (!Number.isFinite(n) || n < 0 || n >= 1) throw new RangeError("rng must return [0, 1)");
  return n;
}
function integer(rng, min, max) {
  return min + Math.floor(random(rng) * (max - min + 1));
}
function seededRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = Math.imul(state, 1664525) + 1013904223 >>> 0;
    return state / 4294967296;
  };
}
function nonNegative(value, name) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${name} must be finite and nonnegative`);
}

// engine/item.ts
var qualityWeight = { white: 0, blue: 25, purple: 100, gold: 300 };
var qualityScale = { white: 1, blue: 1.25, purple: 1.6, gold: 2 };
function createEquipment(templateId, quality = "white", rng = Math.random) {
  const t = getItemTemplate(templateId);
  if (t.kind !== "equipment" || !t.slot || !(quality in qualityWeight)) throw new Error("Invalid equipment template or quality");
  const pool = [...t.affixPool];
  const count = integer(rng, 1, quality === "gold" ? 3 : quality === "purple" ? 2 : 1);
  const affixes = [];
  for (let i = 0; i < count && pool.length; i++) {
    const stat = pool.splice(integer(rng, 0, pool.length - 1), 1)[0];
    affixes.push({ stat, value: stat === "critChance" ? 0.03 : stat === "lifeSteal" ? 0.02 : 0.05 });
  }
  return {
    kind: "equipment",
    id: templateId,
    templateId,
    name: t.name,
    quality,
    slot: t.slot,
    level: t.level,
    attrs: { attack: t.attrs.attack * qualityScale[quality], defense: t.attrs.defense * qualityScale[quality] },
    affixes,
    enhanceLevel: 0
  };
}
function stackItem(id, count = 1) {
  const t = getItemTemplate(id);
  if (t.kind === "equipment" || !Number.isSafeInteger(count) || count < 1) throw new Error("Invalid stack");
  return { kind: t.kind, id, name: t.name, quality: t.quality, level: t.level, attrs: { ...t.attrs }, count };
}
function equipmentAttributes(item) {
  const multiplier = 1 + 0.05 * item.enhanceLevel;
  return { attack: item.attrs.attack * multiplier, defense: item.attrs.defense * multiplier };
}
function equipmentPower(item) {
  const attrs = equipmentAttributes(item);
  const attackBonus = item.affixes.filter((a) => a.stat === "attackPercent").reduce((n, a) => n + a.value, 0);
  const defenseBonus = item.affixes.filter((a) => a.stat === "defensePercent").reduce((n, a) => n + a.value, 0);
  return attrs.attack * (1 + attackBonus) + attrs.defense * (1 + defenseBonus) + qualityWeight[item.quality];
}
function compareEquipment(current, candidate) {
  if (current && current.slot !== candidate.slot) throw new Error("Equipment slots must match");
  const powerDelta = equipmentPower(candidate) - (current ? equipmentPower(current) : 0);
  return {
    powerDelta,
    verdict: powerDelta > 0 ? "better" : powerDelta < 0 ? "worse" : "equal",
    better: powerDelta > 0
  };
}

// engine/player.ts
var MAX_LEVEL = 500;
var slots = ["weapon", "helmet", "armor", "pants", "boots"];
function createPlayer() {
  return {
    level: 1,
    exp: 0,
    freePoints: 0,
    stats: { strength: 10, agility: 10, vitality: 10, intelligence: 10 },
    gold: 0,
    inventory: {},
    bag: [],
    equipment: { weapon: null, helmet: null, armor: null, pants: null, boots: null },
    luck: { risk: 0, break: 0, extreme: 0 },
    dailyBoss: { day: "", attempts: 0 },
    highestMap: "map_1",
    nextItemId: 1
  };
}
function expToNextLevel(level) {
  if (!Number.isInteger(level) || level < 1 || level > MAX_LEVEL) throw new RangeError("Invalid level");
  return Math.round(120 * 1.03 ** (level - 1));
}
function gainExp(player, amount) {
  nonNegative(amount, "exp");
  const levels = [];
  if (player.level === MAX_LEVEL) return levels;
  player.exp += amount;
  while (player.level < MAX_LEVEL && player.exp >= expToNextLevel(player.level)) {
    player.exp -= expToNextLevel(player.level);
    player.level++;
    player.freePoints += 5;
    levels.push(player.level);
  }
  if (player.level === MAX_LEVEL) player.exp = 0;
  return levels;
}
function allocatePoints(player, stat, points) {
  if (!(stat in player.stats) || !Number.isSafeInteger(points) || points <= 0 || points > player.freePoints) throw new RangeError("Invalid allocation");
  player.freePoints -= points;
  player.stats[stat] += points;
}
function deriveStats(player) {
  let attack = player.stats.strength * 1.2, defense = player.stats.agility * 0.8, qualityPower = 0;
  const bonuses = { attackPercent: 0, defensePercent: 0, critChance: 0, lifeSteal: 0 };
  for (const slot of slots) {
    const eq = player.equipment[slot];
    if (!eq) continue;
    const attrs = equipmentAttributes(eq);
    attack += attrs.attack;
    defense += attrs.defense;
    qualityPower += qualityWeight[eq.quality];
    for (const a of eq.affixes) bonuses[a.stat] += a.value;
  }
  attack *= 1 + bonuses.attackPercent;
  defense *= 1 + bonuses.defensePercent;
  const maxHp = player.stats.vitality * 10 + player.level * 5;
  return {
    attack,
    defense,
    maxHp,
    attackSpeed: Math.min(2.5, player.stats.agility / 50),
    critChance: Math.min(0.5, player.stats.agility / 200 + bonuses.critChance),
    lifeSteal: Math.min(1, bonuses.lifeSteal),
    power: attack + defense + maxHp / 10 + qualityPower
  };
}
function equip(player, id) {
  const index = player.bag.findIndex((e) => e.id === id);
  const item = player.bag[index];
  if (!item || item.level > player.level) throw new Error("Equipment unavailable or level too low");
  const previous = player.equipment[item.slot];
  player.bag.splice(index, 1);
  if (previous) player.bag.push(previous);
  player.equipment[item.slot] = item;
  return previous;
}
function applyDrops(player, drops) {
  player.gold += drops.gold;
  for (const item of drops.items) {
    if (item.kind === "equipment") player.bag.push({ ...item, attrs: { ...item.attrs }, affixes: item.affixes.map((a) => ({ ...a })), id: `e${player.nextItemId++}` });
    else player.inventory[item.id] = (player.inventory[item.id] ?? 0) + item.count;
  }
  return gainExp(player, drops.exp);
}

// engine/enhance.ts
function enhancementRule(target) {
  const config2 = enhanceConfig.levels.find((l) => l.targetLevel === target);
  if (!config2) throw new RangeError("Target enhancement must be 1..15");
  return config2;
}
function successRate(target, luck) {
  const c = enhancementRule(target);
  const bonus = c.band === "safe" ? 0 : Math.min(enhanceConfig.maxLuckBonus, luck[c.band] * enhanceConfig.luckBonusPerPoint);
  return Math.min(1, c.successRate + bonus);
}
function enhance(player, equipmentId, options = {}) {
  const item = player.bag.find((e) => e.id === equipmentId) ?? slots.map((s) => player.equipment[s]).find((e) => e?.id === equipmentId);
  if (!item || !Number.isInteger(item.enhanceLevel) || item.enhanceLevel < 0) throw new Error("Invalid equipment");
  const c = enhancementRule(item.enhanceLevel + 1);
  if ((player.inventory[c.gemType] ?? 0) < c.gemCount) throw new Error("Insufficient gems");
  const guardUsed = options.guard === true;
  if (guardUsed && (player.inventory.guard ?? 0) < 1) throw new Error("Missing \u661F\u76FE\u7B26");
  const rng = options.rng ?? Math.random, levelBefore = item.enhanceLevel, luckBefore = { ...player.luck };
  let result = "success", levelAfter = c.targetLevel;
  if (random(rng) >= successRate(c.targetLevel, player.luck)) {
    if (c.failure === "downgrade") {
      result = "downgrade";
      levelAfter = levelBefore - 1;
    } else if (c.failure === "breakOrReset" || c.failure === "destroy") {
      const destroyed = c.destroyChance === 1 || random(rng) < c.destroyChance;
      result = destroyed && !guardUsed ? "destroyed" : "reset";
      levelAfter = result === "destroyed" ? 0 : 7;
    }
  }
  player.inventory[c.gemType] = (player.inventory[c.gemType] ?? 0) - c.gemCount;
  if (guardUsed) player.inventory.guard--;
  if (c.band !== "safe") player.luck[c.band] = result === "success" ? 0 : player.luck[c.band] + enhanceConfig.luckPerFailure;
  if (result === "destroyed") {
    player.bag = player.bag.filter((e) => e.id !== equipmentId);
    for (const slot of slots) if (player.equipment[slot]?.id === equipmentId) player.equipment[slot] = null;
  } else item.enhanceLevel = levelAfter;
  return { result, levelBefore, levelAfter, luckBefore, luckAfter: { ...player.luck }, gemConsumed: { type: c.gemType, count: c.gemCount }, guardUsed };
}

// engine/loot.ts
function dropAppearance(item) {
  const beam = item.kind === "equipment" && item.quality !== "white" ? item.quality : "none";
  return { beam, surfaceGlow: item.kind === "gem" ? "subtle" : "none" };
}
function brighter(a, b) {
  if (a === "none") return b;
  if (b === "none") return a;
  return qualityWeight[a] >= qualityWeight[b] ? a : b;
}
function batchBeam(items) {
  return items.reduce((beam, item) => brighter(beam, dropAppearance(item).beam), "none");
}
function rollLoot(monsterId, mapId, difficulty = "easy", mode = "online", rng = Math.random) {
  const monster = getMonster(monsterId), map = getMap(mapId), table = dropsConfig.tables[monster.dropTableId];
  const multiplier = dropsConfig.difficultyMultipliers[difficulty];
  if (!table || table.mapId !== map.id || !multiplier || !["online", "offline"].includes(mode)) throw new Error("Invalid drop context");
  const drops = { items: [], gold: Math.floor(monster.gold * multiplier), exp: Math.floor(monster.exp * multiplier), visualEffect: "none" };
  const roll = random(rng);
  let cumulative = 0;
  for (const entry of table.equipment) {
    if (mode === "offline") break;
    cumulative += entry.probability;
    if (roll < cumulative) {
      drops.items.push(createEquipment(entry.itemIds[integer(rng, 0, entry.itemIds.length - 1)], entry.quality, rng));
      break;
    }
  }
  if (mode === "offline" && roll < 0.2) drops.items.push(createEquipment(map.equipmentIds[integer(rng, 0, map.equipmentIds.length - 1)], "white", rng));
  if (random(rng) < table.gemChance) {
    const gemId = mode === "offline" ? "starlight" : monster.kind === "boss" ? table.gemIds[integer(rng, 2, 3)] : table.gemIds[integer(rng, 0, 3)];
    drops.items.push(stackItem(gemId, mode === "offline" ? 1 : integer(rng, table.gemCount[0], table.gemCount[1])));
  }
  drops.visualEffect = batchBeam(drops.items);
  return drops;
}
function combineDrops(a, b) {
  const items = [...a.items];
  for (const item of b.items) {
    if (item.kind === "equipment") {
      items.push(item);
      continue;
    }
    const match = items.find((i) => i.kind !== "equipment" && i.id === item.id);
    if (match && match.kind !== "equipment") {
      const index = items.indexOf(match);
      items[index] = { ...match, count: match.count + item.count };
    } else items.push({ ...item });
  }
  const visualEffect = brighter(a.visualEffect, b.visualEffect);
  return { items, gold: a.gold + b.gold, exp: a.exp + b.exp, visualEffect };
}
function emptyDrops() {
  return { items: [], gold: 0, exp: 0, visualEffect: "none" };
}

// engine/combat.ts
var FIXED_STEP = 0.05;
function calculateDamage(attack, defense, critical = false) {
  nonNegative(attack, "attack");
  nonNegative(defense, "defense");
  return Math.max(1, Math.floor(Math.max(1, attack - defense) * (critical ? 1.5 : 1)));
}
var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var Combat = class {
  constructor(player, mapId, rng = Math.random, pickup = "automatic") {
    __publicField(this, "player", player);
    __publicField(this, "mapId", mapId);
    __publicField(this, "rng", rng);
    __publicField(this, "pickup", pickup);
    __publicField(this, "hero");
    __publicField(this, "entities", /* @__PURE__ */ new Map());
    __publicField(this, "events", []);
    __publicField(this, "accumulator", 0);
    __publicField(this, "direction", { x: 0, y: 0 });
    __publicField(this, "skillCooldown", 0);
    __publicField(this, "nextId", 1);
    __publicField(this, "eliteRemaining");
    __publicField(this, "warning", null);
    const map = getMap(mapId);
    if (player.level < map.requiredLevel) throw new Error("Map locked");
    const s = deriveStats(player);
    this.hero = {
      id: "player",
      x: 0,
      y: 0,
      hp: s.maxHp,
      maxHp: s.maxHp,
      attack: s.attack,
      defense: s.defense,
      attackRange: 2,
      moveSpeed: 4,
      attackCooldown: 1 / s.attackSpeed,
      cooldownRemaining: 0,
      state: "patrol",
      patrolRemaining: 0,
      patrolX: 0,
      patrolY: 0
    };
    this.eliteRemaining = this.eliteInterval();
  }
  eliteInterval() {
    return 180 + random(this.rng) * 120;
  }
  emit(event) {
    this.events.push(event);
  }
  drainEvents() {
    const events = this.events;
    this.events = [];
    return events;
  }
  spawnMonster(monsterId, x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw new RangeError("Invalid coordinates");
    const map = getMap(this.mapId), t = getMonster(monsterId);
    if (!map.monsterIds.includes(monsterId) && map.bossId !== monsterId) throw new Error("Monster does not belong to map");
    const entity = {
      id: `monster_${this.nextId++}`,
      templateId: monsterId,
      x,
      y,
      hp: t.hp,
      maxHp: t.hp,
      attack: t.attack,
      defense: t.defense,
      attackRange: 1.5,
      moveSpeed: 2,
      attackCooldown: 1,
      cooldownRemaining: 0,
      state: "patrol",
      patrolRemaining: 0,
      patrolX: 0,
      patrolY: 0
    };
    this.entities.set(entity.id, entity);
    return entity;
  }
  playerMove(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) throw new RangeError("Invalid direction");
    const length = Math.hypot(dx, dy), scale = length > 1 ? 1 / length : 1;
    this.direction = { x: dx * scale, y: dy * scale };
  }
  refreshHero() {
    const s = deriveStats(this.player), hero = this.hero;
    hero.hp = Math.min(s.maxHp, hero.hp + Math.max(0, s.maxHp - hero.maxHp));
    hero.maxHp = s.maxHp;
    hero.attack = s.attack;
    hero.defense = s.defense;
    hero.attackCooldown = s.attackSpeed > 0 ? 1 / s.attackSpeed : Infinity;
  }
  playerAttack() {
    if (this.hero.hp <= 0 || this.hero.cooldownRemaining > 1e-9) return false;
    this.refreshHero();
    const target = [...this.entities.values()].filter((e) => e.hp > 0 && distance(e, this.hero) < this.hero.attackRange).sort((a, b) => distance(a, this.hero) - distance(b, this.hero))[0];
    if (!target || !Number.isFinite(this.hero.attackCooldown)) return false;
    this.hero.cooldownRemaining = this.hero.attackCooldown;
    this.hit(target, 1);
    return true;
  }
  castSkill(skillId) {
    if (skillId !== "star_burst") throw new Error("Unknown skill");
    if (this.hero.hp <= 0 || this.skillCooldown > 1e-9) return false;
    this.refreshHero();
    this.skillCooldown = 8;
    for (const entity of [...this.entities.values()]) if (entity.hp > 0 && distance(entity, this.hero) < 5) this.hit(entity, 1.8);
    return true;
  }
  hit(target, multiplier) {
    const stats = deriveStats(this.player);
    const damage = calculateDamage(this.hero.attack * multiplier, target.defense, random(this.rng) < stats.critChance);
    const actual = Math.min(target.hp, damage);
    target.hp -= actual;
    this.hero.hp = Math.min(this.hero.maxHp, this.hero.hp + actual * stats.lifeSteal);
    if (target.hp <= 0 && target.state !== "dead") {
      target.state = "dead";
      this.entities.delete(target.id);
      const drops = rollLoot(target.templateId, this.mapId, "easy", "online", this.rng);
      const levels = applyDrops(this.player, this.pickup === "manual" ? { ...drops, items: [] } : drops);
      this.emit({ type: "kill", monsterId: target.templateId, drops });
      this.emit({ type: "lootDrop", items: drops.items, x: target.x, y: target.y });
      for (const newLevel of levels) this.emit({ type: "levelup", newLevel });
      this.refreshHero();
    }
  }
  update(dt) {
    nonNegative(dt, "dt");
    if (dt > 600) throw new RangeError("Use updates of at most 600 seconds");
    this.accumulator += dt;
    while (this.accumulator + 1e-10 >= FIXED_STEP) {
      this.accumulator = Math.max(0, this.accumulator - FIXED_STEP);
      this.step(FIXED_STEP);
    }
  }
  step(dt) {
    if (this.hero.hp <= 0) {
      this.hero.state = "dead";
      return;
    }
    this.refreshHero();
    this.hero.cooldownRemaining = Math.max(0, this.hero.cooldownRemaining - dt);
    this.skillCooldown = Math.max(0, this.skillCooldown - dt);
    this.hero.x += this.direction.x * this.hero.moveSpeed * dt;
    this.hero.y += this.direction.y * this.hero.moveSpeed * dt;
    for (const e of this.entities.values()) {
      if (e.hp <= 0) continue;
      e.cooldownRemaining = Math.max(0, e.cooldownRemaining - dt);
      const d = distance(e, this.hero);
      if (e.state === "patrol" && d < 10) {
        e.state = "discovered";
        continue;
      }
      if (e.state !== "patrol") {
        if (d >= 15) e.state = "patrol";
        else if (d < e.attackRange) {
          e.state = "attack";
          if (e.cooldownRemaining <= 1e-9) {
            this.hero.hp = Math.max(0, this.hero.hp - calculateDamage(e.attack, this.hero.defense));
            e.cooldownRemaining = e.attackCooldown;
            if (this.hero.hp === 0) {
              this.hero.state = "dead";
              break;
            }
          }
        } else {
          e.state = "chase";
          const move = Math.min(e.moveSpeed * dt, Math.max(0, d - e.attackRange + 0.01));
          e.x += (this.hero.x - e.x) / d * move;
          e.y += (this.hero.y - e.y) / d * move;
        }
      }
      if (e.state === "patrol") {
        e.patrolRemaining -= dt;
        if (e.patrolRemaining <= 0) {
          const angle = random(this.rng) * Math.PI * 2;
          e.patrolX = Math.cos(angle);
          e.patrolY = Math.sin(angle);
          e.patrolRemaining = 1 + random(this.rng) * 2;
        }
        e.x += e.patrolX * e.moveSpeed * 0.3 * dt;
        e.y += e.patrolY * e.moveSpeed * 0.3 * dt;
      }
    }
    if (this.hero.hp <= 0) return;
    this.eliteRemaining -= dt;
    if (this.eliteRemaining <= 3 && !this.warning) {
      const id = getMap(this.mapId).monsterIds.find((id2) => monsters.find((m) => m.id === id2)?.kind === "elite");
      this.warning = { eliteId: id, x: this.hero.x + random(this.rng) * 16 - 8, y: this.hero.y + random(this.rng) * 16 - 8 };
      this.emit({ type: "eliteWarning", ...this.warning, seconds: 3 });
    }
    if (this.eliteRemaining <= 1e-9 && this.warning) {
      this.spawnMonster(this.warning.eliteId, this.warning.x, this.warning.y);
      this.emit({ type: "eliteSpawn", ...this.warning });
      this.warning = null;
      this.eliteRemaining = this.eliteInterval();
    }
  }
};

// engine/offline.ts
var OFFLINE_CAP_SECONDS = 28800;
function offlineEquivalentSeconds(seconds) {
  nonNegative(seconds, "seconds");
  const t = Math.min(seconds, OFFLINE_CAP_SECONDS);
  return Math.min(t, 7200) * 0.3 + Math.max(0, t - 7200) * 0.05;
}
function onlineKillCount(seconds, level, mapId) {
  nonNegative(seconds, "seconds");
  const map = getMap(mapId);
  if (!Number.isInteger(level) || level < map.requiredLevel || level > 500) throw new RangeError("Invalid level or locked map");
  return Math.floor(seconds / map.secondsPerKill);
}
function farmRewards(seconds, level, mapId, mode, rng = Math.random) {
  const effective = mode === "offline" ? offlineEquivalentSeconds(seconds) : seconds;
  const count = onlineKillCount(effective, level, mapId), map = getMap(mapId);
  let rewards = emptyDrops();
  for (let i = 0; i < count; i++) rewards = combineDrops(rewards, rollLoot(map.monsterIds[i % 5], mapId, "easy", mode, rng));
  return { ...rewards, kills: count, secondsUsed: mode === "offline" ? Math.min(seconds, OFFLINE_CAP_SECONDS) : seconds, equivalentOnlineSeconds: effective };
}
function calculateOffline(seconds, level, highestMap, rng = Math.random) {
  return farmRewards(seconds, level, highestMap, "offline", rng);
}

// engine/dailyBoss.ts
var bossRequirements = { easy: 1e3, hard: 3e3, hell: 5e3 };
function dayKey(currentTime) {
  nonNegative(currentTime, "time");
  return new Date(currentTime + 480 * 6e4).toISOString().slice(0, 10);
}
function hasAttemptsLeft(player, currentTime = Date.now()) {
  const day = dayKey(currentTime);
  return day >= player.dailyBoss.day && (day > player.dailyBoss.day || player.dailyBoss.attempts < 3);
}
function consumeAttempt(player, currentTime = Date.now()) {
  if (!hasAttemptsLeft(player, currentTime)) return false;
  const day = dayKey(currentTime);
  if (player.dailyBoss.day !== day) player.dailyBoss = { day, attempts: 0 };
  player.dailyBoss.attempts++;
  return true;
}
function challengeDailyBoss(player, power, difficulty, currentTime = Date.now(), rng = Math.random) {
  nonNegative(power, "power");
  const requirement = bossRequirements[difficulty];
  if (!requirement) throw new Error("Unknown difficulty");
  const drops = emptyDrops();
  if (power < requirement || !hasAttemptsLeft(player, currentTime)) return { canChallenge: false, result: "unavailable", drops };
  const winChance = difficulty === "easy" ? 1 : Math.min(0.98, (difficulty === "hard" ? 0.7 : 0.5) + (power / requirement - 1) * 0.3);
  const win = random(rng) < winChance;
  if (win) {
    const multiplier = difficulty === "hell" ? 2 : 1;
    drops.items.push(stackItem(difficulty === "easy" ? "evernight" : "genesis", (difficulty === "easy" ? 2 : 5) * multiplier));
    drops.items.push(stackItem("guard", (difficulty === "easy" ? 1 : 2) * multiplier));
    const setChance = difficulty === "easy" ? 0 : difficulty === "hard" ? 0.2 : 0.5;
    if (setChance && random(rng) < setChance) {
      const quality = difficulty === "hell" || random(rng) < 0.25 ? "gold" : "purple";
      const set = createEquipment("map_2_armor", quality, rng);
      set.setId = "star_oath";
      set.name = "\u661F\u8A93\xB7" + set.name;
      drops.items.push(set);
    }
    drops.gold = 500 * multiplier;
    drops.exp = 1e3 * multiplier;
    drops.visualEffect = batchBeam(drops.items);
  }
  consumeAttempt(player, currentTime);
  return { canChallenge: true, result: win ? "win" : "loss", drops };
}

// engine/event.ts
function config(eventId) {
  const event = eventConfigs.find((e) => e.id === eventId);
  if (!event) throw new Error("Unknown event");
  return event;
}
function cronMatch(field, value) {
  if (field === "*") return true;
  if (/^\*\/\d+$/.test(field)) {
    const step = Number(field.slice(2));
    return step > 0 && value % step === 0;
  }
  if (/^\d+(,\d+)*$/.test(field)) return field.split(",").map(Number).includes(value);
  throw new Error(`Unsupported cron field: ${field}`);
}
function eventWindow(eventId, currentTime) {
  nonNegative(currentTime, "time");
  const c = config(eventId), fields = c.cron.split(" ");
  if (fields.length !== 5) throw new Error("Expected five-field cron");
  const minute = Math.floor(currentTime / 6e4) * 6e4;
  for (let i = 0; i <= Math.ceil(c.durationSeconds / 60); i++) {
    const start = minute - i * 6e4;
    if (currentTime >= start + c.durationSeconds * 1e3) continue;
    const d = new Date(start + c.timezoneOffsetMinutes * 6e4);
    if (cronMatch(fields[0], d.getUTCMinutes()) && cronMatch(fields[1], d.getUTCHours()) && cronMatch(fields[3], d.getUTCMonth() + 1)) {
      const dom = cronMatch(fields[2], d.getUTCDate()), dow = cronMatch(fields[4], d.getUTCDay());
      if (fields[2] !== "*" && fields[4] !== "*" ? dom || dow : dom && dow) return start;
    }
  }
  return null;
}
function isEventActive(eventId, currentTime) {
  return eventWindow(eventId, currentTime) !== null;
}
var EventController = class {
  constructor(player, rng = Math.random) {
    __publicField(this, "player", player);
    __publicField(this, "rng", rng);
    __publicField(this, "session", null);
    __publicField(this, "claimed", /* @__PURE__ */ new Map());
  }
  startEvent(eventId, currentTime = Date.now()) {
    const c = config(eventId), window = eventWindow(eventId, currentTime);
    if (window === null || this.player.level < c.requiredLevel || deriveStats(this.player).power < c.requiredPower) throw new Error("Event entry unavailable");
    if (this.session && !this.session.complete) {
      const old = config(this.session.id);
      if (currentTime < this.session.window + old.durationSeconds * 1e3) throw new Error("Event already in progress");
    }
    if ((this.claimed.get(eventId) ?? -1) >= window) throw new Error("Window already claimed");
    this.session = { id: eventId, window, wave: 0, complete: false };
    return { eventId, waves: c.waves.map((w) => ({ ...w, monsterIds: [...w.monsterIds] })), bossId: c.bossId };
  }
  active(currentTime) {
    const s = this.session;
    if (!s || s.complete || currentTime < s.window || currentTime >= s.window + config(s.id).durationSeconds * 1e3) throw new Error("No active event session");
    return s;
  }
  completeWave(waveId, currentTime = Date.now()) {
    const s = this.active(currentTime), c = config(s.id), wave = c.waves[s.wave];
    if (!wave || wave.id !== waveId) throw new Error("Waves must be completed once and in order");
    const monsterMap = wave.dropMonsterId.split("_").slice(0, 2).join("_");
    const rewards = rollLoot(wave.dropMonsterId, monsterMap, "easy", "online", this.rng);
    s.wave++;
    return rewards;
  }
  completeEvent(currentTime = Date.now()) {
    const s = this.active(currentTime), c = config(s.id);
    if (s.wave !== c.waves.length) throw new Error("Unfinished waves");
    const drops = emptyDrops();
    for (const [id, count] of Object.entries(c.finalRewards)) drops.items.push(stackItem(id, count));
    drops.visualEffect = batchBeam(drops.items);
    s.complete = true;
    this.claimed.set(s.id, s.window);
    return drops;
  }
};

// engine/save.ts
function record(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid save object");
}
function number(value, min = 0, max = Number.MAX_SAFE_INTEGER, integer2 = true) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max || integer2 && !Number.isSafeInteger(value)) throw new Error("Invalid save number");
}
function exact(value, keys) {
  if (Object.keys(value).length !== keys.length || keys.some((k) => !Object.hasOwn(value, k))) throw new Error("Invalid save fields");
}
function validateEquipment(value) {
  record(value);
  const required = ["kind", "id", "templateId", "name", "quality", "level", "slot", "attrs", "affixes", "enhanceLevel"];
  exact(value, value.setId === void 0 ? required : [...required, "setId"]);
  if (value.kind !== "equipment" || typeof value.id !== "string" || !/^e[1-9]\d*$/.test(value.id) || typeof value.templateId !== "string" || typeof value.name !== "string") throw new Error("Invalid equipment identity");
  const template = getItemTemplate(value.templateId);
  if (template.kind !== "equipment" || template.slot !== value.slot || !["white", "blue", "purple", "gold"].includes(String(value.quality))) throw new Error("Invalid equipment template");
  number(value.level, 1, 500);
  number(value.enhanceLevel, 0, 15);
  if (value.level !== template.level) throw new Error("Invalid equipment level");
  record(value.attrs);
  exact(value.attrs, ["attack", "defense"]);
  number(value.attrs.attack, 0, 1e9, false);
  number(value.attrs.defense, 0, 1e9, false);
  if (!Array.isArray(value.affixes) || value.affixes.length < 1 || value.affixes.length > 3) throw new Error("Invalid affixes");
  const seen = /* @__PURE__ */ new Set();
  for (const affix of value.affixes) {
    record(affix);
    exact(affix, ["stat", "value"]);
    if (!["attackPercent", "defensePercent", "critChance", "lifeSteal"].includes(String(affix.stat)) || seen.has(String(affix.stat))) throw new Error("Invalid affix stat");
    seen.add(String(affix.stat));
    number(affix.value, 0, 1, false);
  }
  if (value.setId !== void 0 && value.setId !== "star_oath") throw new Error("Invalid set");
}
function validatePlayer(value) {
  record(value);
  exact(value, ["level", "exp", "freePoints", "stats", "gold", "inventory", "bag", "equipment", "luck", "dailyBoss", "highestMap", "nextItemId"]);
  number(value.level, 1, 500);
  number(value.exp);
  number(value.freePoints);
  number(value.gold);
  number(value.nextItemId, 1);
  if (value.exp >= expToNextLevel(value.level) || value.level === 500 && value.exp !== 0) throw new Error("Unsettled experience");
  record(value.stats);
  exact(value.stats, ["strength", "agility", "vitality", "intelligence"]);
  for (const n of Object.values(value.stats)) number(n, 10);
  if (Object.values(value.stats).reduce((sum, n) => sum + n, 0) + value.freePoints !== 40 + (value.level - 1) * 5) throw new Error("Invalid point budget");
  record(value.luck);
  exact(value.luck, ["risk", "break", "extreme"]);
  for (const luck of Object.values(value.luck)) number(luck);
  record(value.dailyBoss);
  exact(value.dailyBoss, ["day", "attempts"]);
  number(value.dailyBoss.attempts, 0, 3);
  const day = value.dailyBoss.day;
  if (typeof day !== "string" || day !== "" && (!/^\d{4}-\d{2}-\d{2}$/.test(day) || new Date(day).toISOString().slice(0, 10) !== day) || day === "" && value.dailyBoss.attempts !== 0) throw new Error("Invalid daily quota");
  if (typeof value.highestMap !== "string" || getMap(value.highestMap).requiredLevel > value.level) throw new Error("Invalid map");
  record(value.inventory);
  for (const [id, count] of Object.entries(value.inventory)) {
    if (getItemTemplate(id).kind === "equipment") throw new Error("Equipment in material inventory");
    number(count);
  }
  record(value.equipment);
  exact(value.equipment, slots);
  if (!Array.isArray(value.bag)) throw new Error("Invalid bag");
  const seen = /* @__PURE__ */ new Set();
  const checkId = (eq) => {
    if (seen.has(eq.id) || Number(eq.id.slice(1)) >= value.nextItemId) throw new Error("Duplicate or invalid equipment id");
    seen.add(eq.id);
  };
  for (const eq of value.bag) {
    validateEquipment(eq);
    checkId(eq);
  }
  for (const [slot, eq] of Object.entries(value.equipment)) {
    if (eq === null) continue;
    validateEquipment(eq);
    checkId(eq);
    if (eq.slot !== slot || eq.level > value.level) throw new Error("Invalid equipped slot or level");
  }
}
function serialize(player) {
  validatePlayer(player);
  return JSON.stringify({ version: 1, player });
}
function deserialize(json) {
  if (json.length > 2e7) throw new Error("Save too large");
  const data = JSON.parse(json);
  record(data);
  exact(data, ["version", "player"]);
  if (data.version !== 1) throw new Error("Unsupported save version");
  validatePlayer(data.player);
  return data.player;
}
export {
  Combat,
  EventController,
  FIXED_STEP,
  MAX_LEVEL,
  OFFLINE_CAP_SECONDS,
  allocatePoints,
  applyDrops,
  batchBeam,
  bossRequirements,
  calculateDamage,
  calculateOffline,
  challengeDailyBoss,
  combineDrops,
  compareEquipment,
  consumeAttempt,
  createEquipment,
  createPlayer,
  dayKey,
  deriveStats,
  deserialize,
  dropAppearance,
  emptyDrops,
  enhance,
  enhancementRule,
  equip,
  equipmentAttributes,
  equipmentPower,
  eventWindow,
  expToNextLevel,
  farmRewards,
  gainExp,
  hasAttemptsLeft,
  isEventActive,
  offlineEquivalentSeconds,
  onlineKillCount,
  qualityWeight,
  rollLoot,
  seededRng,
  serialize,
  slots,
  stackItem,
  successRate
};
