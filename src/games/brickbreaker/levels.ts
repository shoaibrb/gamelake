/**
 * Brick Breaker levels, hand-drawn on a 12-column grid (one string per row, top first).
 *
 *   .  empty water
 *   a–f  a shell, one hit (coral, sand, lime, sky, lilac, orange)
 *   S  a stone, two hits
 *   I  a block of ice, three hits
 *   #  a mossy rock: the ball bounces off, it never breaks (not needed to clear the level)
 *   G  a golden shell: one hit, always drops a power-up bubble
 *   (generated levels also use T TNT, C cages, 1–6 moving bricks and B a boss: see engine.parseLevel)
 *
 * Imported by the game and by the table server (online race), so keep it free of browser APIs.
 */
export type LevelDef = {
  rows: string[];
  /** The level's goal (clear the board when missing); "score" uses `score` as the target. */
  goal?: "clear" | "turtles" | "coins" | "boss" | "score";
  score?: number;
  /** The boss's hits (boss levels). */
  bossHp?: number;
  /** Ball and movers speed factor for later levels (1 = base). */
  speedK?: number;
};

export const LEVELS: Record<"easy" | "medium" | "hard", LevelDef[]> = {
  easy: [
    // 1. Five calm rows of shells
    {
      rows: [
        "............",
        "aaaaaaaaaaaa",
        "bbbbbGbbbbbb",
        "cccccccccccc",
        "dddddddGdddd",
        "eeeeeeeeeeee",
      ],
    },
    // 2. A lily pad with a pink flower
    {
      rows: [
        "............",
        "....aaaa....",
        "...aaGaaa...",
        "..cccaaccc..",
        ".cccccccccc.",
        ".ccccGccccc.",
        "..cccccccc..",
        "...cccccc...",
      ],
    },
    // 3. A step pyramid with stones on top
    {
      rows: [
        "............",
        ".....SS.....",
        "....bbbb....",
        "...ffGfff...",
        "..dddddddd..",
        ".eeeeeeeeee.",
        "aaaaaaaaaaaa",
      ],
    },
    // 4. Two islands
    {
      rows: [
        "............",
        ".SSSS..SSSS.",
        ".cccc..dddd.",
        ".cGcc..ddGd.",
        ".cccc..dddd.",
        "............",
        "...eeeeee...",
        "...ffffff...",
      ],
    },
    // 5. Hops' face
    {
      rows: [
        "............",
        "..cc....cc..",
        ".cIIc..cIIc.",
        ".cccccccccc.",
        "cccccccccccc",
        "ccaccccccacc",
        "cccaaaaaaccc",
        ".cccGcccccc.",
        "..cccccccc..",
      ],
    },
  ],
  medium: [
    // 1. Stripes of stone and shell
    {
      rows: [
        "............",
        "SSSSSSSSSSSS",
        "aaaaaGaaaaaa",
        "bbbbbbbbbbbb",
        "SSSSSSSSSSSS",
        "ccccccGccccc",
        "dddddddddddd",
      ],
    },
    // 2. A fish
    {
      rows: [
        "............",
        "....ffff....",
        "..ffffffff..",
        ".ffIfffffff#",
        "ffffffGfff##",
        ".ffffffffff#",
        "..ffffffff..",
        "....ffff....",
      ],
    },
    // 3. Ice castle
    {
      rows: [
        "S.S.S..S.S.S",
        "SSSSS..SSSSS",
        "SdddS..SdddS",
        "SdGdSIISdddS",
        "SdddddddddGS",
        "ISISISISISIS",
      ],
    },
    // 4. Rocks guard the middle
    {
      rows: [
        "............",
        "eeeeeeeeeeee",
        "eSSSSSSSSSSe",
        "eb#aaGaaa#be",
        "eb#aaaaaa#be",
        "ebbbbbbbbbbe",
        "eeeeeeeeeeee",
      ],
    },
    // 5. Lotus
    {
      rows: [
        ".....aa.....",
        "....aaaa....",
        ".aa.aGaa.aa.",
        "aaaa.aa.aaaa",
        ".aaaaaaaaaa.",
        "..cccccccc..",
        "...SSSSSS...",
        "..IIIIIIII..",
      ],
    },
  ],
  hard: [
    // 1. The dam: a rock wall with two gaps
    {
      rows: [
        "IIIIIIIIIIII",
        "SSSSSGSSSSSS",
        "bbbbbbbbbbbb",
        "cccccccccccc",
        "............",
        "#...#..#...#",
      ],
    },
    // 2. Checkerboard
    {
      rows: [
        "SaSaSaSaSaSa",
        "aSaSaSaSaSaS",
        "IbIbIbIbIbIb",
        "bIbIbGbIbIbI",
        "SdSdSdSdSdSd",
        "dSdSdSdSdSdS",
        "............",
        "#..........#",
      ],
    },
    // 3. The vault: a treasure behind rocks
    {
      rows: [
        "............",
        "#ISISISISIS#",
        "#SGeeeeeeGS#",
        "#SeSSSSSSeS#",
        "#SSSSSSSSSS#",
        "###......###",
        "............",
        "ffffffffffff",
      ],
    },
    // 4. Diamonds
    {
      rows: [
        "..S......S..",
        ".SIS....SIS.",
        "SIGIS..SIGIS",
        ".SIS.##.SIS.",
        "..S..##..S..",
        "....dddd....",
        "...dSSSSd...",
        "....dddd....",
      ],
    },
    // 5. The ice wall
    {
      rows: [
        "ISISISISISIS",
        "SSSSSGSSSSSS",
        "eeeeeeeeeeee",
        "dddddddddddd",
        "#..#..#..#..",
        "............",
        "aaaaaaGaaaaa",
      ],
    },
  ],
};
