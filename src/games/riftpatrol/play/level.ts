// Rift Patrol's two maps. Map 1 "Downtown": South Street, the crossroads, the plaza, the alley, the car park, Main Avenue
// and Civic Square, where the Brute King waits. His rift is the way to Map 2 "The Harbour": the dock gate, the quay, the
// container yard, the warehouse, the shore road and the pier, where the Deep King rises out of the sea.
// At every stop the camera turns to where the monsters come from and they come at you; when the last one falls it moves on.
// Positions are in the Blender scenes' metres (x east, y north, z up); `B()` in game.ts turns them into three's axes.
// Both maps are built from a painted grid by rp_tools/city.py (one cell = 3.5 m). Rifts never sit behind a parked car or a
// container: the line from the rift to every mark it feeds is clear (checked with __rp.clear in the harness).

export type Kind = "imp" | "claw" | "caster" | "brute";
export type Look = "red" | "ash" | "rift" | "ember" | "tide";
export type V3 = [number, number, number];
export type Spawn = {
  at: number;
  kind: Kind;
  mark: [number, number];
  look?: Look;
  /** the rift it steps out of; with `drop` it falls from a tear in the sky right above its mark */
  from?: string;
  drop?: boolean;
};
/** degrees round the vertical: 0 faces south (−y, back down the way the patrol came), 90 faces east (+x), −90 west */
export type RiftDef = { at: V3; r: number; color: number; turn?: number };
export type Area =
  | "south" | "cross" | "plaza" | "alley" | "carpark" | "avenue" | "square"
  | "gate" | "quay" | "yard" | "hall" | "shore" | "pier";
export type Stop = {
  /** the place name the HUD shows */
  area: Area;
  /** where the camera goes, how long the move takes and the corners on the way (Blender x, y) */
  cam: V3;
  look: V3;
  secs: number;
  via?: [number, number][];
  /** rifts that tear open when the camera gets here, and rifts that close once this stop is clear */
  open?: string[];
  seal?: string[];
  spawns: Spawn[];
};
export type Boss = { cam: V3; look: V3; secs: number; via?: [number, number][]; rift: string; mark: [number, number];
  look2: Look; summon: [Spawn, Spawn] };
export type MapLook = {
  fog: number; near: number; far: number; sky: string[];
  hemi: [number, number, number]; sun: [number, number, [number, number, number]];
};
export type MapDef = { id: "downtown" | "harbour"; glb: string; start: V3; rifts: Record<string, RiftDef>; stops: Stop[]; boss: Boss; look: MapLook };

const PURPLE = 0xa63dff, MAGENTA = 0xd04dff, VIOLET = 0x9a5cff, TEAL = 0x2ee6c8, SEA = 0x1ad6c0;

// ------------------------------------------------------------------ Map 1: Downtown (dusk)
const DT_RIFTS: Record<string, RiftDef> = {
  street: { at: [43.75, 42, 2.0], r: 1.7, color: PURPLE },
  door1: { at: [37.3, 26, 1.25], r: 0.95, color: MAGENTA, turn: 90 },
  door2: { at: [50.2, 44, 1.25], r: 0.95, color: VIOLET, turn: -90 },
  west: { at: [12.6, 61.25, 2.0], r: 1.7, color: PURPLE, turn: 90 },
  fountain: { at: [90, 52, 2.0], r: 1.6, color: TEAL, turn: -120 },
  plazaN: { at: [87, 80.5, 2.2], r: 1.8, color: MAGENTA, turn: -43 },
  plazaE: { at: [97, 50, 1.6], r: 1.2, color: VIOLET, turn: -114 },
  alley: { at: [82.25, 106, 1.8], r: 1.2, color: TEAL },
  park: { at: [66, 131, 2.0], r: 1.6, color: PURPLE, turn: 45 },
  parkE: { at: [102.6, 124, 1.25], r: 0.95, color: MAGENTA, turn: -90 },
  avenue: { at: [13, 126, 2.0], r: 1.8, color: TEAL, turn: 90 },
  north: { at: [19.25, 146, 2.0], r: 1.6, color: VIOLET },
  square: { at: [45, 187, 2.2], r: 1.8, color: PURPLE, turn: -36 },
  squareW: { at: [6.5, 182, 2.0], r: 1.5, color: MAGENTA, turn: 39 },
  king: { at: [26, 193, 2.6], r: 2.2, color: 0xff3a10 },
};

