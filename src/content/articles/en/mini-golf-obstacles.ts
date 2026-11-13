import type { Article } from "../types";

const article: Article = {
  slug: "mini-golf-obstacles",
  game: "minigolf",
  title: "Mini Golf Obstacles: Every Kind and How to Beat It",
  seoTitle: "Mini Golf Obstacles and How to Beat Each One | GameLake",
  description:
    "Every kind of mini golf obstacle and how to get past it: slopes, bumpers, windmills, spinners, moving carts, sand, gravel, water, chasms, bridges, jumps.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Mini golf obstacles come in a few families: **slopes and ramps** that speed the ball up or slow it down, **bumpers and walls** that bounce it, **turning things** like windmills and spinners, **moving things** like sliding logs and carts, **slow ground** like sand and gravel, and **hazards** like water and drops that cost a stroke. Each one has a simple answer: read it first, then pick your speed.",
  sections: [
    {
      heading: "1. Slopes, hills and ramps",
      blocks: [
        {
          type: "p",
          text: "A slope is the most common obstacle and the easiest to misjudge. Uphill eats speed, downhill adds it, and a ball never rests on a slope: a putt that stops halfway up rolls all the way back. A bowl that slopes down into the cup does the opposite and pulls everything toward the hole.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Hole 13 of Canyon Mesas, The Bowl, from above: a wide green field with sandstone rails, chevrons showing the ground sloping down toward the middle, a round rock pillar left of centre and small red bumpers round the cup. A lime dotted line runs from the tee at the bottom, past a speed pad, to the left of the rock and curves into the cup.",
          caption: "The Bowl on Canyon Mesas: the field slopes down into the cup, so a putt that just reaches the dip finishes the job.",
        },
        {
          type: "tip",
          text: "Putt harder than feels right going uphill and softer going downhill. If a ramp climbs onto higher ground, make sure the ball gets over the top: one that stalls on the ramp comes back to your feet.",
        },
      ],
    },
    {
      heading: "2. Bumpers, posts and walls",
      blocks: [
        {
          type: "p",
          text: "Walls and rails bounce the ball off at about the same angle it hits them, like a mirror, which makes them useful for bank shots round corners. Bumpers are different: they kick the ball away faster than it arrived, so a gentle putt near one can still fly off the other way.",
        },
        {
          type: "ul",
          items: [
            "**Rails:** aim at the spot that mirrors the ball toward the cup, and add a little power for each bounce.",
            "**Bumpers:** give them room unless you want the kick, and never putt hard straight at one.",
            "**Walls across the course:** find the gap and play through it; a zig-zag of walls is usually two or three easy putts, not one hard one.",
          ],
        },
      ],
    },
    {
      heading: "3. Windmills and spinners",
      blocks: [
        {
          type: "p",
          text: "Turning obstacles block the way part of the time. A windmill's sails close its tunnel now and then; a spinner's arms sweep round in a circle and bat the ball away, harder at the tips than near the middle.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Hole 6 of Canyon Mesas, Wagon Wheel, from above: a four-spoked wooden wheel turns in the middle of the field in front of the cup, with a rock on each side and four small red bumpers.",
          caption: "Wagon Wheel: four spokes turn in front of the cup. Watch one turn, then putt so the ball reaches the wheel just after a spoke passes.",
        },
        {
          type: "p",
          text: "Watch the obstacle go round once before you putt. The ball takes a moment to get there, so start it a little before the gap opens. If there's a way round, like the open turf beside a spinner, it's often the safer choice.",
        },
      ],
    },
    {
      heading: "4. Moving obstacles",
      blocks: [
        {
          type: "p",
          text: "Sliding logs, mine carts, tumbleweeds and rolling boulders cross the course on a fixed path and a fixed beat. They don't cost a stroke, but a hit knocks your ball off its line, sometimes a long way.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Hole 12 of Canyon Mesas, Mine Cart, from above: two mine carts on rails cross the field from side to side. An orange dotted line runs straight up from the tee and meets the far cart just as it rolls across the line.",
          caption: "Bad timing: the second cart arrives just as the ball does. Putting a second earlier or later gets it through.",
        },
        {
          type: "p",
          text: "The trick is the same as for a windmill, only sideways: watch where the obstacle is when your ball would arrive, not where it is now. When two obstacles cross at different speeds, time the far one and let the near one pass first.",
        },
      ],
    },
    {
      heading: "5. Sand, gravel and other slow ground",
      blocks: [
        {
          type: "p",
          text: "Sand stops a ball quickly and gravel slows it a lot. Either can turn a good putt into a short one, so either go round, or putt firmly enough to roll right through. Never try to stop the ball just before a sand trap: if it's a little long it sits in the sand, and the next putt needs a lot of power.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Hole 8 of Canyon Mesas, Dry River, from above: two strips of brown gravel cross the green field at an angle. A lime dotted line goes from the tee up a small wooden jump ramp and over the first gravel strip, landing on the turf beyond it.",
          caption: "Dry River: the jump ramp near the tee flies a full-power putt clean over the first riverbed of gravel.",
        },
      ],
    },
    {
      heading: "6. Water, drops and chasms",
      blocks: [
        {
          type: "p",
          text: "Hazards are the only obstacles that cost you a stroke. In GameLake's [Mini Golf](/games/mini-golf-game/), a ball in a pond or down a chasm goes back to where you putted from, plus one stroke. Chasms on Canyon Mesas have no rail round them, so a ball that drifts off line simply falls in.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Hole 3 of Canyon Mesas, Rope Bridge, from above: a dark chasm crosses the field with a plank bridge over it, a gap of turf at the right-hand end and a jump ramp before it. A lime dotted line runs straight up over the bridge and stops on the turf beyond.",
              caption: "Straight down the middle of the bridge: safe.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "The same hole. An orange dotted line leaves the same spot a little to the right, misses the side of the bridge and ends in the chasm, where an orange ring marks the ball.",
              caption: "A few degrees off: the ball misses the planks and falls.",
            },
          ],
        },
        {
          type: "tip",
          text: "Narrow bridges are about aim, not power. Line the putt up straight with the planks before you let go, and if the line is risky, two safe putts round the hazard beat one that ends with a penalty.",
        },
      ],
    },
    {
      heading: "7. Jumps",
      blocks: [
        {
          type: "p",
          text: "A jump ramp throws a fast ball into the air, over drops, walls and slow ground. A slow ball just rolls over it, so a jump is a power test: too soft and the ball lands short, maybe in the very chasm you meant to fly over; too hard and it can carry past the landing spot.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Hole 16 of Canyon Mesas, Two Bridges, from above: two dark chasms cross the field, each with one plank bridge, and a jump ramp with a speed pad in front of it near the tee. A lime dotted line runs over the speed pad, up the ramp, flies across the first chasm and rolls on over the second bridge.",
              caption: "Firm through the speed pad and up the ramp: the ball clears the first chasm and rolls on over the second bridge.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "The same hole. An orange dotted line takes the ramp too slowly and ends in the first chasm, marked with an orange ring.",
              caption: "Too soft: the ball takes off, but lands in the chasm.",
            },
          ],
        },
        {
          type: "p",
          text: "Speed pads in front of a jump are there to help: roll straight through them toward the ramp. If you're not sure you have the power, the bridge is always there.",
        },
      ],
    },
    {
      heading: "Try them all on Canyon Mesas",
      blocks: [
        {
          type: "p",
          text: "Every obstacle in this guide is on [Mini Golf](/games/mini-golf-game/) at GameLake, free in your browser. Pick **Canyon Mesas** under the game for 18 big holes on red-rock mesas with jumps, chasms, rope bridges, carts and boulders, or Lily Lake for windmills, hollow logs and ponds. Press **Teach me** and Hops plans a putt with the real physics and draws it on the course.",
        },
        {
          type: "p",
          text: "New to the game? Start with [how to play mini golf](/guides/how-to-play-mini-golf/), then sharpen up with our [mini golf tips](/guides/mini-golf-tips/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What are mini golf obstacles called?",
      "The common ones are slopes or hills, ramps, bumpers, walls, windmills, spinners, tunnels, bridges, moving obstacles such as sliding logs, sand traps and water hazards. Bigger courses add jumps and drops.",
    ],
    [
      "What is the hardest mini golf obstacle?",
      "Usually a hazard that costs a stroke, like water or a drop with no rail, on a narrow line. Timing obstacles such as windmills feel hard at first but get easy once you watch one turn before you putt.",
    ],
    [
      "How do you get past a windmill or spinner in mini golf?",
      "Watch it turn once, then putt so the ball arrives just as the gap opens or just after an arm passes. The ball takes a moment to get there, so start it a little early.",
    ],
    [
      "What happens if the ball falls off the course?",
      "In most mini golf, a ball in water or off the course costs one stroke and you play again from where you putted. On GameLake's Canyon Mesas that's also what happens when the ball falls into a chasm.",
    ],
    [
      "How do you use a jump ramp in mini golf?",
      "Hit it firmly and straight up the ramp: only a fast ball takes off. Use any speed pad in front of it, and if you can't get the power, take the bridge or the long way round instead.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
