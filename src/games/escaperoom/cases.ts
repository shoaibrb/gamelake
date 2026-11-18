/**
 * The cases (plain data, shared by the tables Worker and the pages). A case is two rooms side by side, room 0 for the
 * first seat and room 1 for the second. Every lock sits in one room and is opened with a clue from the other room.
 *
 * Pictures: each room has a 360° view (`pano`) you look round, and close-ups you tap into, rendered in Blender from
 * CC0 models (scripts in /home/claude/tools/er/), served from /escape/<case>/<view>.webp. A view's `layers` are
 * pictures laid over it once a flag is set (a door open, a drawer pulled out), rendered from the same camera.
 * Spots are rectangles in % of the picture: a tap goes to a close-up (`go`), opens a lock (`lock`), shows a note
 * (`note`) or opens the hatch (`hatch`).
 */
export type Room = 0 | 1;
/** Where a lock or view is: a seat's own room, or 2 = the shared room both enter late in a hard case. */
export type Place = Room | 2;
export type LockKind =
  "digits" | "symbols" | "clock" | "compass" | "levers" | "item";
export type LockDef = {
  id: string;
  room: Place;
  /** shared-room locks: only this seat may work it (the other only sees the clue) */
  seat?: Room;
  /** the room whose bar gets `gives` (default: the lock's room; in the shared room, whoever opened it) */
  giveTo?: Room;
  kind: LockKind;
  /** the right answer: digits "4729", clock "8:20", compass "NEESW", levers "UDU" (up/down), item: the item's id */
  answer: string;
  /** symbol dials: the symbol on each dial (shown above it) */
  marks?: string[];
  /** flags that must be set first (e.g. the gear fitted before the clock can be set) */
  needs?: string[];
  /** flags set when it opens (besides its own id) */
  sets?: string[];
  /** items the room gets when it opens */
  gives?: string[];
  /** item locks: the item stays in your hands */
  keep?: boolean;
};
export type Spot = {
  /** x, y, w, h in % of the picture */
  r: [number, number, number, number];
  go?: string;
  lock?: string;
  note?: string;
  hatch?: true;
  /** the open door: tap to leave (the final step) */
  exit?: true;
  /** only while this flag is set / not set */
  when?: string;
  unless?: string;
  /** shared room: only this seat sees it */
  seat?: Room;
};
export type View = {
  id: string;
  room: Place;
  /** an item's close-up: opened from the bar while you hold it, whatever room you're in */
  item?: string;
  /** a 360° picture of the whole room (equirectangular; spots and layers in % of it, x = longitude) */
  pano?: true;
  /** where a 360° view starts looking (degrees of longitude from the picture's middle) */
  yaw?: number;
  /** where Back goes from a close-up */
  back?: string;
  /** `brief`: only for a moment after the flag is set here (a container opening to show what was inside, then closing) */
  layers?: {
    img: string;
    when: string;
    r: [number, number, number, number];
    brief?: true;
    /** only while this flag is not set (a lit-room state hidden once the lights go out) */
    unless?: string;
    /** only for the seat holding this item (UV torch, magnifier) */
    held?: string;
    /** shared room: only this seat sees it */
    seat?: Room;
  }[];
  /** other base pictures, the last one whose flag is set wins (the room with its lights out) */
  alt?: { when: string; img: string }[];
  spots: Spot[];
};
export type CaseDef = {
  id: string;
  /** minutes for 3 stars */
  par: number;
  /** what each seat starts holding */
  start?: [string[], string[]];
  items: string[];
  locks: LockDef[];
  views: View[];
  /** both handles turned within a few seconds of each other once these are set (`ms`: the window, default TOGETHER_MS) */
  final: { needs: string[]; ms?: number };
  /**
   * The hard case: 3 wrong codes lock that lock for LOCKOUT_MS, hints open HINT_DELAY_MS after a lock is first reachable
   * and each one adds HINT_COST_MS to the time, no glow on hotspots, a Hard badge. Cases without it play as they always did.
   */
  hard?: true;
  /** a third room both can enter: the flag that lets each seat in (room 0's, room 1's) */
  shared?: { enter: [string, string] };
  /** two items held together make a third */
  combos?: { a: string; b: string; makes: string }[];
  /** the picture on its case file */
  cover: string;
  /** accent colours for the case's cards */
  look: { ink: string; paper: string; accent: string; deep: string };
};

