/**
 * What fighters say to each other. REL[speaker][opponent].
 * open: [what the speaker says first, what the opponent answers] (round 1 intro).
 * hit: after a big hit or a throw · taunt: during their taunt · special: as their special starts · win: round/match won.
 * react: said by the speaker when something happens to them (or the opponent does something).
 */
export type React = "oppSpecial" | "oppTaunt" | "shrunk" | "thrown" | "bopped" | "bop";
export type Rel = { open: [string, string][]; hit: string[]; taunt: string[]; special: string[]; win: string[]; react?: Partial<Record<React, string[]>> };

export const REL: Record<string, Record<string, Rel>> = {
  Trickster: {
    // a couple: he's always apologising
    Syla: {
      open: [
        ["Hey, Syla! …We're not actually fighting, right?", "Oh, we're fighting."],
        ["Before we start: nice shoes.", "Nice try."],
        ["Can we talk about this instead?", "We ARE talking. With fists."],
        ["I got pizza for after!", "Cancel it."],
        ["Is this about the thing? I can explain the thing.", "Which thing? There are SO many things."],
        ["Go easy, okay? I just ironed this hat.", "Hats don't need ironing, Trickster."],
      ],
      hit: ["Wait, I can explain!", "Sorry! Sorry! Reflex!", "That was the hat's fault!", "I didn't mean it! Sorry!", "Ow— not you, me. Sorry!", "I'll make it up to you!", "That one slipped, I swear!", "I'll fix the sink! Promise!"],
      taunt: ["C'mon, Syla… no? Okay. Sorry.", "Come here… actually, take your time.", "I'm waiting! …nicely."],
      special: ["It's just a tiny hat! Don't be mad!", "It wears off! Promise!"],
      win: ["I'm so sorry. Dinner's on me. Forever.", "I won? …Can I take it back?", "Please don't be mad. Please.", "Ice cream? Ice cream fixes this."],
      react: { oppSpecial: ["Okay, okay. Sitting.", "Sitting. I'm sitting."] },
    },
    // he keeps trying to teach Kuro
    Kuro: {
      open: [
        ["Okay. Today: the basic punch. Watch me.", "Look! A coin behind your ear!"],
        ["Lesson two: footwork. Feet go HERE.", "My feet are in my shoes."],
        ["Did you do the homework?", "I turned it into a dove."],
        ["Focus, Kuro. Fists up.", "Pick a card!"],
        ["Stance first. Then we fight.", "I have a rabbit in my sock."],
      ],
      hit: ["See? Elbow IN.", "Lesson one: block.", "Are you even listening?", "That's called a punch, Kuro.", "Write that down.", "Again. With feeling.", "This is free coaching, you know."],
      taunt: ["Copy me. Exactly this. …No.", "Your turn. Do it right.", "Watch the master."],
      special: ["Pop quiz! Size: small.", "Lesson three: hats."],
      win: ["Homework: everything.", "Class dismissed. You failed.", "Same time tomorrow. Bring a notebook.", "Teaching is hard."],
      react: { oppSpecial: ["That's not in the lesson plan!", "Where did you even LEARN that?"], oppTaunt: ["Put the rabbit away. Class is in session."] },
    },
    // pure trash talk; Script lags
    Script: {
      open: [
        ["Ready to lose again, noob?", "Ready to cry again, hat boy?"],
        ["Hey noob. Still on dial-up?", "Still in clown school?"],
        ["Is your internet working today?", "It's… loading."],
        ["Nice sweatpants. Laundry day every day?", "Nice hat. Hiding a bald spot?"],
        ["Did your hoodie come with a warranty?", "Did your face?"],
        ["I've seen scarier laundry.", "I've seen smarter hats."],
      ],
      hit: ["Get rekt, noob!", "Lag? Or just bad?", "Too slow! Buffering?", "Uninstall, noob!", "Check your ping!", "Sit down, sweatpants.", "Hood up, cry it out.", "That was free. Next one costs."],
      taunt: ["Come here, noob.", "I'll wait. Your Wi-Fi needs time.", "Right here. Try to load in."],
      special: ["Get small, stay small.", "Let's see you lag out of THIS."],
      win: ["GG EZ, noob.", "New hoodie. New Wi-Fi. New life.", "Another one for the hat!", "Go home, noob. Restart your router."],
      react: { oppSpecial: ["Oh great, he's lagging again.", "That's not skill, that's lag!"] },
    },
    // disappointed
    Samon: {
      open: [
        ["Samon. Is that mustard on your hoodie?", "Ketchup. Want some?"],
        ["Did you train at all this week?", "I trained my jaw!"],
        ["You promised me salad.", "Salad is a sandwich without the good parts!"],
        ["Why is there a fry in your pocket?", "For emergencies!"],
        ["Please tell me you warmed up.", "I ate a warm pizza. Counts?"],
      ],
      hit: ["We talked about this, Samon.", "Did you even train?", "Put. The burger. Down.", "That's what the gym is for.", "I believed in you.", "Push-ups, Samon. PUSH-UPS.", "Sigh."],
      taunt: ["Come on. Show me something. Anything.", "I'm waiting… with low expectations."],
      special: ["Maybe smaller means fewer snacks.", "Tiny Samon. Tiny portions."],
      win: ["I expected more. I always do.", "This hurts me more than you.", "Salad. Tomorrow. Mandatory.", "Disappointing. As usual."],
      react: { oppSpecial: ["Mid-fight? Really?", "You brought a BURGER?"], bopped: ["…unbelievable.", "I'm not even surprised."] },
    },
  },
  Syla: {
    Trickster: {
      open: [
        ["You forgot our anniversary.", "I did NOT… what's today's date?"],
        ["Where were you last night?", "Training! …ish."],
        ["You said you'd fix the sink.", "I'm fixing it… mentally."],
        ["Hat off. Hands up.", "Can I at least keep the hat?"],
        ["Your mother called.", "Oh no. What did I do?"],
      ],
      hit: ["That's for the anniversary.", "Couch. Tonight.", "Explain THAT.", "That's for the sink.", "And THAT's for your mother.", "You're doing the dishes. For a month.", "Stop smiling."],
      taunt: ["Talk to the hand, Trickster.", "Not listening.", "Save it."],
      special: ["Sit. We need to talk.", "Breathe, Trickster. Then apologise."],
      win: ["We'll talk about this at home.", "Apology accepted. Not.", "Enjoy the couch.", "That's what you get. Dinner at eight."],
      react: { shrunk: ["TRRIIICCCKKK MAAANN!!"], thrown: ["TRRIIICCCKKK MAAANN!!"] },
    },
    // father and daughter
    Script: {
      open: [
        ["Don't go easy on me, Father.", "I'll… go medium."],
        ["Father. Ready?", "Never. But okay."],
        ["Father, your Wi-Fi again?", "It's fine. It's… loading."],
        ["Show me what you've got, Father.", "I've got a sore back."],
        ["No holding back this time.", "I'll hold back a little."],
        ["I've been training.", "That's what I'm afraid of."],
      ],
      hit: ["That's for grounding me.", "Come ON, Father!", "Fight back!", "Stop apologising!", "That's for the curfew.", "Try, Father!"],
      taunt: ["Talk to the hand, Father.", "No lectures today."],
      special: ["Sit, Father. You need it.", "Breathe. Like you taught me."],
      win: ["Told you I'd win, Father.", "You went easy. I could tell.", "Rest, Father. I'll get the ice.", "Curfew's extended now, right?"],
      react: { oppSpecial: ["Don't you dare, Father."] },
    },
    Kuro: {
      open: [
        ["Hey Kuro. Don't vanish on me.", "No promises!"],
        ["Kuro. No tricks.", "Zero tricks! …Maybe one."],
        ["Let's keep this clean.", "Clean as a fresh deck!"],
        ["Ready when you are.", "Born ready! Hehe."],
        ["No rabbits today.", "The rabbit's off duty."],
      ],
      hit: ["You okay? Good. Again.", "Sorry, Kuro.", "Stay focused.", "Nice try.", "Up you get."],
      taunt: ["No card tricks. Talk to the hand.", "Not now, Kuro."],
      special: ["Sit with me, Kuro.", "Breathe, Kuro."],
      win: ["You're still my favourite magician.", "Good fight, Kuro.", "Tea's on me.", "Again tomorrow?"],
      react: { oppSpecial: ["Kuro, where— oh no."], oppTaunt: ["Aww. Okay, that's cute."] },
    },
    Samon: {
      open: [
        ["Samon. No food in the ring.", "But I'm hungry!"],
        ["Don't ask me for snacks.", "…Got any snacks?"],
        ["Focus, Samon.", "On what? Food?"],
        ["Breathe, Samon.", "Breathing makes me hungry."],
        ["Let's make this quick.", "Like a snack!"],
      ],
      hit: ["No snacks.", "Focus.", "Breathe, Samon.", "Put the fries away.", "Stop chewing."],
      taunt: ["Talk to the hand. Not the burger.", "No."],
      special: ["Sit, Samon. No eating.", "Breathe. Don't chew."],
      win: ["Go get your snack, Samon.", "Good. Now eat something.", "Breathe. And chew slower.", "Done. Lunch is yours."],
      react: { oppSpecial: ["Seriously? Now?"], bopped: ["Ew. Belly."] },
    },
  },
  Kuro: {
    Trickster: {
      open: [
        ["I brought a pigeon.", "Why would you… where did that even come from?"],
        ["Teacher! I invented a new move!", "Is it a real move this time?"],
        ["Is this the class with snacks?", "There are no snacks, Kuro."],
        ["Abracadabra!", "That's not a fighting stance."],
        ["Ready for my final exam!", "We haven't started the first lesson."],
      ],
      hit: ["Is THIS the basic punch?", "Learned it from a fortune cookie.", "Pick a card!", "Was that on the test?", "I call this one: the Surprise.", "Did I get a gold star?"],
      taunt: ["Meet my new teacher.", "He's a better student than me!"],
      special: ["Lesson one: now you see me…", "Watch closely, teacher!"],
      win: ["I passed! Gold star for me!", "Did I graduate?", "Can I teach next time?", "Ta-da! Class dismissed!"],
      react: { oppSpecial: ["Ooh! Can I borrow the hat?"], shrunk: ["Tiny! Like a magic trick!"] },
    },
    // friends
    Script: {
      open: [
        ["Script! Want to see a trick?", "No. …Okay, one."],
        ["Script! Did you lag again?", "…What? Sorry, I lagged."],
        ["Script! I missed you!", "We had lunch an hour ago."],
        ["Guess which hand!", "Neither. I know you."],
        ["You look serious. Smile!", "This IS my smile."],
        ["Best friends fight sometimes!", "Only in this game."],
      ],
      hit: ["Sorry pal! Magic!", "That one was for fun.", "Hehe, gotcha!", "Friendship punch!", "No hard feelings!"],
      taunt: ["Look, Script! A bunny! For you!", "Pet him! He's friendly!"],
      special: ["Close your eyes, buddy!", "Watch this, Script!"],
      win: ["Snacks on me after this!", "Ta-da! Still friends?", "Hug it out?", "Good game, pal!"],
      react: { oppSpecial: ["Ooh, shiny!"] },
    },
    // best buddies, giggling
    Samon: {
      open: [
        ["Samon! Pull my finger!", "Hehehe, not again!"],
        ["Samon! Guess what's in my hat!", "Hehe, a sandwich?"],
        ["Buddy! I made your fries disappear!", "Hehe, no you didn't, I ate them!"],
        ["Knock knock!", "Hehe, who's there?"],
        ["Samon! Hehe!", "Hehehe! Kuro!"],
      ],
      hit: ["Hehehe! Boop!", "Tickle attack!", "Hehe, belly boop!", "Gotcha, buddy!", "Hehehe, sorry!", "Wobble wobble!"],
      taunt: ["Hehe, watch this, buddy!", "Samon! Meet Mr. Fluffs!"],
      special: ["Hehe, where'd I go?", "Peekaboo, buddy!"],
      win: ["Hehe, rematch after nachos?", "Hehehe! Best buddy fight!", "Snack time! Hehe!", "Hehe, you're still my favourite."],
      react: { oppSpecial: ["Hehe, save me a bite!"], oppTaunt: ["HAHA! Ten out of ten!", "HAHA! Do it again!"] },
    },
    Syla: {
      open: [
        ["Syla! Card trick?", "Only if it's quick."],
        ["Pick a card, Syla!", "Hmm… the queen."],
        ["Syla! I learned a new trick!", "Show me after."],
        ["Ready, Syla?", "Always."],
        ["I'll go easy!", "Please don't."],
      ],
      hit: ["Oops! Got carried away!", "Sorry! Magic hand!", "Hehe, gotcha!", "Was that too much?", "Friendly poke!"],
      taunt: ["Syla! A bunny for you!", "Look, Syla! Ta-da!"],
      special: ["Now you see me, Syla…", "Watch closely!"],
      win: ["Good fight, Syla!", "Ta-da! Still friends?", "Tea after this?", "You were great!"],
      react: { oppSpecial: ["Ooh, can I sit too?"] },
    },
  },
  Script: {
    Trickster: {
      open: [
        ["You again.", "Me again. Hi, noob."],
        ["My ping is fine today.", "Said no noob ever."],
        ["Your jokes are bad.", "Your Wi-Fi is worse."],
        ["Let's make this quick.", "Quick? With YOUR connection?"],
        ["Take off the hat. It's embarrassing.", "Take off the sweatpants. Wait, no, don't."],
      ],
      hit: ["Shut up.", "Who's the noob now?", "Lag THIS.", "Your hat is ugly.", "That's for existing.", "That's for the hat.", "Still talking?"],
      taunt: ["HAHA! Your FACE!", "HAHAHA! That HAT!", "HAHA! Did YOU lag?"],
      special: ["Hold still. I'm lagging.", "Wait for it… buffering."],
      win: ["Who's the noob now?", "GG. Not EZ. But GG.", "Stay down. Forever.", "Burn the hat."],
      react: { shrunk: ["Give me my size back. NOW.", "Is this lag? Tell me this is lag."], oppTaunt: ["Stop waving at me."] },
    },
    Kuro: {
      open: [
        ["Go easy on me today.", "No promises, buddy."],
        ["Kuro. You ready?", "Born ready. Also born in a hat."],
        ["Same time next week?", "Only if you bring the chips."],
        ["Friendly fight. Nothing broken.", "Except the rules! Hehe."],
        ["No disappearing this time.", "I'll try. I won't."],
      ],
      hit: ["Good trick. Here's mine.", "Nothing personal.", "You okay? Good.", "Friendly fire!", "That one was a gift.", "You taught me that one."],
      taunt: ["HAHA! Your face when you vanish!", "HAHA! Okay okay, I'm good."],
      special: ["Sorry in advance, buddy.", "Don't take this personally."],
      win: ["Good fight. You still owe me five bucks.", "Up you get, buddy.", "Pizza after? My treat.", "Rematch whenever."],
      react: { oppSpecial: ["Where'd he… oh no."], oppTaunt: ["Where do you keep getting those?"] },
    },
    // Samon is creepy, Script is disgusted
    Samon: {
      open: [
        ["Why are you staring at me?", "No reason. Can I hold your sword?"],
        ["Stay. Over. There.", "But I wanna be close to you, Scripty."],
        ["Did you just lick your lips?", "Maybe."],
        ["Please. Shower first.", "I did! Last week!"],
        ["Not one step closer.", "I'll take two then."],
      ],
      hit: ["Ugh. It's sticky.", "Why is your belly WARM?", "I need a shower.", "Don't touch me.", "Gross. Gross. Gross.", "Is that… gravy?", "My hands smell like fries now."],
      taunt: ["HAHA… no. This isn't funny. You're gross.", "HA… ugh. Never mind."],
      special: ["Stay away from me.", "One cut. Then I wash my sword."],
      win: ["Never touch me again.", "I'm burning this hoodie.", "Somebody get me soap.", "Stay away. Forever."],
      react: { oppSpecial: ["Are you… eating at me?", "Close your mouth."], bopped: ["NO. NO BELLY."], oppTaunt: ["That's disgusting."] },
    },
    // father and daughter: he'd rather not fight
    Syla: {
      open: [
        ["Syla, can we not do this?", "Father. Fight me."],
        ["Did you eat breakfast?", "Father. Focus."],
        ["Let's just… talk it out?", "Talk with your fists, Father."],
        ["I'm too old for this, Syla.", "You say that every fight."],
        ["I'll go easy. Very easy.", "Don't you dare."],
      ],
      hit: ["Sorry! Sorry, Syla!", "I didn't mean that one.", "You okay? Need water?", "Was that too hard?", "Oh no. Kuro's gonna make fun of me for this.", "Let's take a break?", "Gentle! That was gentle!"],
      taunt: ["HAHA! I taught you that! …Kind of!", "HAHA! You're so serious! Like me!"],
      special: ["I'll be careful. I promise.", "Close your eyes. Just kidding. Don't."],
      win: ["Proud of you. Now go to bed.", "Ice pack's in the freezer.", "You did great. Don't tell Trickster.", "Good fight. Homework next."],
      react: { oppSpecial: ["Good. Let's both just sit. Nice.", "Finally. Some peace."] },
    },
  },
  Samon: {
    Trickster: {
      open: [
        ["Hey Trick! Got any snacks?", "…I'm not mad. Just disappointed."],
        ["Trick! I ran here! Well, walked.", "You took a taxi, Samon."],
        ["Good news, I only had two breakfasts!", "That's… progress, I guess."],
        ["Is the hat edible?", "No. Please don't."],
        ["Trick! Smell my hand. Bacon!", "Why are you like this?"],
      ],
      hit: ["Sorry Trick! My belly slipped!", "Oops. Extra cheese.", "Belly power!", "Did that count as cardio?", "Sorry! I'm hungry and angry!"],
      taunt: ["That burp was for you, Trick.", "You're welcome."],
      special: ["Snack break! Don't tell my trainer!", "Just one bite. Or six."],
      win: ["Victory burger! Want a bite? No? More for me.", "Told you snacks work!", "Cardio is overrated!", "Bacon for everyone! Not you."],
      react: { shrunk: ["Tiny me! Tiny snacks!", "Now everything looks bigger! Even burgers!"] },
    },
    Script: {
      open: [
        ["Script… you smell like fresh laundry.", "Don't. Come. Closer."],
        ["Scripty! I saved you a seat! On my lap!", "Absolutely not."],
        ["Your hoodie… is it soft? Can I touch it?", "No."],
        ["I had a dream about you.", "Stop talking."],
        ["Hey Scripty. Hungry?", "Not anymore."],
        ["Scripty! I unplugged your router for you!", "WHY."],
      ],
      hit: ["Hehe. Gotcha, Scripty.", "Your hoodie is sooo soft…", "Hug attack!", "You smell so nice up close.", "Scripty, wait!", "Hehehe. Warm."],
      taunt: ["That one was for you, Scripty.", "Smelled that? Hehe."],
      special: ["Snack with me, Scripty?", "Watch me eat, Scripty."],
      win: ["Selfie! Script? Script, come back!", "Same time tomorrow, Scripty?", "I'm keeping your sock.", "That was nice. For me."],
      react: { bop: ["Belly hug!", "Come back, Scripty!"] },
    },
    Kuro: {
      open: [
        ["Kuro! I saved you a fry!", "Hehe… it's in your ear."],
        ["Buddy! Hehehe!", "Hehehe! Samon!"],
        ["Kuro, do the burger trick!", "Hehe, I ate it."],
        ["I brought snacks for after!", "Hehe, I already ate them."],
        ["Hehe, you have something on your face.", "Hehe, it's a mustache trick!"],
      ],
      hit: ["Hehe, sorry buddy!", "Belly bump!", "Hehehe! Squish!", "Gotcha! Hehe!", "Boing! Hehe!"],
      taunt: ["Hehehe, that one smelled like nachos.", "Hehe! Excuse me!"],
      special: ["Snack break! Want some, buddy?", "Hehe, nom nom."],
      win: ["Hehehe, buddy hug!", "Hehe, nachos now?", "Hehe, good game, buddy!", "Victory snack! For both of us!"],
      react: { oppTaunt: ["Can I eat it?!", "Hehe, can I pet it? Or eat it?"], oppSpecial: ["Hehe, where'd you go?"] },
    },
    Syla: {
      open: [
        ["Syla, got snacks in those pockets?", "No. Breathe."],
        ["Are you gonna finish that?", "Finish what?"],
        ["Syla! Share your lunch?", "I ate. Months ago."],
        ["You smell like tea. Got cookies?", "No cookies."],
        ["Can we fight after lunch?", "It IS after lunch."],
      ],
      hit: ["Sorry! Got any crackers?", "Belly power!", "Oops! Snack?", "Hehe, gotcha!"],
      taunt: ["That one smelled like tea.", "Excuse me, Syla."],
      special: ["Snack break! Want a bite?", "Don't tell anyone."],
      win: ["Winner gets your lunch!", "Snack time! Want one? Mine.", "Good game! Now feed me.", "Hehe, I won. Cookies?"],
      react: { oppSpecial: ["Can I eat while I sit?"] },
    },
  },
};