const DOWNTOWN: MapDef = {
  id: "downtown",
  glb: "/riftpatrol/downtown.glb",
  start: [43.75, -4, 1.62],
  rifts: DT_RIFTS,
  look: {
    fog: 0x3a2a55, near: 24, far: 82, sky: ["#241a48", "#6b3f78", "#e3746a", "#f2a26a"],
    hemi: [0xc4b8ff, 0x4a3a30, 1.6], sun: [0xffc59a, 2.0, [-6, 10, 4]],
  },
  stops: [
    // South Street: the big rift up the road, then a doorway on each side
    {
      area: "south", cam: [43.75, 6, 1.62], look: [43.75, 40, 2], secs: 2.4, open: ["street"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [42, 24] },
        { at: 1.6, kind: "imp", mark: [46, 26] },
        { at: 3.2, kind: "imp", mark: [44, 22] },
      ],
    },
    {
      area: "south", cam: [45, 14, 1.62], look: [37.5, 27, 1.4], secs: 1.6, open: ["door1"], seal: ["door1"],
      spawns: [
        { at: 0.4, kind: "imp", mark: [40.5, 25], from: "door1" },
        { at: 1.6, kind: "imp", mark: [42.5, 29], from: "door1", look: "ash" },
        { at: 2.6, kind: "claw", mark: [45, 30], look: "ash", drop: true },
      ],
    },
    {
      area: "south", cam: [42.5, 26, 1.62], look: [51, 44, 1.4], secs: 1.8, open: ["door2"], seal: ["door2", "street"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [47, 40], from: "door2" },
        { at: 1.2, kind: "caster", mark: [44, 47], from: "street", look: "rift" },
        { at: 2.4, kind: "imp", mark: [45, 43], from: "door2" },
        { at: 3.6, kind: "claw", mark: [41.5, 41], from: "street", look: "ash" },
      ],
    },
    // the crossroads: down the west arm, then the plaza to the east
    {
      area: "cross", cam: [43.75, 55, 1.62], look: [14, 61.25, 1.8], secs: 2.6, open: ["west"], seal: ["west"],
      spawns: [
        { at: 0.4, kind: "imp", mark: [31, 60] },
        { at: 1.2, kind: "imp", mark: [27, 62.5] },
        { at: 2.2, kind: "caster", mark: [23, 59.5], look: "rift" },
        { at: 3.4, kind: "claw", mark: [33, 63], look: "ash" },
        { at: 4.6, kind: "imp", mark: [29, 61.5] },
      ],
    },
    {
      area: "cross", cam: [44, 61.5, 1.62], look: [70, 58, 1.6], secs: 1.4, open: ["fountain"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [62, 57], from: "fountain", look: "tide" },
        { at: 1.0, kind: "imp", mark: [66, 61.5], from: "fountain", look: "tide" },
        { at: 2.2, kind: "brute", mark: [60, 60], from: "fountain" },
        { at: 3.4, kind: "claw", mark: [68, 58], from: "fountain", look: "tide" },
      ],
    },
    // the plaza
    {
      area: "plaza", cam: [70, 62, 1.62], look: [92, 74, 1.8], secs: 2.6, via: [[60, 61.25]], open: ["plazaN"], seal: ["fountain", "plazaN"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [82, 70] },
        { at: 1.0, kind: "caster", mark: [86, 75], look: "rift" },
        { at: 1.8, kind: "imp", mark: [78, 67.5] },
        { at: 2.8, kind: "claw", mark: [80, 72], look: "ash", drop: true },
        { at: 3.6, kind: "claw", mark: [84, 66.5], look: "ash", drop: true },
        { at: 5.0, kind: "imp", mark: [88, 71] },
      ],
    },
    {
      area: "plaza", cam: [70, 62, 1.62], look: [88, 48, 1.6], secs: 1.2, open: ["plazaE"], seal: ["plazaE"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [84, 51], look: "ember" },
        { at: 1.0, kind: "imp", mark: [80, 55], look: "ember" },
        { at: 2.0, kind: "brute", mark: [86, 55.5], look: "ember" },
        { at: 3.0, kind: "caster", mark: [90, 54], look: "rift" },
        { at: 4.2, kind: "claw", mark: [78, 50], look: "ash", drop: true },
      ],
    },
    // up the alley
    {
      area: "alley", cam: [82.25, 86, 1.62], look: [82.25, 106, 1.8], secs: 2.6, via: [[82.25, 78]], open: ["alley"], seal: ["alley"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [82, 97] },
        { at: 1.0, kind: "claw", mark: [80.4, 94], look: "ash", drop: true },
        { at: 1.8, kind: "imp", mark: [83.4, 100.5] },
        { at: 2.8, kind: "caster", mark: [81, 102], look: "rift" },
        { at: 3.8, kind: "imp", mark: [82.5, 95] },
      ],
    },
    // the car park
    {
      area: "carpark", cam: [82.25, 114, 1.62], look: [66, 128, 1.6], secs: 2.4, open: ["park"], seal: ["park"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [72, 124] },
        { at: 1.0, kind: "imp", mark: [76, 127] },
        { at: 1.8, kind: "brute", mark: [74, 119.5] },
        { at: 3.0, kind: "caster", mark: [70, 127.5], look: "rift" },
        { at: 4.0, kind: "claw", mark: [78, 122], look: "ash" },
      ],
    },
    {
      area: "carpark", cam: [82.25, 114, 1.62], look: [100, 124, 1.6], secs: 1.2, open: ["parkE"], seal: ["parkE"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [92, 121], from: "parkE", look: "ember" },
        { at: 0.9, kind: "claw", mark: [93, 125.5], look: "ash", drop: true },
        { at: 1.6, kind: "imp", mark: [90, 125], from: "parkE", look: "ember" },
        { at: 2.4, kind: "claw", mark: [88, 129], look: "ash", drop: true },
        { at: 3.4, kind: "caster", mark: [94, 122.5], from: "parkE", look: "rift" },
        { at: 4.4, kind: "imp", mark: [89, 120], from: "parkE", look: "ember" },
      ],
    },
    // Main Avenue, west
    {
      area: "avenue", cam: [58, 124.25, 1.62], look: [20, 124.5, 2], secs: 3.0, via: [[76, 120]], open: ["avenue"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [46, 122] },
        { at: 0.9, kind: "imp", mark: [43, 126.5] },
        { at: 1.6, kind: "caster", mark: [40, 124], look: "rift" },
        { at: 2.4, kind: "brute", mark: [45, 125] },
        { at: 3.4, kind: "claw", mark: [48, 127], look: "ash", drop: true },
        { at: 4.4, kind: "imp", mark: [42, 121.5] },
        { at: 5.4, kind: "caster", mark: [36, 125.5], look: "rift" },
      ],
    },
    {
      area: "avenue", cam: [30, 124.25, 1.62], look: [19, 142, 1.8], secs: 2.4, open: ["north"], seal: ["avenue", "north"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [21.5, 133] },
        { at: 1.0, kind: "imp", mark: [17.5, 135] },
        { at: 1.8, kind: "brute", mark: [20, 131] },
        { at: 2.6, kind: "claw", mark: [24, 133.5], look: "ash", drop: true },
        { at: 3.6, kind: "caster", mark: [18, 138], look: "rift" },
        { at: 4.6, kind: "imp", mark: [22.5, 136] },
      ],
    },
    // Civic Square
    {
      area: "square", cam: [20, 152, 1.62], look: [40, 176, 2], secs: 3.0, via: [[19.25, 130], [19.25, 146]], open: ["square"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [38, 168] },
        { at: 0.9, kind: "imp", mark: [42, 167] },
        { at: 1.5, kind: "caster", mark: [44, 176], look: "rift" },
        { at: 2.2, kind: "claw", mark: [30, 166], look: "ash", drop: true },
        { at: 3.0, kind: "brute", mark: [39, 171] },
        { at: 4.0, kind: "imp", mark: [34, 165.5] },
        { at: 5.0, kind: "claw", mark: [43, 170], look: "ash", drop: true },
      ],
    },
    {
      area: "square", cam: [24, 160, 1.62], look: [8, 182, 2], secs: 1.8, open: ["squareW"], seal: ["square", "squareW"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [15, 172], from: "squareW", look: "ember" },
        { at: 0.8, kind: "imp", mark: [18, 175], from: "squareW", look: "ember" },
        { at: 1.4, kind: "caster", mark: [11, 177], from: "squareW", look: "rift" },
        { at: 2.2, kind: "brute", mark: [17, 170], from: "squareW", look: "ember" },
        { at: 3.0, kind: "claw", mark: [20, 177.5], look: "ash", drop: true },
        { at: 3.8, kind: "claw", mark: [13, 168], look: "ash", drop: true },
        { at: 4.8, kind: "caster", mark: [8.5, 172], from: "squareW", look: "rift" },
        { at: 5.8, kind: "imp", mark: [16, 179], from: "squareW", look: "ember" },
      ],
    },
  ],
  boss: {
    cam: [26, 163, 1.62], look: [26, 186, 2.6], secs: 2.4, rift: "king", mark: [26, 183.5], look2: "red",
    summon: [
      { at: 0, kind: "imp", mark: [22, 178], from: "king" },
      { at: 0, kind: "claw", mark: [30, 181.5], look: "ash", drop: true },
    ],
  },
};

