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
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, shots: [{ angle: 86, power: 88 }] },
          alt: "Hole 8 of Canyon Mesas, Pinball Canyon, from above: a tilted apron at the bottom climbs onto a raised table where five red bumpers stand in front of the cup. A lime dotted line runs from the tee up the apron onto the table and stops beside the cup.",
          caption: "Pinball Canyon on Canyon Mesas: putt firmly up the apron. A ball that stalls on the slope rolls all the way back to the tee.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 3 },
          alt: "Hole 3 of Neon City from above: a long green lane with a red spinner bar turning across the middle and three bumpers between it and the cup.",
          caption: "Neon City: the bar sweeps across the lane. Watch it turn once, then putt so the ball reaches it just after the bar passes.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, shots: [{ angle: 259.9, power: 92.5, tone: "bad" }] },
          alt: "Hole 4 of Canyon Mesas, Mine Cart Crossing, from above: a mine cart runs to and fro on a track across the lower level, with a raised deck and two ramps beside it. An orange dotted line runs from the tee across the track and is knocked off its line by the cart.",
          caption: "Bad timing: the cart arrives just as the ball does. A second earlier or later gets it through, or the deck takes you over the track.",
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
          alt: "Hole 2 of Canyon Mesas, Switchback, from above: three long levels stepping down, joined by ramps at alternate ends, with a strip of brown gravel on the bottom level on the way to the cup.",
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
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 177.75, power: 99 }] },
              alt: "Hole 6 of Canyon Mesas, Mesa Hop, from above: two mesas with a gravel canyon floor between them, and a speed pad and a jump ramp at the edge of the tee mesa. A lime line runs over the pad and the ramp, flies the gap in long dashes and lands on the far mesa.",
              caption: "Full power through the speed pad and up the ramp: the ball flies the gap and lands on the far mesa.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 177.75, power: 72, tone: "bad" }] },
              alt: "The same hole. An orange line takes the ramp too slowly, falls short and ends on the gravel canyon floor below, marked with an orange ring.",
              caption: "Too soft: the ball drops to the canyon floor and has to climb back up the ramp.",
            },
          ],
        },
        {
          type: "p",
          text: "Speed pads in front of a jump are there to help: roll straight through them toward the ramp. If you're not sure you have the power, the long way down and back up is always there.",
        },
      ],
    },
    {
      heading: "Try them all on Canyon Mesas",
      blocks: [
        {
          type: "p",
          text: "Every obstacle in this guide is on [Mini Golf](/games/mini-golf-game/) at GameLake, free in your browser. Pick **Canyon Mesas** for 9 puzzle holes on stacked red-rock mesas with ramps, drops, jumps, chasms, carts and bumpers, Neon City for spinners, or Lily Lake for windmills, hollow logs and ponds. Press **Teach me** and Hops plans a putt with the real physics and draws it on the course.",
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