/* ---------------- Case 1: The Clockmaker's House ---------------- */
// Room 0: the Study. Room 1: the Workshop. The hatch is in the wall between them.
const clockmaker: CaseDef = {
  id: "clockmaker",
  cover: "/covers/escaperoom.webp",
  par: 18,
  items: ["gear", "key", "slide", "lever"],
  locks: [
    // the Workshop's tool chest: the hours on the Study's four wall clocks, biggest clock first
    { id: "chest", room: 1, kind: "digits", answer: "4729", gives: ["gear"] },
    // the Study's grandfather clock: fit the gear, then set the time on the Workshop's blueprint
    { id: "gearIn", room: 0, kind: "item", answer: "gear" },
    {
      id: "grand",
      room: 0,
      kind: "clock",
      answer: "8:20",
      needs: ["gearIn"],
      gives: ["key"],
    },
    // the Study's desk drawer: one dial per symbol; the Workshop's jar shelf says which digit each symbol is
    {
      id: "drawer",
      room: 0,
      kind: "symbols",
      answer: "1368",
      marks: ["moon", "star", "club", "diamond"],
      gives: ["slide"],
    },
    // the Workshop's cabinet opens with the key; the microscope reads the slide
    { id: "cabinet", room: 1, kind: "item", answer: "key", gives: ["lever"] },
    { id: "scope", room: 1, kind: "item", answer: "slide" },
    // the Study's door: a compass dial, the order read off the slide under the Workshop's microscope
    { id: "sdoor", room: 0, kind: "compass", answer: "NEESW" },
    // the Workshop's door: fit the handle, then set the three levers as the Study's lamps (lit = up)
    { id: "leverIn", room: 1, kind: "item", answer: "lever" },
    { id: "wdoor", room: 1, kind: "levers", answer: "UDU", needs: ["leverIn"] },
  ],
  // generated by /home/claude/tools/er/gencase.py from the Blender cameras (spots) and render diffs (layers)
  views: [
    {
      id: "study",
      room: 0,
      pano: true,
      yaw: -45,
      layers: [
        { img: "study_gearIn", when: "gearIn", r: [56.67, 46.13, 1.45, 2.96] },
        { img: "study_grand", when: "grand", r: [52.65, 34.31, 10.68, 23.37] },
        { img: "study_sdoor", when: "sdoor", r: [82.29, 37.73, 10.73, 41.37] },
      ],
      spots: [
        { r: [29.77, 37.97, 15.35, 11.01], go: "s1clocks" },
        { r: [28.98, 58.15, 17.04, 16.41], go: "s1desk" },
        { r: [54.9, 37.9, 6.33, 35.17], go: "s2clock" },
        { r: [82.91, 38.71, 9.18, 30.76], go: "s3door", unless: "sdoor" },
        { r: [82.91, 38.71, 9.18, 30.76], exit: true, when: "sdoor" },
        { r: [12.9, 47.26, 5.4, 11.03], hatch: true },
        { r: [0.7, 41.41, 8.71, 11.67], go: "s4lamps" },
      ],
    },
    {
      id: "workshop",
      room: 1,
      pano: true,
      yaw: -45,
      layers: [
        {
          img: "workshop_leverIn",
          when: "leverIn",
          r: [84.15, 56.19, 1.09, 4.95],
        },
        {
          img: "workshop_wdoor",
          when: "wdoor",
          r: [81.71, 34.51, 11.2, 43.62],
        },
      ],
      spots: [
        { r: [40.42, 48.64, 6.09, 11.54], go: "w1chest" },
        { r: [26.83, 42.17, 4.54, 13.18], go: "w1blue" },
        { r: [64.98, 39.79, 8.14, 32.06], go: "w2jars" },
        { r: [53.77, 55.23, 3.6, 10.26], go: "w2scope" },
        { r: [82.91, 38.71, 9.18, 30.76], go: "w3door", unless: "wdoor" },
        { r: [82.91, 38.71, 9.18, 30.76], exit: true, when: "wdoor" },
        { r: [6.7, 47.26, 5.4, 11.03], hatch: true },
        { r: [15.1, 42.61, 9.35, 30.21], go: "w4cab" },
      ],
    },
    { id: "s1clocks", room: 0, back: "study", spots: [] },
    {
      id: "s1desk",
      room: 0,
      back: "study",
      layers: [
        {
          img: "s1desk_drawer",
          when: "drawer",
          r: [0.0, 0.0, 100.0, 100.0],
          brief: true,
        },
      ],
      spots: [{ r: [9.9, 47.1, 80.2, 18.8], lock: "drawer", unless: "drawer" }],
    },
    {
      id: "s2clock",
      room: 0,
      back: "study",
      layers: [
        {
          img: "s2clock_gearIn",
          when: "gearIn",
          r: [35.78, 24.83, 12.11, 10.42],
        },
        { img: "s2clock_grand", when: "grand", r: [35.78, 14.75, 26.22, 20.5] },
      ],
      spots: [
        { r: [40.9, 14.2, 20.3, 10.4], lock: "gearIn", unless: "gearIn" },
        {
          r: [40.9, 14.2, 20.3, 10.4],
          lock: "grand",
          when: "gearIn",
          unless: "grand",
        },
      ],
    },
    {
      id: "s3door",
      room: 0,
      back: "study",
      spots: [{ r: [27.6, 27.2, 44.7, 34.2], lock: "sdoor", unless: "sdoor" }],
    },
    { id: "s4lamps", room: 0, back: "study", spots: [] },
    {
      id: "w1chest",
      room: 1,
      back: "workshop",
      layers: [
        {
          img: "w1chest_chest",
          when: "chest",
          r: [0.0, 0.0, 100.0, 100.0],
          brief: true,
        },
      ],
      spots: [{ r: [11.5, 31.2, 76.9, 28.3], lock: "chest", unless: "chest" }],
    },
    { id: "w1blue", room: 1, back: "workshop", spots: [] },
    { id: "w2jars", room: 1, back: "workshop", spots: [] },
    {
      id: "w2scope",
      room: 1,
      back: "workshop",
      layers: [
        { img: "w2scope_scope", when: "scope", r: [43.89, 39.42, 5.89, 4.58] },
      ],
      spots: [
        { r: [30.7, 4.1, 42.3, 75.1], lock: "scope", unless: "scope" },
        { r: [30.7, 4.1, 42.3, 75.1], note: "slide", when: "scope" },
      ],
    },
    {
      id: "w3door",
      room: 1,
      back: "workshop",
      layers: [
        {
          img: "w3door_leverIn",
          when: "leverIn",
          r: [6.0, 64.58, 13.33, 34.0],
        },
        { img: "w3door_wdoor", when: "wdoor", r: [0.0, 0.0, 100.0, 100.0] },
      ],
      spots: [
        { r: [4.6, 60.2, 18.7, 14.5], lock: "leverIn", unless: "leverIn" },
        {
          r: [37.7, 14.5, 62.3, 37.7],
          lock: "wdoor",
          when: "leverIn",
          unless: "wdoor",
        },
      ],
    },
    {
      id: "w4cab",
      room: 1,
      back: "workshop",
      layers: [
        {
          img: "w4cab_cabinet",
          when: "cabinet",
          r: [10.67, 53.58, 89.33, 46.42],
          brief: true,
        },
      ],
      spots: [
        { r: [53.1, 37.0, 13.5, 15.2], lock: "cabinet", unless: "cabinet" },
      ],
    },
  ],
  final: { needs: ["sdoor", "wdoor"] },
  look: {
    ink: "#1c140a",
    paper: "#e8d6a8",
    accent: "#b8862f",
    deep: "#0b1d15",
  },
};