// ------------------------------------------------------------------ Map 2: The Harbour (night)
const HB_RIFTS: Record<string, RiftDef> = {
  gate: { at: [54.25, 33, 2.0], r: 1.7, color: SEA },
  quayE: { at: [86, 56, 1.8], r: 1.5, color: TEAL, turn: -51 },
  quayW: { at: [13, 52, 1.6], r: 1.3, color: SEA, turn: 90 },
  yard: { at: [34, 101, 2.0], r: 1.6, color: TEAL },
  yardE: { at: [47, 92, 1.6], r: 1.2, color: SEA, turn: -90 },
  door: { at: [29.75, 106.5, 1.6], r: 1.3, color: TEAL },
  hallN: { at: [29.75, 141, 1.8], r: 1.5, color: SEA },
  hallW: { at: [9.6, 130, 1.4], r: 1.1, color: TEAL, turn: 90 },
  hallE: { at: [49.8, 128, 1.4], r: 1.1, color: SEA, turn: -90 },
  road: { at: [88, 156.5, 2.0], r: 1.6, color: TEAL, turn: -90 },
  pier: { at: [78.75, 200, 2.0], r: 1.7, color: SEA },
  deep: { at: [78.75, 216, 3.0], r: 2.5, color: 0x18f0d0 },
};

