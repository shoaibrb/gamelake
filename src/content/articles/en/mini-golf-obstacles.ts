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
          diagram: { kind: "lakegolf", course: "frost", hole: 1, shots: [{ angle: 90.125, power: 94.9 }] },
          alt: "Hole 1 of Frost Peak, First Tracks, from above: a long snowy run from the tee down to the cup, with a speed pad just past the tee. A lime dotted line runs over the pad and down the run and stops beside the cup.",
          caption: "First Tracks on Frost Peak: the run slopes down to the cup, so a putt that looks too soft picks up speed on the way.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 8 },
          alt: "Hole 8 of Neon City, Turnstile, from above: two walls cross the field, each with a doorway in the middle where a spinner bar turns, and bumpers either side. The cup is past the second wall.",
          caption: "Turnstile on Neon City: a bar turns in each doorway. Watch it go round once, then putt so the ball reaches the door just after an arm passes.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, tick: 191, shots: [{ angle: 342, power: 95, tone: "bad", tick: 0 }] },
          alt: "Hole 4 of Canyon Mesas, Mine Cart Crossing, from above: a loading dock at the tee end with a gap in its kerb, and two mine carts running to and fro on tracks across the lower level. An orange dotted line drops off the dock, meets a cart on the track and is knocked back.",
          caption: "Bad timing: a cart arrives just as the ball does. Watch both carts pass once, then putt into the gap.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Hole 2 of Canyon Mesas, Switchback, from above: three long levels stepping down, with gaps in the kerbs at alternate ends, and a strip of brown gravel on the bottom level on the way to the cup.",
          caption: "Switchback: the gravel on the bottom level sits right on the line to the cup. Go round it, or putt firmly enough to roll straight through.",
        },
      ],
    },
    {
      heading: "6. Water, drops and chasms",
      blocks: [
        {
          type: "p",
          text: "Hazards are the only obstacles that cost you a stroke. In GameLake's [Mini Golf](/games/mini-golf-game/), a ball in a pond or down a chasm goes back to where you putted from, plus one stroke. Chasms on Canyon Mesas have no rail round them, so a ball that drifts off line simply falls in. A drop to a lower level is different: there's no penalty, and you play on from wherever the ball lands, which can be a shortcut or a long way round.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Hole 3 of Canyon Mesas, Twin Arches, from above: a dark chasm in the middle of the field with a plank bridge across it. A lime dotted line runs straight from the tee over the bridge and stops on the turf beyond.",
              caption: "Straight down the middle of the bridge: safe.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "The same hole. An orange dotted line leaves the tee a few degrees off, misses the planks and ends in the chasm, where an orange ring marks the ball.",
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
          text: "A jump ramp throws a fast ball into the air, over gaps, walls and slow ground. A slow ball just rolls over it, so a jump is a power test: too soft and the ball lands short, maybe on a lower level far from the cup; too hard and it can carry past the landing spot.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 90 }] },
              alt: "Hole 6 of Canyon Mesas, Mesa Hop, from above: a canyon cuts the mesa in two, with a narrow plank bridge at the far end, and a speed pad and a jump ramp at the edge on the tee side. A lime line runs over the pad and the ramp, flies the canyon in long dashes and lands on the far side.",
              caption: "Full power through the speed pad and up the ramp: the ball flies the canyon and lands on the far side.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 76, tone: "bad" }] },
              alt: "The same hole. An orange line takes the ramp too slowly, falls short and drops into the canyon, marked with an orange ring.",
              caption: "Too soft: the ball drops into the canyon, and you play again from the tee with a stroke added.",
            },
          ],
        },
        {
          type: "p",
          text: "Speed pads in front of a jump are there to help: roll straight through them toward the ramp. If you're not sure you have the power, the narrow bridge across the canyon is always there.",
        },
      ],
    },
    {
      heading: "Try them all on Canyon Mesas",
      blocks: [
        {
          type: "p",
          text: "Every obstacle in this guide is on [Mini Golf](/games/mini-golf-game/) at GameLake, free in your browser. Pick **Canyon Mesas** for 9 puzzle holes on stacked red-rock mesas with drops, jumps, potholes, spinners, carts and bumpers, Neon City for spinners, or Lily Lake for windmills, hollow logs and ponds. Press **Teach me** and Hops plans a putt with the real physics and draws it on the course.",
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
      "In most mini golf, a ball in water or off the course costs one stroke and you play again from where you putted. On GameLake's Canyon Mesas that's also what happens in a chasm, but rolling off a drop onto a lower level costs nothing: you play on from where the ball lands.",
    ],
    [
      "How do you use a jump ramp in mini golf?",
      "Hit it firmly and straight up the ramp: only a fast ball takes off. Use any speed pad in front of it, and if you can't get the power, take the bridge or the long way round instead.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