// Case 2: two sleeping compartments on the overnight express (Compartment 7 = room 0, Compartment 8 = room 1);
// things pass under the connecting door, and the two corridor doors open together
const sleeper: CaseDef = {
  id: "sleeper",
  cover: "/escape/sleeper/cover.webp",
  par: 20,
  items: ["bulb", "key", "ticket", "fuse"],
  locks: [
    // Compartment 8's trunk: its label says 3, row 3 of Compartment 7's timetable is Wien at 21:47
    { id: "trunk", room: 1, kind: "digits", answer: "2147", gives: ["bulb"] },
    // Compartment 7's reading lamp takes the bulb; lit, its shade throws 11:40 onto the table
    { id: "lamp", room: 0, kind: "item", answer: "bulb" },
    // Compartment 8's pocket watch, set to that time, opens on a key
    { id: "watch", room: 1, kind: "clock", answer: "11:40", gives: ["key"] },
    // Compartment 7's strongbox: one dial per symbol, left to right as seen; the suitcase tags in 8 give the digits
    {
      id: "strongbox",
      room: 0,
      kind: "symbols",
      answer: "4825",
      marks: ["diamond", "club", "star", "moon"],
      gives: ["ticket"],
    },
    // the key opens Compartment 7's washstand: a fuse inside, and 8 -> 3906 scratched under the lid
    { id: "washstand", room: 0, kind: "item", answer: "key", gives: ["fuse"] },
    // Compartment 8's ticket punch marks the ticket: holes high, low, high = Compartment 7's levers
    { id: "punch", room: 1, kind: "item", answer: "ticket" },
    // the fuse powers Compartment 8's keypad
    { id: "fusebox", room: 1, kind: "item", answer: "fuse" },
    { id: "adoor", room: 0, kind: "levers", answer: "UDU" },
    {
      id: "bdoor",
      room: 1,
      kind: "digits",
      answer: "3906",
      needs: ["fusebox"],
    },
  ],
  // generated by tools/er/gencase_sleeper.py from the Blender cameras (spots) and render diffs (layers)
  views: [
    {
      id: "c7",
      room: 0,
      pano: true,
      yaw: -135,
      layers: [
        { img: "c7_lamp", when: "lamp", r: [2.8, 54.66, 20.04, 18.03] },
        {
          img: "c7_washstand",
          when: "washstand",
          r: [74.53, 51.3, 8.97, 16.44],
        },
        { img: "c7_adoor", when: "adoor", r: [55.58, 32.55, 14.22, 48.34] },
      ],
      spots: [
        { r: [15.39, 56.31, 3.69, 12.93], go: "c7lamp" },
        { r: [39.5, 25.29, 7.33, 12.99], go: "c7box" },
        { r: [74.42, 59.86, 9.0, 21.94], go: "c7wash" },
        { r: [94.14, 41.12, 5.11, 15.54], go: "c7time" },
        { r: [55.28, 32.94, 14.45, 45.64], go: "c7door", unless: "adoor" },
        { r: [55.28, 32.94, 14.45, 45.64], exit: true, when: "adoor" },
        { r: [83.93, 34.82, 10.73, 43.57], hatch: true },
      ],
    },
    {
      id: "c8",
      room: 1,
      pano: true,
      yaw: 135,
      layers: [
        { img: "c8_punch", when: "punch", r: [80.83, 68.49, 3.92, 3.74] },
        { img: "c8_fusebox", when: "fusebox", r: [27.07, 48.73, 12.08, 14.65] },
        { img: "c8_bdoor", when: "bdoor", r: [30.58, 32.55, 14.22, 48.34] },
      ],
      spots: [
        { r: [52.37, 22.77, 11.79, 15.75], go: "c8trunk" },
        { r: [50.94, 60.26, 9.71, 12.72], go: "c8tags" },
        { r: [17.58, 40.01, 3.6, 10.07], go: "c8watch" },
        { r: [81.08, 63.01, 4.52, 7.54], go: "c8punch" },
        { r: [26.0, 46.04, 4.07, 10.44], go: "c8fuse" },
        { r: [30.28, 32.94, 14.45, 45.64], go: "c8door", unless: "bdoor" },
        { r: [30.28, 32.94, 14.45, 45.64], exit: true, when: "bdoor" },
        { r: [5.34, 34.82, 10.73, 43.57], hatch: true },
      ],
    },
    {
      id: "c7lamp",
      room: 0,
      back: "c7",
      layers: [
        { img: "c7lamp_lamp", when: "lamp", r: [0.0, 0.0, 100.0, 100.0] },
      ],
      spots: [{ r: [53.8, 0, 46.2, 63.7], lock: "lamp", unless: "lamp" }],
    },
    {
      id: "c7box",
      room: 0,
      back: "c7",
      layers: [
        {
          img: "c7box_strongbox",
          when: "strongbox",
          r: [0.0, 0.0, 100.0, 100.0],
          brief: true,
        },
      ],
      spots: [
        { r: [8.5, 18.6, 83.1, 57.6], lock: "strongbox", unless: "strongbox" },
      ],
    },
    {
      id: "c7wash",
      room: 0,
      back: "c7",
      layers: [
        {
          img: "c7wash_washstand",
          when: "washstand",
          r: [0.0, 0.0, 100.0, 100.0],
        },
      ],
      spots: [
        { r: [3.2, 47.7, 93.6, 52.3], lock: "washstand", unless: "washstand" },
      ],
    },
    { id: "c7time", room: 0, back: "c7", spots: [] },
    {
      id: "c7door",
      room: 0,
      back: "c7",
      layers: [
        { img: "c7door_adoor", when: "adoor", r: [0.0, 0.0, 100.0, 100.0] },
      ],
      spots: [{ r: [17.8, 39.1, 64.4, 27.0], lock: "adoor", unless: "adoor" }],
    },
    {
      id: "c8trunk",
      room: 1,
      back: "c8",
      layers: [
        {
          img: "c8trunk_trunk",
          when: "trunk",
          r: [0.0, 0.0, 100.0, 100.0],
          brief: true,
        },
      ],
      spots: [{ r: [7.7, 26.4, 81.6, 22.3], lock: "trunk", unless: "trunk" }],
    },
    { id: "c8tags", room: 1, back: "c8", spots: [] },
    {
      id: "c8watch",
      room: 1,
      back: "c8",
      layers: [
        {
          img: "c8watch_watch",
          when: "watch",
          r: [37.22, 85.42, 35.22, 11.25],
          brief: true,
        },
      ],
      spots: [{ r: [28.5, 35.9, 43.1, 42.0], lock: "watch", unless: "watch" }],
    },
    {
      id: "c8punch",
      room: 1,
      back: "c8",
      layers: [
        {
          img: "c8punch_punch",
          when: "punch",
          r: [25.44, 56.92, 49.33, 16.58],
        },
      ],
      spots: [{ r: [21.8, 10.1, 56.4, 48.1], lock: "punch", unless: "punch" }],
    },
    {
      id: "c8fuse",
      room: 1,
      back: "c8",
      layers: [
        {
          img: "c8fuse_fusebox",
          when: "fusebox",
          r: [38.22, 35.67, 11.89, 23.92],
        },
      ],
      spots: [
        { r: [7.4, 14.4, 77.5, 73.6], lock: "fusebox", unless: "fusebox" },
      ],
    },
    {
      id: "c8door",
      room: 1,
      back: "c8",
      layers: [
        {
          img: "c8door_fusebox",
          when: "fusebox",
          r: [31.11, 25.92, 37.78, 46.08],
        },
        { img: "c8door_bdoor", when: "bdoor", r: [0.0, 0.0, 100.0, 100.0] },
      ],
      spots: [
        { r: [28.7, 36.4, 42.6, 39.4], note: "nopower", unless: "fusebox" },
        {
          r: [28.7, 36.4, 42.6, 39.4],
          lock: "bdoor",
          when: "fusebox",
          unless: "bdoor",
        },
      ],
    },
  ],
  final: { needs: ["adoor", "bdoor"] },
  look: {
    ink: "#1d0a0e",
    paper: "#ecd9b0",
    accent: "#c69a3c",
    deep: "#2a0a12",
  },
};