const HARBOUR: MapDef = {
  id: "harbour",
  glb: "/riftpatrol/harbour.glb",
  start: [54.25, -2, 1.62],
  rifts: HB_RIFTS,
  look: {
    fog: 0x0f1a2e, near: 20, far: 74, sky: ["#050914", "#0d1a33", "#1d2f52", "#33476b"],
    hemi: [0x7a8ac8, 0x141a26, 1.0], sun: [0xa8bcff, 0.95, [5, 10, -3]],
  },
  stops: [
    {
      area: "gate", cam: [54.25, 6, 1.62], look: [54.25, 32, 2], secs: 2.0, open: ["gate"], seal: ["gate"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [52, 20], look: "tide" },
        { at: 1.0, kind: "imp", mark: [57, 22], look: "tide" },
        { at: 1.8, kind: "claw", mark: [54.5, 18], look: "ash", drop: true },
        { at: 2.6, kind: "caster", mark: [55, 25], look: "rift" },
        { at: 3.6, kind: "imp", mark: [53, 24], look: "tide" },
      ],
    },
    {
      area: "quay", cam: [54, 30, 1.62], look: [84, 50, 1.6], secs: 2.4, open: ["quayE"], seal: ["quayE"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [70, 44], look: "tide" },
        { at: 1.0, kind: "imp", mark: [74, 48.5], look: "tide" },
        { at: 1.8, kind: "brute", mark: [72, 41], look: "tide" },
        { at: 2.8, kind: "caster", mark: [78, 47], look: "rift" },
        { at: 3.6, kind: "claw", mark: [66, 40], look: "ash", drop: true },
        { at: 4.6, kind: "imp", mark: [76, 52], look: "tide" },
      ],
    },
    {
      area: "quay", cam: [46, 52, 1.62], look: [14, 52, 1.6], secs: 2.4, open: ["quayW"], seal: ["quayW"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [27, 51], look: "tide" },
        { at: 0.9, kind: "imp", mark: [31, 53.5], look: "tide" },
        { at: 1.6, kind: "caster", mark: [23, 54], look: "rift" },
        { at: 2.4, kind: "claw", mark: [34, 50.5], look: "ash", drop: true },
        { at: 3.2, kind: "brute", mark: [29, 52.5], look: "tide" },
        { at: 4.4, kind: "claw", mark: [36, 54.5], look: "ash", drop: true },
      ],
    },
    {
      area: "yard", cam: [34, 70, 1.62], look: [34, 101, 1.8], secs: 2.6, via: [[46, 64]], open: ["yard"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [32, 86], look: "tide" },
        { at: 0.9, kind: "imp", mark: [36.5, 88], look: "tide" },
        { at: 1.6, kind: "caster", mark: [34, 93], look: "rift" },
        { at: 2.4, kind: "brute", mark: [33, 89], look: "tide" },
        { at: 3.2, kind: "claw", mark: [37, 84], look: "ash", drop: true },
        { at: 4.2, kind: "imp", mark: [30.5, 90], look: "tide" },
        { at: 5.2, kind: "caster", mark: [37.5, 95], look: "rift" },
      ],
    },
    {
      area: "yard", cam: [34, 86, 1.62], look: [46, 92, 1.6], secs: 1.8, open: ["yardE"], seal: ["yardE", "yard"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [38, 90], from: "yardE", look: "tide" },
        { at: 0.8, kind: "imp", mark: [37, 93.5], from: "yardE", look: "tide" },
        { at: 1.4, kind: "claw", mark: [39.5, 91.5], from: "yardE", look: "ash" },
        { at: 2.2, kind: "claw", mark: [36, 96], look: "ash", drop: true },
        { at: 3.0, kind: "brute", mark: [38.5, 92], from: "yardE", look: "tide" },
        { at: 4.0, kind: "imp", mark: [39, 89], from: "yardE", look: "tide" },
      ],
    },
    {
      area: "yard", cam: [31, 90, 1.62], look: [29.75, 107, 1.8], secs: 1.4, open: ["door"], seal: ["door"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [30, 98], look: "tide" },
        { at: 0.8, kind: "caster", mark: [32.5, 100], look: "rift" },
        { at: 1.4, kind: "imp", mark: [28.4, 100.5], look: "tide" },
        { at: 2.2, kind: "claw", mark: [33, 97], look: "ash", drop: true },
        { at: 3.0, kind: "brute", mark: [30, 101.5], look: "tide" },
        { at: 4.0, kind: "caster", mark: [31.5, 103], look: "rift" },
        { at: 5.0, kind: "imp", mark: [29, 96], look: "tide" },
      ],
    },
    // the warehouse
    {
      area: "hall", cam: [29.75, 116, 1.62], look: [29.75, 140, 1.8], secs: 3.0, via: [[29.75, 104], [29.75, 110]], open: ["hallN"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [27, 128], look: "tide" },
        { at: 0.9, kind: "imp", mark: [31.5, 130], look: "tide" },
        { at: 1.6, kind: "caster", mark: [29.5, 133], look: "rift" },
        { at: 2.4, kind: "brute", mark: [28.5, 130.5], look: "tide" },
        { at: 3.2, kind: "claw", mark: [32, 126.5], look: "ash", drop: true },
        { at: 4.0, kind: "claw", mark: [26, 125], look: "ash", drop: true },
        { at: 5.0, kind: "imp", mark: [30.5, 134], look: "tide" },
      ],
    },
    {
      area: "hall", cam: [29.75, 117, 1.62], look: [12, 130, 1.4], secs: 1.4, open: ["hallW"], seal: ["hallW"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [18, 126], from: "hallW", look: "ember" },
        { at: 0.8, kind: "imp", mark: [21, 128], from: "hallW", look: "ember" },
        { at: 1.4, kind: "caster", mark: [16, 131], from: "hallW", look: "rift" },
        { at: 2.2, kind: "claw", mark: [22.5, 124], look: "ash", drop: true },
        { at: 3.0, kind: "brute", mark: [19.5, 129.5], from: "hallW", look: "ember" },
        { at: 4.0, kind: "imp", mark: [17, 127.5], from: "hallW", look: "ember" },
        { at: 5.0, kind: "caster", mark: [14.5, 133], from: "hallW", look: "rift" },
      ],
    },
    {
      area: "hall", cam: [29.75, 118, 1.62], look: [48, 128, 1.4], secs: 1.4, open: ["hallE"], seal: ["hallE", "hallN"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [40, 124], from: "hallE", look: "tide" },
        { at: 0.8, kind: "imp", mark: [38, 127], from: "hallE", look: "tide" },
        { at: 1.4, kind: "claw", mark: [41.5, 125.5], from: "hallE", look: "ash" },
        { at: 2.2, kind: "caster", mark: [44, 126.5], from: "hallE", look: "rift" },
        { at: 3.0, kind: "brute", mark: [39, 125.5], from: "hallE", look: "tide" },
        { at: 3.8, kind: "claw", mark: [36, 123], look: "ash", drop: true },
        { at: 4.8, kind: "imp", mark: [42.5, 123], from: "hallE", look: "tide" },
        { at: 5.8, kind: "caster", mark: [45, 124.5], from: "hallE", look: "rift" },
      ],
    },
    // out the back, along the shore road
    {
      area: "shore", cam: [33, 155.75, 1.62], look: [84, 156, 1.8], secs: 3.2, via: [[29.75, 140], [29.75, 150]], open: ["road"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [50, 157], look: "tide" },
        { at: 0.9, kind: "imp", mark: [54, 158.5], look: "tide" },
        { at: 1.5, kind: "caster", mark: [58, 157.5], look: "rift" },
        { at: 2.2, kind: "brute", mark: [52, 155], look: "tide" },
        { at: 3.0, kind: "claw", mark: [47, 158], look: "ash", drop: true },
        { at: 3.8, kind: "claw", mark: [49, 153.5], look: "ash", drop: true },
        { at: 4.8, kind: "imp", mark: [60, 156], look: "tide" },
        { at: 5.8, kind: "caster", mark: [62, 158.5], look: "rift" },
      ],
    },
    {
      area: "shore", cam: [66, 155.75, 1.62], look: [80, 168, 1.8], secs: 2.6, seal: ["road"],
      spawns: [
        { at: 0.2, kind: "claw", mark: [72, 158], look: "ash", drop: true },
        { at: 0.8, kind: "claw", mark: [79, 160], look: "ash", drop: true },
        { at: 1.4, kind: "imp", mark: [76, 158.5], from: "road", look: "tide" },
        { at: 2.0, kind: "claw", mark: [76, 164], look: "ash", drop: true },
        { at: 2.8, kind: "brute", mark: [78, 157], from: "road", look: "tide" },
        { at: 3.6, kind: "claw", mark: [81.5, 166], look: "ash", drop: true },
        { at: 4.4, kind: "caster", mark: [80, 158], from: "road", look: "rift" },
        { at: 5.4, kind: "imp", mark: [74, 160.5], from: "road", look: "tide" },
      ],
    },
    // the pier
    {
      area: "pier", cam: [78.75, 168, 1.62], look: [78.75, 200, 2], secs: 2.6, via: [[78.75, 158]], open: ["pier"],
      spawns: [
        { at: 0.3, kind: "imp", mark: [77, 184], look: "tide" },
        { at: 0.9, kind: "imp", mark: [80.5, 186], look: "tide" },
        { at: 1.5, kind: "caster", mark: [78.5, 190], look: "rift" },
        { at: 2.2, kind: "brute", mark: [79, 183], look: "tide" },
        { at: 3.0, kind: "claw", mark: [76, 181], look: "ash", drop: true },
        { at: 3.8, kind: "claw", mark: [82, 180], look: "ash", drop: true },
        { at: 4.6, kind: "imp", mark: [75.5, 187], look: "tide" },
        { at: 5.6, kind: "caster", mark: [82, 189], look: "rift" },
      ],
    },
    {
      area: "pier", cam: [78.75, 172, 1.62], look: [78.75, 196, 1.8], secs: 1.2, seal: ["pier"],
      spawns: [
        { at: 0.2, kind: "imp", mark: [76.5, 187], look: "ember" },
        { at: 0.7, kind: "imp", mark: [81, 188], look: "ember" },
        { at: 1.2, kind: "claw", mark: [79, 184], look: "ash", drop: true },
        { at: 1.8, kind: "brute", mark: [77.5, 190], look: "ember" },
        { at: 2.4, kind: "caster", mark: [80.5, 192], look: "rift" },
        { at: 3.0, kind: "claw", mark: [75.5, 183], look: "ash", drop: true },
        { at: 3.6, kind: "brute", mark: [81, 186.5], look: "ember" },
        { at: 4.4, kind: "claw", mark: [82.5, 183.5], look: "ash", drop: true },
        { at: 5.2, kind: "caster", mark: [76, 191], look: "rift" },
        { at: 6.0, kind: "imp", mark: [79, 189], look: "ember" },
      ],
    },
  ],
  boss: {
    cam: [78.75, 180, 1.62], look: [78.75, 206, 3.2], secs: 2.2, rift: "deep", mark: [78.75, 204], look2: "tide",
    summon: [
      { at: 0, kind: "imp", mark: [76.5, 196], from: "deep", look: "tide" },
      { at: 0, kind: "claw", mark: [81, 194], look: "ash", drop: true },
    ],
  },
};

