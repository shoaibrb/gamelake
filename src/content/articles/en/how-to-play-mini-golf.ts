import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-mini-golf",
  game: "minigolf",
  title: "How to Play Mini Golf: Rules, Par and Scoring",
  seoTitle: "How to Play Mini Golf: Rules, Par & Scoring | GameLake",
  description:
    "Mini golf rules in plain words: how to putt, what par means, how to keep score, water penalties, the stroke limit, birdies, bogeys and the hole in one.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "In mini golf you putt a ball from the tee into the cup in as few strokes as possible. Every hole has a **par**, the number of strokes a good player needs (usually 2 or 3). Count every putt, add **one penalty stroke** if the ball goes in the water, and after all the holes the **lowest total wins**.",
  sections: [
    {
      heading: "The basic rules",
      blocks: [
        {
          type: "p",
          text: "Mini golf (also called miniature golf or crazy golf) is golf with only the putting. Each hole is a short lane with a rail around it, a tee at one end and a cup at the other, plus obstacles in between: hills, bumpers, bridges, sand, water and the famous windmill.",
        },
        {
          type: "ol",
          items: [
            "Put your ball down on the tee (the starting mat) and putt it toward the cup.",
            "Play the ball from where it stops. Every putt counts as one **stroke**, even a tiny tap.",
            "Keep putting until the ball drops into the cup. That's the hole finished.",
            "Write down your strokes for the hole, then everyone moves on to the next one.",
            "After the last hole (usually 9 or 18), add up the strokes. The **lowest total wins**.",
          ],
        },
        {
          type: "p",
          text: "Real courses add a few house rules, and they differ from place to place. The most common ones: wait until the ball stops before you putt again, the player furthest from the cup goes first, a ball resting against a rail may be moved a club-head's length away from it, and there's a **maximum number of strokes per hole** (often 6) so a tricky hole doesn't hold everybody up.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 3, shots: [{ angle: 90, power: 87 }] },
          alt: "Hole 3 of the Lily Lake course seen from above: two round greens with cream rails, joined by a narrow wooden plank bridge over blue water, with an orange ? box on the bridge. The tee is at the bottom and the cup with a red flag at the top. A lime dotted line runs straight from the ball on the tee, over the bridge and into the cup.",
          caption:
            "Hole 3, Plank Bridge: tee at the bottom, cup at the top. A straight putt with the right power rolls over the bridge (and through the ? box) for a hole in one.",
        },
      ],
    },
    {
      heading: "What does par mean in mini golf?",
      blocks: [
        {
          type: "p",
          text: "**Par** is the number of strokes a good player is expected to need for a hole. In mini golf it's usually 2 or 3, with the odd par 4 for a long or tricky hole. Add the pars of every hole and you get the par for the whole course.",
        },
        {
          type: "p",
          text: 'Your score is often given against par: "even" means you matched it, "+3" means three strokes over, "−2" two under. Golf also has a name for every result on a single hole:',
        },
        {
          type: "table",
          head: ["Name", "Strokes on the hole", "Example on a par 3"],
          rows: [
            ["Hole in one (ace)", "1", "1"],
            ["Eagle", "2 under par", "1"],
            ["Birdie", "1 under par", "2"],
            ["Par", "Exactly par", "3"],
            ["Bogey", "1 over par", "4"],
            ["Double bogey", "2 over par", "5"],
          ],
          caption:
            "On a par 3, a hole in one is also an eagle; most players just call it a hole in one.",
        },
        {
          type: "p",
          text: "On GameLake every par was set by a checker that plays the hole with the real game physics: par is the fewest strokes using putts that still work when your aim or power is a little off, not a one-in-a-thousand trick shot. The front nine of the Lily Lake course is par 19, all 18 holes par 42.",
        },
      ],
    },
    {
      heading: "How to keep score",
      blocks: [
        {
          type: "p",
          text: "Use a scorecard with one row per player and one column per hole. After each hole, write down how many strokes it took, including any penalty strokes. At the end, add each row. It helps to write the par of each hole along the top so everyone can see how they're doing as they go.",
        },
        {
          type: "table",
          head: ["Hole", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Total"],
          rows: [
            ["Par", "2", "2", "2", "3", "2", "2", "2", "2", "2", "19"],
            ["Ana", "2", "3", "1", "3", "2", "2", "2", "2", "3", "20"],
            ["Ben", "3", "2", "2", "4", "1", "3", "2", "2", "2", "21"],
          ],
          caption:
            "A filled-in card for the front nine of Lily Lake. Ana wins with 20, one over par, even though Ben made a hole in one on hole 5.",
        },
        {
          type: "p",
          text: "In the game you don't need a pencil: the bar above the course shows the hole, its par, your strokes on it and your total against par. At the end of the round you get up to three stars: three for finishing at or under par.",
        },
      ],
    },
    {
      heading: "Penalties: water and the stroke limit",
      blocks: [
        {
          type: "p",
          text: "If your ball rolls into water, you **add one penalty stroke** and play again from where you hit it (some courses let you drop it near where it went in instead). So a splash costs two strokes in all: the putt itself and the penalty.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 9,
            shots: [
              { angle: 87, power: 88 },
              { angle: 84, power: 80, tone: "bad" },
            ],
          },
          alt: "Hole 9 of Lily Lake from above: a wide green with three round ponds on it and a ? box on the left. Two dotted lines leave the tee. The lime one threads between the ponds up to the cup at the top. The orange one starts a little more to the right and ends in the middle pond, marked with an orange ring.",
          caption:
            "Hole 9, Lily Pond. The lime putt slips between the ponds and drops. Aimed a touch further right, the orange one rolls into a pond: that's the putt plus a penalty stroke, played again from the tee.",
        },
        {
          type: "ul",
          items: [
            "**Water:** +1 stroke, play again from where you putted.",
            "**Stroke limit:** most courses stop you at a maximum per hole, often 6. On GameLake, Hops picks the ball up after 8 strokes on Easy, Medium and the Daily, and after 6 on Hard, and you score that number for the hole.",
            "**Moving obstacles:** if a windmill sail or a sliding log knocks your ball back, there's no penalty. You just play it from wherever it stops.",
          ],
        },
      ],
    },
    {
      heading: "How a hole in one works",
      blocks: [
        {
          type: "p",
          text: "A hole in one (or ace) is getting the ball into the cup with your very first putt. In mini golf they're far more common than in real golf, because the holes are short and the rails can guide the ball in. Speed matters as much as aim: a ball that reaches the cup too fast can catch the lip and roll on past.",
        },
        {
          type: "p",
          text: "Some courses give a prize for an ace on the last hole. On GameLake a hole in one earns the most points of any score, and Hops celebrates with you.",
        },
      ],
    },
    {
      heading: "Mini golf on GameLake",
      blocks: [
        {
          type: "p",
          text: "GameLake's [Mini Golf](/games/mini-golf-game/) is a 3D course called **Lily Lake**: 18 holes laid out one after another across a lake, on greens, wooden bridges and docks. When you sink a putt, the next hole is right there and the camera glides on to it. Each new hole opens with a view of the whole hole, then the camera drops down to your ball. The rules are the same: fewest strokes wins, water costs a stroke, and every hole has a par.",
        },
        {
          type: "ul",
          items: [
            "**Putting:** drag back from your ball, like a slingshot. The further you pull, the harder the putt; let go to putt. On a computer, the arrow keys aim and set the power, and Space putts.",
            "**Camera:** drag anywhere else to turn the camera, and pinch (or use the mouse wheel) to zoom. 🔭 looks ahead up the course to the next hole, and ⟲ brings the camera back to your ball.",
            "**Easy** is the front nine (holes 1–9), and when you finish you can keep going to holes 10–18. **Medium** is all 18 holes. **Hard** is all 18, and the ball is picked up after 6 strokes instead of 8. On Easy, dots also show where the ball will roll and the cups pull it in from further away. On Easy and Medium the arrow's colour shows the power (green soft, yellow medium, red full); on Hard it's plain white, and the windmills and logs move faster.",
            "**Daily:** six holes in a row from the course, the same for everyone each day, so you can compare scores.",
            "**Party:** choose Online and share the link to putt the same hole as up to 8 players at once, with a timer on each hole (Hops fills empty seats), or Party vs Hops to play the same game offline. Balls knock each other about, and ? boxes add sabotage: Freeze, Gust, Fog and Swap.",
            "**Teach me:** Hops plans a putt with the real physics, draws the line on the course and explains it. Rounds where Teach me helped count as practice.",
          ],
        },
        {
          type: "p",
          text: "The holes bring in one idea at a time: bridges and bends first, then bumpers, hills, sand, a windmill, a hollow log, ponds, speed pads that push the ball uphill, two windmills out of step, slick wet planks and sliding logs. Some holes have a **? box**: roll through it to win an item (your bag holds three). A **Ghost ball** passes through bumpers, windmills and logs for one putt, the **Magnet cup** pulls the ball in from further away, a **Sticky ball** ignores slopes and stops sooner, and a **Mulligan** lets you take your last putt again. Tap an item to switch it on for your next putt.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 8, shots: [{ angle: 104, power: 85 }] },
          alt: "Hole 8 of Lily Lake from above: a U-shaped green with water in the middle, the tee at the bottom of the left arm and the cup at the bottom of the right arm. A short side lane on the left ends in the dark mouth of a hollow log. A lime dotted line goes from the tee up into the log, a dotted arc shows it travelling through, and it comes out of the exit log on the right arm, rolling down to a lime ring just above the cup.",
          caption:
            "Hole 8, Log Tunnel. Instead of the long way round the U, a full-power putt into the hollow log on the left pops the ball out on the far side, a short tap from the cup.",
        },
        {
          type: "p",
          text: "Ready to lower your score? Read our [mini golf tips](/guides/mini-golf-tips/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What are the basic rules of mini golf?",
      "Putt the ball from the tee into the cup in as few strokes as possible, playing it from wherever it stops. Every putt counts as a stroke, water adds one penalty stroke, and after all the holes the lowest total wins.",
    ],
    [
      "What is par in mini golf?",
      "Par is the number of strokes a good player should need for a hole, usually 2 or 3 in mini golf. Scoring one under par is a birdie, one over is a bogey. On GameLake's Lily Lake course the front nine is par 19 and all 18 holes are par 42.",
    ],
    [
      "Is there a maximum number of strokes in mini golf?",
      "Most courses set one, often 6 strokes per hole, so slow holes don't hold up the group. On GameLake the ball is picked up after 8 strokes on Easy, Medium and the Daily, and after 6 on Hard.",
    ],
    [
      "What happens if your ball goes in the water in mini golf?",
      "You add one penalty stroke and play again from the spot you putted from, so the splash costs two strokes in total.",
    ],
    [
      "What is a good score in mini golf?",
      "Finishing at or near the course par is a very good round. For most casual players a few strokes over par is normal, and a single hole in one makes any round a good one. On GameLake, finishing at or under par earns three stars.",
    ],
    [
      "How many holes does a mini golf course have?",
      "Most courses have 18 holes, and smaller ones have 9. GameLake's Lily Lake has 18: Easy plays the front nine, Medium and Hard play all 18, and the Daily is six holes in a row.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