// Case 3: two suites of a 1920s grand hotel (Suite 214 = room 0, Suite 215 = room 1); things go up and down the
// dumbwaiter in the shared wall, and the two corridor doors open together
const suite: CaseDef = {
  id: "suite",
  cover: "/escape/suite/cover.webp",
  par: 22,
  items: ["corkscrew", "monocle", "key", "roomkey"],
  locks: [
    // 214's telephone: room service is the first figure of each price circled on 215's menu; a corkscrew comes up
    {
      id: "phone",
      room: 0,
      kind: "digits",
      answer: "3162",
      gives: ["corkscrew"],
    },
    // 215's champagne: uncorked, it holds a note asking for a wake-up call at 4:35
    { id: "champagne", room: 1, kind: "item", answer: "corkscrew" },
    // 214's mantel clock set to 4:35: its plinth drawer opens on a monocle
    { id: "clock", room: 0, kind: "clock", answer: "4:35", gives: ["monocle"] },
    // the monocle reads the score card tucked in 215's photograph: a number per suit
    { id: "photo", room: 1, kind: "item", answer: "monocle" },
    // 214's jewellery box: suit dials, left to right as seen; it holds a small key
    {
      id: "jewelbox",
      room: 0,
      kind: "symbols",
      answer: "1749",
      marks: ["heart", "spade", "club", "diamond"],
      gives: ["key"],
    },
    // the key opens 215's wardrobe, with a safe inside; the code is written in lipstick on 214's sunburst mirror
    { id: "wardrobe", room: 1, kind: "item", answer: "key" },
    {
      id: "safe",
      room: 1,
      kind: "digits",
      answer: "2580",
      needs: ["wardrobe"],
      gives: ["roomkey"],
    },
    // 214's door takes the room key; 215's door has a compass rose, the route on the fire-escape plan in 214
    { id: "door214", room: 0, kind: "item", answer: "roomkey" },
    { id: "door215", room: 1, kind: "compass", answer: "WNNES" },
  ],
  // generated by tools/er/gencase_suite.py from the Blender cameras (spots) and render diffs (layers)
  views: [
    {
      id: "s214",
      room: 0,
      pano: true,
      yaw: -131,
      layers: [
        { img: "s214_phone", when: "phone", r: [32.49, 55.53, 5.29, 4.72] },
        {
          img: "s214_door214",
          when: "door214",
          r: [50.78, 32.55, 14.42, 48.47],
        },
      ],
      spots: [
        { r: [32.4, 54.28, 3.62, 7.2], go: "p4phone" },
        { r: [31.03, 33.32, 13.06, 25.82], go: "p4mirror" },
        { r: [23.93, 53.83, 4.24, 7.2], go: "p4clock" },
        { r: [94.03, 56.34, 4.42, 7.2], go: "p4jewel" },
        { r: [67.13, 41.89, 5.74, 10.26], go: "p4plan" },
        { r: [51.79, 34.24, 9.32, 39.02], go: "p4door", unless: "door214" },
        { r: [51.79, 34.24, 9.32, 39.02], exit: true, when: "door214" },
        { r: [77.96, 48.51, 7.13, 14.48], hatch: true },
      ],
    },
    {
      id: "s215",
      room: 1,
      pano: true,
      yaw: 49,
      layers: [
        {
          img: "s215_champagne",
          when: "champagne",
          r: [73.88, 63.02, 1.47, 2.44],
        },
        { img: "s215_photo", when: "photo", r: [48.55, 58.46, 1.58, 3.12] },
        {
          img: "s215_door215",
          when: "door215",
          r: [15.09, 32.55, 11.85, 49.15],
        },
      ],
      spots: [
        { r: [68.29, 57.46, 4.35, 10.81], go: "p5menu" },
        { r: [72.48, 50.87, 3.6, 12.83], go: "p5bottle" },
        { r: [46.97, 55.17, 3.6, 7.2], go: "p5photo" },
        { r: [75.51, 30.24, 12.51, 46.52], go: "p5wardrobe" },
        { r: [16.11, 34.24, 9.32, 39.02], go: "p5door", unless: "door215" },
        { r: [16.11, 34.24, 9.32, 39.02], exit: true, when: "door215" },
        { r: [92.13, 48.51, 7.13, 14.48], hatch: true },
      ],
    },
    {
      id: "p4phone",
      room: 0,
      back: "s214",
      layers: [
        {
          img: "p4phone_phone",
          when: "phone",
          r: [15.67, 14.25, 84.33, 51.75],
        },
      ],
      spots: [{ r: [14.0, 29.8, 71.7, 36.2], lock: "phone", unless: "phone" }],
    },
    { id: "p4mirror", room: 0, back: "s214", spots: [] },
    {
      id: "p4clock",
      room: 0,
      back: "s214",
      layers: [
        {
          img: "p4clock_clock",
          when: "clock",
          r: [12.11, 52.0, 81.89, 39.17],
          brief: true,
        },
      ],
      spots: [{ r: [1.0, 28.7, 97.9, 48.3], lock: "clock", unless: "clock" }],
    },
    {
      id: "p4jewel",
      room: 0,
      back: "s214",
      layers: [
        {
          img: "p4jewel_jewelbox",
          when: "jewelbox",
          r: [0.0, 0.0, 100.0, 100.0],
          brief: true,
        },
      ],
      spots: [
        { r: [0, 27.0, 100, 57.8], lock: "jewelbox", unless: "jewelbox" },
      ],
    },
    { id: "p4plan", room: 0, back: "s214", spots: [] },
    {
      id: "p4door",
      room: 0,
      back: "s214",
      layers: [
        { img: "p4door_door214", when: "door214", r: [0.0, 0.0, 100.0, 100.0] },
      ],
      spots: [
        { r: [59.2, 45.4, 40.8, 19.3], lock: "door214", unless: "door214" },
      ],
    },
    { id: "p5menu", room: 1, back: "s215", spots: [] },
    {
      id: "p5bottle",
      room: 1,
      back: "s215",
      layers: [
        {
          img: "p5bottle_champagne",
          when: "champagne",
          r: [35.89, 63.0, 22.44, 35.75],
        },
      ],
      spots: [
        { r: [27.4, 0, 50.3, 79.4], lock: "champagne", unless: "champagne" },
      ],
    },
    {
      id: "p5photo",
      room: 1,
      back: "s215",
      layers: [
        {
          img: "p5photo_photo",
          when: "photo",
          r: [47.67, 48.75, 41.44, 31.17],
        },
      ],
      spots: [{ r: [10.4, 8.9, 79.1, 70.2], lock: "photo", unless: "photo" }],
    },
    {
      id: "p5wardrobe",
      room: 1,
      back: "s215",
      layers: [
        {
          img: "p5wardrobe_wardrobe",
          when: "wardrobe",
          r: [0.0, 0.0, 100.0, 100.0],
        },
        {
          img: "p5wardrobe_safe",
          when: "safe",
          r: [0.0, 0.0, 100.0, 100.0],
          brief: true,
        },
      ],
      spots: [
        { r: [9.3, 0, 81.3, 100], lock: "wardrobe", unless: "wardrobe" },
        {
          r: [50.6, 69.3, 30.3, 27.5],
          lock: "safe",
          when: "wardrobe",
          unless: "safe",
        },
      ],
    },
    {
      id: "p5door",
      room: 1,
      back: "s215",
      layers: [
        { img: "p5door_door215", when: "door215", r: [0.0, 0.0, 100.0, 100.0] },
      ],
      spots: [
        { r: [13.9, 37.9, 23.5, 28.7], lock: "door215", unless: "door215" },
      ],
    },
  ],
  final: { needs: ["door214", "door215"] },
  look: {
    ink: "#0c0c0e",
    paper: "#efe4c8",
    accent: "#d4a845",
    deep: "#06241f",
  },
};