export const MAPS: MapDef[] = [DOWNTOWN, HARBOUR];

/** Endless: wave `n` (1, 2, …) at a stop, made from the stop's own marks and rifts, more and faster as n grows. */
export function endlessWave(stop: Stop, n: number, rnd: () => number): Spawn[] {
  const marks = stop.spawns.map((s) => s);
  const count = Math.min(14, 2 + Math.floor(n * 0.75));
  const gap = Math.max(0.45, 1.5 - n * 0.06);
  const out: Spawn[] = [];
  for (let i = 0; i < count; i++) {
    const src = marks[i % marks.length];
    const r = rnd();
    let kind: Kind = "imp";
    if (n >= 3 && r < 0.22) kind = "claw";
    else if (n >= 4 && r < 0.38) kind = "caster";
    else if (n >= 6 && r < 0.5) kind = "brute";
    const jx = (rnd() - 0.5) * 2.4, jy = (rnd() - 0.5) * 2.4;
    const drop = kind === "claw" && rnd() < 0.6;
    out.push({
      at: 0.3 + i * gap,
      kind,
      mark: [src.mark[0] + (i >= marks.length ? jx : 0), src.mark[1] + (i >= marks.length ? jy : 0)],
      look: kind === "claw" ? "ash" : kind === "caster" ? "rift" : n > 10 && rnd() < 0.4 ? "ember" : src.look ?? "red",
      from: drop ? undefined : src.from,
      drop,
    });
  }
  return out;
}
