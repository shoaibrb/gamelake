import type { Article } from "../types";

const article: Article = {
  slug: "mini-golf-tips",
  game: "minigolf",
  title: "Mini Golf Tips: How to Get Better and Win",
  seoTitle: "Mini Golf Tips: How to Get Better and Win | GameLake",
  description:
    "Mini golf tips that lower your score: control your speed, bank off the rails, read slopes, time windmills and logs, use items well, play safe near water.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "To get better at mini golf, control your **speed** before anything else: a ball that rolls up gently drops in, a fast one catches the lip and runs past. Use the **rails** for bank shots (the ball leaves a rail at about the same angle it hits it), read **slopes** before you putt, **time** windmills and sliding logs, and play **safe** away from water. Two putts beat a splash every time.",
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
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 82 }] },
              alt: "Hole 1 of Lily Lake from above: a straight green lane with cream rails over blue water, the tee at the bottom and the cup with a red flag near the top. A lime dotted line runs from the tee straight up into the cup.",
              caption: "Rolling up gently: the ball drops in.",
            },
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 96, tone: "bad" }] },
              alt: "The same hole. An orange dotted line runs straight up over the cup and stops beyond it near the top rail, where an orange ring marks the ball.",
              caption: "A little harder on the same line: it catches the lip and runs on past.",
            },
          ],
        },
        {
          type: "p",
          text: "Aim to have the ball finish a few ball lengths past the cup if it misses. Then even the miss leaves an easy tap-in. This is called **lagging** the putt, and it's how good players avoid three-putts. On Easy the long dotted guide shows where the ball will roll; on Medium it's short, and on Hard you judge it yourself, so practise the feel of the pull early.",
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
          diagram: { kind: "lakegolf", hole: 15, shots: [{ angle: 74, power: 64 }] },
          alt: "Hole 15 of Lily Lake from above: a narrow lane from the tee opens into a wide round green, with chevrons showing slopes running down into a dip where the cup sits, and a sand patch on the right. A lime dotted line leaves the tee to the right, glances off the right rail just before the lane widens, and curves back into the cup.",
          caption:
            "Hole 15, The Valley: aim up the right side. The ball glances off the right rail just before the lane opens out, and the slope into the dip carries it into the cup.",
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
          text: "Hills pull the ball downhill the whole time it's on them, and on Lily Lake a ball never rests on a slope: if it stops halfway up, it rolls back. Putting uphill needs more power than you'd think, putting downhill far less. A hill takes speed going up and gives it back coming down, so judge the power for the whole trip, not just the first climb.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 5,
            shots: [
              { angle: 90, power: 82 },
              { angle: 90, power: 60, tone: "bad" },
            ],
          },
          alt: "Hole 5 of Lily Lake from above: a straight lane with a hump in the middle, shown by chevrons pointing uphill on both sides of it. A lime dotted line runs from the tee over the hump into the cup at the top. An orange dotted line on the same line ends with a ring at the bottom of the hump, just before the first slope.",
          caption:
            "Hole 5, Little Hill. The lime putt has enough speed to get over the hump and drop. The orange one is too soft: it climbs, stalls and rolls all the way back down.",
        },
        {
          type: "p",
          text: "Speed pads (the orange pads with arrows) push the ball the way the arrows point, and on hole 10 they carry it up to a raised green. The wet planks on hole 14, Slick Dock, hardly slow the ball at all: putt much softer than it looks. And sand stops a ball very quickly, so look for a line around it.",
        },
      ],
    },
    {
      heading: "4. Time windmills and sliding logs",
      blocks: [
        {
          type: "p",
          text: "A windmill's sails swing down across the gap and bounce the ball back if they're in the way when it arrives. Don't putt the moment you're ready: watch the sails go round once and putt so the ball reaches the gap while they're up. Remember the ball takes a moment to get there, so you putt before the gap opens, not when it does.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 126, shots: [{ angle: 90, power: 92, tick: 0 }] },
              alt: "Hole 7 of Lily Lake from above: a straight lane with a red windmill body across the middle and an open gap in its centre. A lime dotted line runs from the tee straight through the gap and into the cup.",
              caption: "Timed right: the sails are up when the ball reaches the gap, and it rolls on into the cup.",
            },
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 277, shots: [{ angle: 90, power: 92, tick: 150, tone: "bad" }] },
              alt: "The same windmill, now with a white sail lying across the gap. An orange dotted line runs from the tee up to the sail and back down the lane, ending in an orange ring about a third of the way up.",
              caption: "The same putt struck just over a second later: a sail is down when it arrives and knocks it back.",
            },
          ],
        },
        {
          type: "p",
          text: "Hole 13, Twin Mills, has two windmills that turn out of step, so get through the first one cleanly and then time the second from wherever the ball stops. On hole 16, Rolling Logs, two logs slide across the lane: watch one go across and back, then putt so the ball passes the spot just after the log has moved away. A knock-back costs no penalty, only the stroke.",
        },
      ],
    },
    {
      heading: "5. Play safe near water",
      blocks: [
        {
          type: "p",
          text: "A pond costs you the putt and a penalty stroke, and you play again from the same spot. When the line to the cup runs close to a pond, it's usually better to putt to the safe side of the green and take two than to gamble on one. Narrow bridges are about aim, so take a moment to line the pull up straight before you let go.",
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
            "**Ghost ball:** passes through bumpers, windmills and logs for one putt. Save it for Twin Mills, Rolling Logs or the windmill on the last hole, where it takes the timing out completely.",
            "**Magnet cup:** the cup pulls the ball in from further away. Best on long putts you'd otherwise only lag close.",
            "**Sticky ball:** slopes don't move it and it stops sooner. Use it on The Valley or The Long Way, where a ball that runs too far rolls back down.",
            "**Mulligan:** take your last putt again. Keep it for the putt that went in the water or ran way past.",
          ],
        },
      ],
    },
    {
      heading: "7. Look before you putt",
      blocks: [
        {
          type: "p",
          text: "Every hole opens with a view of the whole hole: use those seconds to spot the ponds, slopes and the best line. Then drag anywhere away from your ball to turn the camera, and pinch or scroll to zoom in on a tight gap. Press 🔭 to look ahead up the course and ⟲ to come back to your ball. Seeing a bend from the side often shows you a bank you'd miss from behind the ball.",
        },
      ],
    },
    {
      heading: "8. Setting up a hole in one",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pick your holes.** Aces are realistic on short straight holes like First Putt, Plank Bridge and Little Hill. On holes with ponds or windmills, play for par.",
            "**Find the line first,** then judge the power. Imagine the ball stopping a little past the cup.",
            "**Use the rails.** A single bank off a rail can turn a two into a one, as on The Valley.",
            "**Repeat what worked.** Lily Lake is the same every time you play it, so remember the putt that went in last time.",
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
          text: "Start on Easy, where a long dotted guide shows where each putt will roll, then move up to Medium and Hard, and try the Daily to compare your score with everyone else's. New to the game? Start with [how to play mini golf](/guides/how-to-play-mini-golf/).",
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
      "Usually not. Firm putts are useful uphill, out of sand or for long banks, but a ball that's too fast runs past the cup and can roll into water.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