/** Mirror matches: what a fighter says to their own double (REL[name][name]). */
export const MIRROR: Record<string, Rel> = {
  Kuro: {
    open: [
      ["Hey! That's MY trick!", "Pick a card. Any card."],
      ["Is this a mirror?", "Only if you blink first."],
      ["Two magicians, one stage.", "And only one rabbit."],
    ],
    hit: ["Ta-da! Copy THAT.", "Wrong rabbit!", "Your card was the seven of OUCH."],
    taunt: ["I do it better.", "Watch closely. Closer."],
    special: ["Now you see me…", "Two can play the vanishing game."],
    win: ["The real Kuro takes a bow.", "Nice try, copycat.", "Ta-da! And the fake one vanishes."],
  },
  Script: {
    open: [
      ["…Who's the copy?", "…You. You're lagging."],
      ["Same hoodie. Same lag.", "Mine loads faster."],
      ["Fighting myself. Finally a real opponent.", "…Agreed."],
    ],
    hit: ["…Mirror noob.", "Check your ping. It's mine.", "Desync detected."],
    taunt: ["…Loading a better me.", "Two of us. Still one noob."],
    special: ["…Lag spike. Mine's worse.", "Copy this. If it loads."],
    win: ["…GG. Me.", "The original never lags.", "Uninstalling the copy."],
  },
  Trickster: {
    open: [
      ["Nice hat. Where'd you steal it?", "Same place you did."],
      ["Only one of us can be the funny one.", "Then it's me. Obviously."],
      ["Is that a whoopee cushion?", "It's YOUR whoopee cushion."],
    ],
    hit: ["Prank'd by yourself!", "I saw that coming. I'm you.", "Hat check!"],
    taunt: ["Come here, me.", "My hat's taller."],
    special: ["Two hats! Double tiny!", "Shrink, copycat!"],
    win: ["The original prankster!", "Who was that? Me? Nah.", "Only one hat fits this head."],
  },
  Samon: {
    open: [
      ["Hey! You've got my snacks!", "These are MY snacks."],
      ["Two of us… that means half the food.", "Not if I eat faster."],
      ["Truce? We could share lunch.", "…Winner gets the dessert."],
    ],
    hit: ["Hands off my lunch!", "Belly versus belly!", "Mine's bigger. Hehe."],
    taunt: ["Smell that? My cookies.", "Who ate the last sandwich? Me. Both of me."],
    special: ["Snack break! Get your own!", "This one's mine. Probably."],
    win: ["Double dessert for me!", "Good game, me! Now we eat.", "All the snacks are mine. Both of them."],
  },
  Syla: {
    open: [
      ["Hm. A reflection.", "Hm. A worse one."],
      ["Breathe in.", "Breathe out. Then I hit you."],
      ["Only one of us is calm.", "Mm-hm. Me."],
    ],
    hit: ["Center yourself.", "Peace. Then pain.", "You flinched. I didn't."],
    taunt: ["Sit with it.", "I'm calmer than you."],
    special: ["Two can sit.", "Breathe. Win."],
    win: ["Only one inner peace.", "Namaste. Bye.", "Calm wins. Mine."],
  },
  Volt: {
    open: [
      ["Finally! Someone as fast as me!", "Faster! Watch!"],
      ["Everybody remember: I'm the REAL Volt!", "No, ME! V-O-L-T!"],
      ["Is my hair that cool?!", "Cooler! Zap!"],
    ],
    hit: ["Did you see THAT, other me?!", "Double zap!", "Remember THIS name!"],
    taunt: ["Faster than you! And you!", "Who's got the better mohawk?!"],
    special: ["Thunder for TWO!", "My lightning's brighter!"],
    win: ["The ORIGINAL Volt!", "Everybody saw that, right?!", "V-O-L-T! The real one!"],
  },
  Ronin: {
    open: [
      ["We meet… myself.", "Destiny is a mirror."],
      ["Only one headband may remain.", "Then let the wind decide."],
      ["I trained ten thousand days for this.", "I trained ten thousand and ONE."],
    ],
    hit: ["The wind chose me.", "A perfect palm. Mine.", "Your stance betrays you. Our stance."],
    taunt: ["Behold. The original pose.", "A ronin needs no twin."],
    special: ["Thunder Palm… times two.", "Feel the storm, reflection."],
    win: ["Only one Ronin walks away.", "The wind has spoken. Twice.", "Remember this name: Ronin. The real one."],
  },
  Juno: {
    open: [
      ["Hey! Copycat!", "YOU'RE the copycat!"],
      ["Small and loud. Times two!", "Louder! Way louder!"],
      ["Nobody's taller than me here!", "…That's fair."],
    ],
    hit: ["Who's the new girl NOW?!", "Rising fang! The real one!", "Small but faster!"],
    taunt: ["I'm the cute one!", "Copy THIS dance!"],
    special: ["Fang versus fang!", "Higher than you!"],
    win: ["Only one Juno! ME!", "Remember me NOW?", "The original is the best!"],
  },
};
for (const k of Object.keys(MIRROR)) (REL[k] ??= {})[k] = MIRROR[k];

