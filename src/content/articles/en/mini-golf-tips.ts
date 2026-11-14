import type { Article } from "../types";

const article: Article = {
  slug: "mini-golf-tips",
  game: "minigolf",
  title: "Mini Golf Tips: How to Get Better and Win",
  seoTitle: "Mini Golf Tips: How to Get Better and Win | GameLake",
  description:
    "Mini golf tips that lower your score: control your speed, bank off the rails, read slopes, time windmills and moving obstacles, use items well, play safe near potholes.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "To get better at mini golf, control your **speed** before anything else: a ball that rolls up gently drops in, a fast one catches the lip and runs past. Use the **rails** for bank shots (the ball leaves a rail at about the same angle it hits it), read **slopes** before you putt, **time** windmills and moving obstacles, and play **safe** away from potholes and open edges. Two putts beat a penalty every time.",
  sections: [
    {
      heading: "1. Speed first, then aim",
      blocks: [
        {
          type: "p",
          text: "Most strokes are lost to speed, not direction. A cup only catches a ball that's rolling slowly, and the slower it rolls the more of the cup it can use: a gentle putt that's slightly off line can still curl in, while a fast one that's dead centre can catch the lip and run on.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Hole 2 of Hedgerow Park, Windmill Gate, from above: a striped lawn with a hedge wall across the middle and a windmill gate in it, the tee at the bottom and the cup with a red flag at the top. A lime dotted line runs from the tee straight through the gate into the cup.",
              caption: "Rolling up gently: the ball drops in.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "The same hole. An orange dotted line runs straight up through the gate, over the cup and stops just beyond it, where an orange ring marks the ball.",
              caption: "A little harder on the same line: it catches the lip and runs on past.",
            },
          ],
        },
        {
          type: "p",
          text: "Aim to have the ball finish a few ball lengths past the cup if it misses. Then even the miss leaves an easy tap-in. This is called **lagging** the putt, and it's how good players avoid three-putts. The arrow only shows the line and the power (green, yellow, red), not where the ball stops, so practise the feel of the pull early.",
        },
      ],
    },
    {
      heading: "2. Bank it off the rails",
      blocks: [
        {
          type: "p",
          text: "When the cup is round a corner or behind something, don't try to squeeze past. Use a rail like a mirror: the ball comes off at about the same angle it goes in. Pick the spot on the rail that sends the ball toward the cup, aim there and let the rail do the turning.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Hole 4 of Hedgerow Park, Mower Lane, from above: a lawn crossed by two hedge walls, each with a gap in the middle, with mowers driving up and down. A lime dotted line leaves the tee on the left, banks off the bottom and top edges of the lawn in a zigzag past the mowers and ends in the cup on the right.",
          caption:
            "Hole 4, Mower Lane: rather than threading the mowers head-on, this putt banks off the edges of the lawn in a zigzag and drops into the cup.",
        },
        {
          type: "tip",
          text: "Every bounce takes some speed off the ball, so a bank needs a bit more power than a straight putt of the same length. Bumpers are different: they kick the ball away with extra speed, so only putt near them when you mean to use them.",
        },
      ],
    },
    {
      heading: "3. Read the slope before you putt",
      blocks: [
        {
          type: "p",
          text: "Hills pull the ball downhill the whole time it's on them, and a ball never rests on a slope: if it stops halfway up, it rolls back. Putting uphill needs more power than you'd think, putting downhill far less. A hill takes speed going up and gives it back coming down, so judge the power for the whole trip, not just the first climb. Frost Peak is full of hills.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Hole 5 of Frost Peak, Igloo Hill, from above: a snowy lower field with bumpers, a long slope up to a plateau with an igloo ring round the cup, its door facing the tee, and a snowball rolling across the plateau. A lime dotted line climbs the slope and stops on the plateau in front of the igloo. An orange dotted line on the same line stalls on the slope and rolls back, ending in an orange ring.",
          caption:
            "Hole 5, Igloo Hill. The lime putt has enough speed to get up the slope. The orange one is a little too soft: it climbs, stalls and rolls back down.",
        },
        {
          type: "p",
          text: "Speed pads (the orange pads with arrows) push the ball the way the arrows point. Ice on Frost Peak hardly slows the ball at all, so putt much softer than it looks. Sand, flower beds, snowdrifts and Neon City's purple goo stop a ball very quickly, so look for a line around them.",
        },
      ],
    },
    {
      heading: "4. Time windmills, spinners and moving obstacles",
      blocks: [
        {
          type: "p",
          text: "A windmill's sails swing down across the gap and bounce the ball back if they're in the way when it arrives. Don't putt the moment you're ready: watch the sails go round once and putt so the ball reaches the gap while they're up. Remember the ball takes a moment to get there, so you putt before the gap opens, not when it does.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Hole 2 of Hedgerow Park from above: a hedge wall across the middle with a windmill gate in its centre, open. A lime dotted line runs from the tee straight through the gate and into the cup.",
              caption: "Timed right: the sails are up when the ball reaches the gap, and it rolls on into the cup.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "The same windmill gate, now closed. An orange dotted line runs from the tee up to the gate and back down the lawn, ending in an orange ring a little above the tee.",
              caption: "The same putt struck a moment later: the sails are down when it arrives and knock it back.",
            },
          ],
        },
        {
          type: "p",
          text: "Spinners turn at a steady speed, and mowers, mine carts, laser bars, snowballs and snowmen go to and fro on a fixed track: watch one go across and back, then putt so the ball passes the spot just after it has moved away. A knock costs no penalty, only the stroke.",
        },
      ],
    },
    {
      heading: "5. Play safe near potholes and edges",
      blocks: [
        {
          type: "p",
          text: "A pothole costs you the putt and a penalty stroke, and you play again from the same spot; so does a ball that flies off the course. When the line to the cup runs close to a pothole or an open edge, it's usually better to putt to the safe side and take two than to gamble on one. Narrow bridges are about aim, so take a moment to line the pull up straight before you let go. Gaps in a step's kerb are different: rolling down one to the level below costs nothing and is often the shortcut.",
        },
      ],
    },
    {
      heading: "6. Use your items at the right time",
      blocks: [
        {
          type: "p",
          text: "Roll through a ? box to win an item. Your bag holds three, so use them rather than saving them forever. Tap an item to switch it on for your next putt.",
        },
        {
          type: "ul",
          items: [
            "**Ghost ball:** passes through bumpers, windmills and moving obstacles for one putt. Save it for Windmill Gate, Mower Lane or a hole full of snowballs, where it takes the timing out completely.",
            "**Magnet cup:** the cup pulls the ball in from further away. Best on long putts you'd otherwise only lag close.",
            "**Sticky ball:** it stops sooner. Use it on Frost Peak's ice or a downhill putt, where a ball that runs too far slides past or rolls away.",
            "**Mulligan:** take your last putt again. Keep it for the putt that dropped into a pothole or ran way past.",
          ],
        },
      ],
    },
    {
      heading: "7. Look before you putt",
      blocks: [
        {
          type: "p",
          text: "Every hole opens with a view of the whole hole: use those seconds to spot the potholes, the gaps in the kerbs, the slopes and the best line. Then drag anywhere away from your ball to turn the camera, and pinch or scroll to zoom in on a tight gap. Press 🔭 to look ahead up the course and ⟲ to come back to your ball. Seeing a bend from the side often shows you a bank you'd miss from behind the ball.",
        },
      ],
    },
    {
      heading: "8. Setting up a hole in one",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pick your holes.** Aces are realistic on holes with a clear line, like Windmill Gate while its gate is open or Mesa Hop over the jump. On holes full of moving obstacles, play for par.",
            "**Find the line first,** then judge the power. Imagine the ball stopping a little past the cup.",
            "**Use the rails.** A bank off a rail or a hedge can turn a two into a one, as on Mower Lane.",
            "**Repeat what worked.** Every course is the same each time you play it, so remember the putt that went in last time (and when you struck it).",
          ],
        },
      ],
    },
    {
      heading: "9. Practise with Teach me",
      blocks: [
        {
          type: "p",
          text: "In GameLake's [Mini Golf](/games/mini-golf-game/), press **Teach me** and Hops the turtle plans a putt with the real game physics, draws the line on the course and tells you why it works, for example that the hill eats speed going up and gives it back coming down, or when to putt so the ball reaches the windmill with the gap open. Tap **Take Hops' putt** to play it and watch what happens, then try the next one yourself. A round where Teach me helped counts as practice, so it doesn't count toward your best score.",
        },
        {
          type: "p",
          text: "Start on Easy, then move up to Medium and Hard, try all four courses, and play the Daily to compare your score with everyone else's. New to the game? Start with [how to play mini golf](/guides/how-to-play-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the secret to mini golf?",
      "Speed control. A ball rolling slowly drops in even if it's slightly off line, while a fast one catches the lip and runs past. Aim to finish just past the hole, and use the rails for bank shots.",
    ],
    [
      "How do you hit a bank shot in mini golf?",
      "Treat the rail like a mirror: the ball leaves at about the same angle it hits. Aim at the point on the rail that bounces the ball toward the cup, and add a little power for each bounce.",
    ],
    [
      "How do you get a hole in one in mini golf?",
      "Choose short holes with a clear line or one easy bank, find the line first, then putt just hard enough to stop a little past the cup.",
    ],
    [
      "How do you get past the windmill?",
      "Watch the sails go round once, then putt so the ball reaches the gap while the sails are up. The ball takes a moment to get there, so putt a little before the gap opens. On GameLake a sail only knocks the ball back, with no penalty, and a Ghost ball rolls straight through.",
    ],
    [
      "Should you hit the ball hard in mini golf?",
      "Usually not. Firm putts are useful uphill, out of sand or for long banks, but a ball that's too fast runs past the cup and can drop into a pothole or fly off an edge.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