/* ---------------- Case 4: The Night Gallery (hard) ---------------- */
// Room 0: the East Gallery (player A). Room 1: the guard's office (player B). Room 2: the Strongroom, shared, entered
// once each side's way in is open; both stand in the same picture but see different overlays (`seat`).
// Things pass through the brass lost-property slot (hatch); the talk device is the guard's radio. Three phases:
// 1 the lit rooms, 2 the alarm (ngAlarm) cuts the lights (`dark`: `alt` pictures, UV-only layers `held: "uv"`),
// 3 the Strongroom. Every code needs both rooms: one holds the values, the other the order or which ones count.
//
// Exhibits (invented paintings, clockwise from the gallery door): 1 Harbour at Dusk #512 (silver frame, signed 6),
// 2 The Copper Kettle #188 (gold, signed 3), 3 Moon over Fields #417, 4 Orchard in Rain #046 (gold, signed 8),
// 5 The Lighthouse Keeper #264, 6 Blue Vase #092 (silver), 7 The Clocktower #379 (gold, signed 2), 8 Winter Market #603,
// 9 Sailing Boats #857 (silver). The display case's plaque is #305.
//
// Codes (all sayable on the code pad):
//  1 ngDrawer  office  382    gold frames' signatures, "from the door, clockwise" (office note). Decoy: silver frame signed 6
//  2 ngMap     gallery SWWN   patrol arrows ↑→→↓ on the office CCTV, camera faces the sculpture door; the gallery's floor
//                             rose puts that door south, so screen-up = S, screen-right = W
//  3 ngCase    gallery 9:45   ticket halves A + B = full ticket stamped 9:45. Decoy: the office wall clock (2:10)
//  4 ngCctv    office  2648   feeds 02:14 Moon, 02:09 Winter Market, 02:21 Sailing Boats, 02:03 Lighthouse Keeper; first
//                             digit of each plaque in time order. 5 decoy plaques
//  5 ngAlarm   gallery UUDUD  magnifier (lens + rim, made in the gallery) on the office's fire-panel manual: the tiny print.
//                             Decoy: the big print's test pattern DUDUD. Lights out, the UV torch drops into the office box
//  6 ngPlinth  gallery NEENW  UV footprints with no arrows (gallery floor); the office floor plan under UV marks the west
//                             door IN. Read from the other end it would be ESWWS
//  7 ngSafe    office  2516   gallery glass under UV: 2516 written mirrored, and 7043 written plainly (decoy); the guard's
//                             notebook: "he always wrote backwards"
//  8 ngFrame   gallery 925    dials eye · sun · crown; office key cabinet under UV: eye over empty hook 9, sun over 2, crown
//                             over 5. Decoys: moon over hook 7 (not empty), empty hook 11 unmarked
//  9 ngOdoor   office  item   passcard from the gallery → the office player enters the Strongroom
// 10 ngGdoor   gallery item   brass key from the office → the gallery player enters the Strongroom
// 11 ngBoxes   shared  714    boxes engraved with symbols; A sees their numbers (star 7, club 1, heart 4, …), B sees
//                             chalked times on the pried ones (star 02:26, club 02:31, heart 02:35). Decoy: spade scratched
// 12 ngMural   shared  3816   calling card: crown eye feather sun; A sees the mural's symbols at N E S W (eye N, crown E,
//                             sun S, feather W; moon and star in the corners), B sees the numbers there (N 8, E 3, S 6, W 1)
// 13 ngVault   shared  2864   night log riddle: the last figure of the drawer, the screens, the safe and the boxes (1, 4, 7, 11)
// 14 ngLevers  shared  UDDUDU A alone sees the sequence (once the mural opens); B sets it; then both pull within 2 s
// Items through the slot: ticket half B, magnifier, UV torch, passcard, brass key.
//
// Views: placeholder rectangles until the renders exist; gencase_gallery.py (the escape room art tools) rewrites them from the
// Blender cameras (spots) and render diffs (layers), like Case 3.
const gallery: CaseDef = {
  id: "gallery",
  cover: "/escape/gallery/cover.webp",
  par: 35,
  hard: true,
  start: [["ticketA"], []],
  items: ["ticketA", "ticketB", "admission", "lens", "rim", "magnifier", "uv", "log", "passcard", "brasskey", "card"],
  combos: [
    { a: "ticketA", b: "ticketB", makes: "admission" },
    { a: "lens", b: "rim", makes: "magnifier" },
  ],
  shared: { enter: ["ngGdoor", "ngOdoor"] },
  locks: [
    // phase 1
    { id: "ngDrawer", room: 1, kind: "digits", answer: "382", gives: ["ticketB"] },
    { id: "ngMap", room: 0, kind: "compass", answer: "SWWN", gives: ["lens"] },
    { id: "ngCase", room: 0, kind: "clock", answer: "9:45", gives: ["rim"] },
    { id: "ngCctv", room: 1, kind: "digits", answer: "2648" },
    { id: "ngAlarm", room: 0, kind: "levers", answer: "UUDUD", sets: ["dark"], gives: ["uv"], giveTo: 1 },
    // phase 2: the lights are out
    { id: "ngPlinth", room: 0, kind: "compass", answer: "NEENW", needs: ["dark"], gives: ["log"] },
    { id: "ngSafe", room: 1, kind: "digits", answer: "2516", needs: ["dark"], gives: ["brasskey"] },
    { id: "ngFrame", room: 0, kind: "symbols", answer: "925", marks: ["eye", "sun", "crown"], needs: ["dark"], gives: ["passcard"] },
    { id: "ngOdoor", room: 1, kind: "item", answer: "passcard", needs: ["dark"] },
    { id: "ngGdoor", room: 0, kind: "item", answer: "brasskey", needs: ["dark"] },
    // phase 3: the Strongroom
    { id: "ngBoxes", room: 2, kind: "digits", answer: "714", gives: ["card"] },
    { id: "ngMural", room: 2, kind: "digits", answer: "3816", needs: ["ngBoxes"] },
    { id: "ngVault", room: 2, kind: "digits", answer: "2864", needs: ["ngBoxes"] },
    { id: "ngLevers", room: 2, seat: 1, kind: "levers", answer: "UDDUDU", needs: ["ngMural", "ngVault"] },
  ],
  views: [
    /* ---- the East Gallery ---- */
    {
      id: "gallery",
      room: 0,
      pano: true,
      yaw: -45,
      alt: [{ when: "dark", img: "gallery_dark" }],
      layers: [
        { img: "gallery_ngMap", when: "ngMap", r: [30, 52, 10, 14], unless: "dark" },
        { img: "gallery_ngCase", when: "ngCase", r: [46, 40, 8, 18], unless: "dark" },
        { img: "gallery_dark_ngPlinth", when: "ngPlinth", r: [60, 50, 10, 16] },
        { img: "gallery_dark_ngGdoor", when: "ngGdoor", r: [84, 30, 12, 40] },
      ],
      spots: [
        { r: [8, 34, 24, 18], go: "g_north" },
        { r: [36, 34, 24, 18], go: "g_east" },
        { r: [62, 34, 20, 18], go: "g_west" },
        { r: [46, 42, 8, 16], go: "g_case" },
        { r: [30, 54, 10, 12], go: "g_map" },
        { r: [40, 78, 20, 16], go: "g_rose" },
        { r: [22, 40, 6, 10], go: "g_alarm" },
        { r: [60, 52, 10, 14], go: "g_plinth" },
        { r: [84, 30, 12, 40], go: "g_door" },
        { r: [3, 50, 5, 6], hatch: true },
      ],
    },
    {
      id: "g_north",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_north_dark" }],
      spots: [
        { r: [6, 30, 26, 30], go: "g_p1" },
        { r: [37, 30, 26, 30], go: "g_p2" },
      ],
    },
    {
      id: "g_east",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_east_dark" }],
      spots: [
        { r: [6, 30, 26, 30], go: "g_p4" },
        { r: [37, 30, 26, 30], go: "g_frame" },
      ],
    },
    {
      id: "g_west",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_west_dark" }],
      spots: [{ r: [6, 30, 26, 30], go: "g_p7" }],
    },
    { id: "g_p1", room: 0, back: "g_north", alt: [{ when: "dark", img: "g_p1_dark" }], spots: [] },
    { id: "g_p2", room: 0, back: "g_north", alt: [{ when: "dark", img: "g_p2_dark" }], spots: [] },
    { id: "g_p4", room: 0, back: "g_east", alt: [{ when: "dark", img: "g_p4_dark" }], spots: [] },
    { id: "g_p7", room: 0, back: "g_west", alt: [{ when: "dark", img: "g_p7_dark" }], spots: [] },
    {
      id: "g_frame",
      room: 0,
      back: "g_east",
      alt: [{ when: "dark", img: "g_frame_dark" }],
      layers: [{ img: "g_frame_ngFrame", when: "ngFrame", r: [0, 0, 100, 100], brief: true }],
      spots: [{ r: [30, 70, 40, 16], lock: "ngFrame", unless: "ngFrame" }],
    },
    {
      id: "g_case",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_case_dark" }],
      layers: [
        { img: "g_case_ngCase", when: "ngCase", r: [0, 0, 100, 100], brief: true },
        // the glass under the UV torch: 2516 written mirrored, 7043 plainly
        { img: "g_case_uv", when: "dark", held: "uv", r: [0, 0, 100, 60] },
      ],
      spots: [{ r: [30, 30, 40, 30], lock: "ngCase", unless: "ngCase" }],
    },
    {
      id: "g_map",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_map_dark" }],
      layers: [{ img: "g_map_ngMap", when: "ngMap", r: [0, 0, 100, 100], brief: true }],
      spots: [{ r: [25, 55, 50, 20], lock: "ngMap", unless: "ngMap" }],
    },
    {
      id: "g_rose",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_rose_dark" }],
      // the thief's footprints, only under the UV torch, with no arrows
      layers: [{ img: "g_rose_uv", when: "dark", held: "uv", r: [0, 0, 100, 100] }],
      spots: [],
    },
    {
      id: "g_alarm",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_alarm_dark" }],
      spots: [{ r: [20, 40, 60, 30], lock: "ngAlarm", unless: "ngAlarm" }],
    },
    {
      id: "g_plinth",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_plinth_dark" }],
      layers: [{ img: "g_plinth_ngPlinth", when: "ngPlinth", r: [0, 0, 100, 100], brief: true }],
      spots: [{ r: [25, 45, 50, 25], lock: "ngPlinth", unless: "ngPlinth" }],
    },
    {
      id: "g_door",
      room: 0,
      back: "gallery",
      alt: [{ when: "dark", img: "g_door_dark" }],
      layers: [{ img: "g_door_ngGdoor", when: "ngGdoor", r: [0, 0, 100, 100] }],
      spots: [
        { r: [40, 45, 20, 15], lock: "ngGdoor", unless: "ngGdoor" },
        { r: [10, 5, 80, 90], go: "strong", when: "ngGdoor" },
      ],
    },
    /* ---- the guard's office ---- */
    {
      id: "office",
      room: 1,
      pano: true,
      yaw: -45,
      alt: [{ when: "dark", img: "office_dark" }],
      layers: [
        { img: "office_ngDrawer", when: "ngDrawer", r: [40, 60, 12, 10], unless: "dark" },
        { img: "office_dark_ngSafe", when: "ngSafe", r: [70, 36, 10, 16] },
        { img: "office_dark_ngOdoor", when: "ngOdoor", r: [84, 30, 12, 40] },
      ],
      spots: [
        { r: [36, 52, 20, 14], go: "o_desk" },
        { r: [8, 30, 26, 22], go: "o_cctv" },
        { r: [58, 30, 12, 24], go: "o_cabinet" },
        { r: [72, 36, 8, 14], go: "o_safe" },
        { r: [24, 30, 8, 18], go: "o_plan" },
        { r: [62, 58, 8, 10], go: "o_box" },
        { r: [84, 30, 12, 40], go: "o_door" },
        { r: [94, 50, 5, 6], hatch: true },
      ],
    },
    {
      id: "o_desk",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_desk_dark" }],
      layers: [{ img: "o_desk_ngDrawer", when: "ngDrawer", r: [0, 40, 100, 60] }],
      spots: [
        { r: [10, 20, 25, 15], note: "ngSticky" },
        { r: [25, 60, 50, 20], lock: "ngDrawer", unless: "ngDrawer" },
        // the guard's notebook, in the open drawer
        { r: [25, 60, 50, 20], note: "ngNotebook", when: "ngDrawer" },
      ],
    },
    {
      id: "o_cctv",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_cctv_dark" }],
      layers: [{ img: "o_cctv_ngCctv", when: "ngCctv", r: [0, 60, 100, 40] }],
      spots: [
        { r: [5, 5, 40, 25], note: "ngBezel" },
        { r: [30, 70, 40, 15], lock: "ngCctv", unless: "ngCctv" },
        { r: [30, 70, 40, 25], go: "o_manual", when: "ngCctv" },
      ],
    },
    {
      id: "o_manual",
      room: 1,
      back: "o_cctv",
      alt: [{ when: "dark", img: "o_manual_dark" }],
      // the tiny print, readable only through the magnifier
      layers: [{ img: "o_manual_fine", when: "ngCctv", held: "magnifier", r: [10, 70, 80, 20] }],
      spots: [],
    },
    {
      id: "o_cabinet",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_cabinet_dark" }],
      layers: [{ img: "o_cabinet_uv", when: "dark", held: "uv", r: [0, 0, 100, 100] }],
      spots: [],
    },
    {
      id: "o_plan",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_plan_dark" }],
      layers: [{ img: "o_plan_uv", when: "dark", held: "uv", r: [0, 0, 100, 100] }],
      spots: [],
    },
    {
      id: "o_safe",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_safe_dark" }],
      layers: [{ img: "o_safe_ngSafe", when: "ngSafe", r: [0, 0, 100, 100], brief: true }],
      spots: [{ r: [30, 35, 40, 30], lock: "ngSafe", unless: "ngSafe" }],
    },
    {
      id: "o_box",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_box_dark" }],
      layers: [{ img: "o_box_dark_open", when: "dark", r: [0, 0, 100, 100], brief: true }],
      spots: [{ r: [20, 20, 60, 60], note: "ngBoxShut", unless: "dark" }],
    },
    {
      id: "o_door",
      room: 1,
      back: "office",
      alt: [{ when: "dark", img: "o_door_dark" }],
      layers: [{ img: "o_door_ngOdoor", when: "ngOdoor", r: [0, 0, 100, 100] }],
      spots: [
        { r: [40, 45, 20, 15], lock: "ngOdoor", unless: "ngOdoor" },
        { r: [10, 5, 80, 90], go: "strong", when: "ngOdoor" },
      ],
    },
    /* ---- the Strongroom (both) ---- */
    {
      id: "strong",
      room: 2,
      pano: true,
      yaw: 0,
      layers: [
        { img: "strong_ngVault", when: "ngVault", r: [40, 30, 20, 40] },
        { img: "strong_ngLevers", when: "ngLevers", r: [30, 50, 40, 20] },
      ],
      spots: [
        { r: [5, 30, 15, 40], go: "s_boxesW" },
        { r: [80, 30, 15, 40], go: "s_boxesE" },
        { r: [40, 10, 20, 15], go: "s_mural" },
        { r: [45, 55, 10, 15], go: "s_plinth" },
        { r: [40, 30, 20, 25], go: "s_vault" },
        { r: [30, 55, 40, 15], go: "s_levers" },
        { r: [0, 30, 4, 40], go: "gallery", seat: 0 },
        { r: [96, 30, 4, 40], go: "office", seat: 1 },
      ],
    },
    {
      id: "s_boxesW",
      room: 2,
      back: "strong",
      layers: [
        { img: "s_boxesW_a", when: "ngGdoor", seat: 0, r: [0, 0, 100, 100] },
        { img: "s_boxesW_b", when: "ngOdoor", seat: 1, r: [0, 0, 100, 100] },
      ],
      spots: [{ r: [20, 80, 60, 15], lock: "ngBoxes", unless: "ngBoxes" }],
    },
    {
      id: "s_boxesE",
      room: 2,
      back: "strong",
      layers: [
        { img: "s_boxesE_a", when: "ngGdoor", seat: 0, r: [0, 0, 100, 100] },
        { img: "s_boxesE_b", when: "ngOdoor", seat: 1, r: [0, 0, 100, 100] },
      ],
      spots: [{ r: [20, 80, 60, 15], lock: "ngBoxes", unless: "ngBoxes" }],
    },
    {
      id: "s_mural",
      room: 2,
      back: "strong",
      layers: [
        { img: "s_mural_a", when: "ngGdoor", seat: 0, r: [0, 0, 100, 100] },
        { img: "s_mural_b", when: "ngOdoor", seat: 1, r: [0, 0, 100, 100] },
      ],
      spots: [],
    },
    {
      id: "s_plinth",
      room: 2,
      back: "strong",
      layers: [{ img: "s_plinth_ngMural", when: "ngMural", r: [0, 0, 100, 100] }],
      spots: [{ r: [25, 45, 50, 25], lock: "ngMural", unless: "ngMural" }],
    },
    {
      id: "s_vault",
      room: 2,
      back: "strong",
      layers: [{ img: "s_vault_ngVault", when: "ngVault", r: [0, 0, 100, 100] }],
      spots: [{ r: [30, 30, 40, 40], lock: "ngVault", unless: "ngVault" }],
    },
    {
      id: "s_levers",
      room: 2,
      back: "strong",
      layers: [
        // the housings open with the vault; the sequence card appears on player A's side only
        { img: "s_levers_ngVault", when: "ngVault", r: [0, 0, 100, 100] },
        { img: "s_levers_seq", when: "ngMural", seat: 0, r: [20, 5, 60, 20] },
      ],
      spots: [
        { r: [20, 40, 60, 30], lock: "ngLevers", when: "ngVault", unless: "ngLevers", seat: 1 },
        { r: [20, 40, 60, 30], exit: true, when: "ngLevers" },
      ],
    },
    /* ---- items you can look at closely ---- */
    { id: "i_ticket", room: 0, item: "admission", spots: [] },
    { id: "i_log", room: 0, item: "log", spots: [{ r: [10, 10, 80, 80], note: "ngRiddle" }] },
    { id: "i_card", room: 0, item: "card", spots: [] },
  ],
  final: { needs: ["ngLevers"], ms: 2000 },
  look: {
    ink: "#2a2116",
    paper: "#f4ecd6",
    accent: "#e0b864",
    deep: "#0f1420",
  },
};

export const CASES: CaseDef[] = [clockmaker, sleeper, suite, gallery];