/** Lines come out of a shuffled bag so the same one doesn't repeat until the others have been said. */
const bags = new Map<string, number[]>();
export function draw(key: string, list: string[]): string {
  let bag = bags.get(key);
  if (!bag || !bag.length) {
    bag = list.map((_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    bags.set(key, bag);
  }
  return list[bag.pop()!] ?? list[0];
}
export function drawPair(key: string, list: [string, string][]): [string, string] {
  const firsts = list.map((p) => p[0]);
  const a = draw(key, firsts);
  return list[firsts.indexOf(a)];
}

/** Volt, Ronin and Juno are side characters: the main five don't know them and barely care. */
export const SIDE = new Set(["Volt", "Ronin", "Juno"]);
export type Stranger = { open: string[]; reply: string[]; hit: string[]; win: string[] };
export const STRANGER: Record<string, Stranger> = {
  Kuro: { open: ["Who are you? Wanna see a trick?"], reply: ["Cool, cool. Pick a card.", "Nice to meet you, uh… whatever your name is."], hit: ["Sorry, new guy!"], win: ["Ta-da! Who were you again?"] },
  Script: { open: ["Who are you?"], reply: ["…Who?", "Don't care."], hit: ["Next."], win: ["Next."] },
  Trickster: { open: ["Do I know you? No? Good."], reply: ["Cool story. Anyway.", "Nobody asked, newbie."], hit: ["Sorry, what was your name?"], win: ["Who was that? Nobody? Thought so."] },
  Samon: { open: ["Hi stranger! Got snacks?"], reply: ["Cool! You got snacks?"], hit: [], win: ["Who cares who you are, let's eat!"] },
  Syla: { open: ["Have we met?"], reply: ["Okay. Breathe.", "Mm-hm."], hit: [], win: ["Nice meeting you. Bye."] },
};
/** What the side characters shout when they land something big (they want to be remembered). */
export const SIDE_HIT: Record<string, string[]> = {
  Volt: ["Did you see that?! Did ANYONE see that?!", "Zap! Remember the name!", "V-O-L-T!"],
  Ronin: ["The wind told me to do that.", "Remember this name: Ronin!", "Ten thousand days of training!"],
  Juno: ["Who's the new girl now?!", "Remember me NOW?", "Small but LOUD!"],
};

/** Weapon lines: what each fighter says when they pick one up, hit with it, get hit by one, smack themselves... */
export type WKey = "pickup" | "hit" | "hurt" | "self" | "catch" | "hat" | "zap" | "swing" | "eat";
export const WLINES: Record<string, Partial<Record<WKey, string[]>>> = {
  Kuro: { pickup: ["Ooh, a new prop!", "Nothing up my sleeve… except this!", "For my next trick: violence!"], hit: ["Ta-da!", "Abracadabra… BONK!"], hat: ["Wrong hat… oh well!"], hurt: ["Hey! That's not a magic wand!"], self: ["I meant to do that!"] },
  Script: { pickup: ["Acceptable.", "Not a sword. It'll do."], swing: ["…loading swing."], hit: ["…registered.", "Hit confirmed. Eventually."], hurt: ["That didn't load on my screen!"], self: ["…lag."] },
  Trickster: { pickup: ["Oh, this is gonna be good.", "Mine now!", "Prank level: maximum."], hit: ["Gotcha!", "Classic!"], catch: ["Return to sender!", "Nice throw. Mine now."], hurt: ["Rude! …but funny."], self: ["Nobody saw that."] },
  Samon: { pickup: ["Is this edible? …No? Okay, violence."], eat: ["Potassium!"], hit: ["Belly-powered!"], hurt: ["Not the belly!"], self: ["Ow! My eating face!"] },
  Syla: { pickup: ["Fine.", "If I must."], hit: ["Breathe.", "Shh."], hurt: ["Really?"], self: ["…Nobody saw that."] },
  Volt: { pickup: ["WEAPON! I GOT A WEAPON!"], hit: ["Did ANYONE see that?!"], zap: ["Why is it always ME?!", "ZZZT… worth it!"], self: ["I'M OKAY!"] },
  Ronin: { self: ["The nunchucks… betrayed me."] },
  Juno: { pickup: ["It's bigger than me! PERFECT!"], self: ["That was ON PURPOSE!"] },
};
/** Weapon-specific lines (only with that weapon). */
export const WLINES_FOR: Record<string, Partial<Record<string, { pickup?: string[]; hit?: string[] }>>> = {
  Ronin: { bat: { pickup: ["This blade… is a bat. It will do."] }, chair: { hit: ["The way of the chair."] } },
  Juno: { chair: { hit: ["Small girl, big chair!"] } },
};
/** When friends hit each other with a weapon: REL_W[speaker][opponent]. */
export const REL_W: Record<string, Record<string, string[]>> = {
  Trickster: { Syla: ["That was the chicken's fault!", "The pan slipped! Sorry!"], Script: ["Lag with THIS, noob!", "Download this chair!"], Kuro: ["Lesson four: chairs."], Samon: ["It's a banana. For your health."] },
  Syla: { Trickster: ["Hold still. It's a pan.", "Pan. Face. Now."], Script: ["Pan, Father. Pan."], Kuro: ["Nice prop, Kuro. Mine now."], Samon: ["Put the banana down."] },
  Script: { Trickster: ["Chair. Hat. Gone.", "Who's the noob now? Chair noob."], Kuro: ["Nothing personal. It's a bat."], Samon: ["Don't touch me. Touch this chair."], Syla: ["Sorry! The bat slipped!"] },
  Kuro: { Trickster: ["Is this on the test?"], Script: ["Sorry buddy! The chicken made me!"], Samon: ["Hehe! Chicken boop!"], Syla: ["Ta-da! Pan!"] },
  Samon: { Trickster: ["Can I eat this after?"], Script: ["Scripty! I brought you a pan! …Bonk!"], Kuro: ["Hehehe! Bonk, buddy!"], Syla: ["Got any snacks? No? Bonk."] },
};
