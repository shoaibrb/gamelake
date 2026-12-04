import type { LegalSet } from "./types";

const en: LegalSet = {
  updatedLabel: "Last updated",
  about: {
    title: "About GameLake",
    description: "GameLake is a free browser games site: {games} games to play alone, with friends online or on one device, in 12 languages.",
    sections: [
      {
        heading: "What GameLake is",
        body: [
          "GameLake is a free games site that runs in your browser on a phone, tablet or computer. There are {games} games, all built by us, each with its own look and sound.",
          "Categories: card games, board games, puzzle games, word games, arcade games, io games and idle games, plus games for couples and parties.",
        ],
      },
      {
        heading: "Play together",
        body: [
          "{online} games can be played online. Send a friend a link or a six-letter code, post an open challenge, or play on one device. If nobody joins, Hops takes the empty seat.",
          "With an account you can add friends, see who is online and chat at private tables (13+).",
        ],
      },
      {
        heading: "Something new every day",
        body: [
          "{daily} games have a daily puzzle, the same for everyone that day. Keep a streak, level up, earn rewards and climb the leaderboards.",
        ],
      },
      {
        heading: "Twelve languages",
        body: [
          "English, Spanish, Portuguese, Turkish, French, German, Polish, Italian, Dutch, Swedish, Japanese and Korean. Word games use real word lists for each language, so a Korean crossword is a Korean crossword.",
        ],
      },
      {
        heading: "Fair by design",
        body: [
          "Skill decides. Puzzles, deals and levels come only from the game's own rules, never from how you've played, so nothing is tuned to make you lose. Stuck? Tap Hops for Teach me: he shows the next move and why.",
          "Ads never appear inside a game or on the home page. Guide pages and game pages may show ads from Google around the content.",
        ],
      },
      {
        heading: "Play your way",
        body: [
          "Play as a guest with nothing to fill in. An account needs only a username and password, no email, and keeps your progress on every device. Any game can be saved for offline play.",
        ],
      },
      {
        heading: "Who runs GameLake",
        id: "contact",
        body: [
          "GameLake is independent and makes its own games. Ideas, bugs or questions: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Open-source notices",
        body: [
          "Word lists use data from wordfreq by Robyn Speer and contributors (CC BY-SA 4.0). The Chess game review uses [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licence and source](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description: "What GameLake stores on your device and our servers, why, how long we keep it, your choices and rights, and how to delete it.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "The short version",
        body: [
          "GameLake collects as little as possible. You don't need to give us your name or email to play. We don't sell your data, and you can delete your account and scores at any time. Ads never appear inside a game; guide pages and game pages may show ads from Google around the content, which use cookies only with your consent where the law requires it.",
        ],
      },
      {
        heading: "Who runs GameLake",
        body: ["GameLake (gamelake.com) is responsible for the data described here. Contact: hello@gamelake.com."],
      },
      {
        heading: "What is stored on your device",
        body: [
          "To make the games work, we keep a few things in your browser's local storage: your game progress and saved games, settings such as sound, your level, XP and the rewards you use, and, once you've finished a game, a random session key that links this device to your guest player or account.",
          "While a tab is open, it also keeps a short marker of the newest data it has received from our database, so the pages you open next show your latest scores and settings. It holds nothing about you and is removed when you close the tab.",
          "This stays on your device. You can remove it at any time by clearing this site's data in your browser.",
        ],
      },
      {
        heading: "What is stored on our servers",
        body: [
          "Player profile: a random player ID, your nickname (a random one like \"Ripple902\" until you change it), your level, the rewards you use and game progress, so it can be restored on another device. We also keep an approximate country (a two-letter code from Cloudflare, never your IP address or city), shown to our team next to your profile.",
          "Account (only if you create one): your username and a securely hashed password. We never store your password itself, and an email address only if you add one or sign in with Google or Discord (see below). If you can't get into your account, our team can make a one-time link (it works once, for 24 hours) for you to choose a new password; we never see it. We keep a note of changes our team makes to an account, such as a corrected score or a reward given, until the account is deleted. Some games also keep a copy of your saved game on your account, so you can carry on from another device (for now: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). It is replaced each time you play and deleted with your account.",
          "Scores: the game, mode, score, whether you won and when you played, so leaderboards and your history work. Your nickname, level, frame and title are shown publicly on leaderboards.",
          "Leagues (with an account): each finished round adds league points on our server from the game, the mode, whether you won and the day; online games are added by the table server. We keep your points, league and group for each week, which days you played, how each week ended (place and whether you moved up or down), league prizes, which games you have earned points in, and nudges between friends (one a day). Your nickname, flag, level, frame, points and days played are shown to the other players in your group and on the boards. Daily counts are deleted after 3 days and nudges after 2; the weekly history stays while you have an account and is deleted with it. This device remembers the places in your group you last saw (gl-lb-seen) and rounds waiting to be sent (gl-league-q).",
          "Anonymous usage counts: each day we count how many times pages are opened and games are started and finished, by language and type of device (phone, tablet or desktop). These counts are not linked to you, your device or your IP address. To tell visitors apart from page views, each visit also gets a daily visitor code: a one-way code made from your IP address and browser type mixed with a random key that changes every day and is then deleted. We never store the IP address; the code can't be traced back to you, is different every day and is deleted after 35 days.",
          "Visit and game activity: during a visit we record which games you open, start, finish or leave, how long you actively play (only while the page is open and you are using it), and whether you share a game, invite a friend or ask for a rematch, with your country code, type of device, language and where you came from (for example a search engine, the app that opened the link, or a link's campaign tags) and the page you arrived on. If you have an account or a guest profile, this is linked to it so our team can see a player's activity. To count returning visitors we set a cookie, gl_v, holding a random code. It is only sent to our counting address, lasts 13 months and is renewed when you come back. Where the law requires consent (the EU/EEA, the UK, Switzerland, Türkiye and Brazil) it is only set after you accept in the cookie notice, and never if your browser sends Global Privacy Control; if you decline later, it is deleted on your next visit. To leave out bots we also check whether a visit comes from a data-centre network. These records are deleted after 13 months. We also count when a sponsor's logo or button is shown or tapped, and when a sponsored reward is earned or worn, so we can tell sponsors totals; sponsors never learn who you are. For each game round we also count how many times you tap or press a key in the game, and note whether you left while its start screen was still showing, so we can see where a game loses people. When we post a notification (in the bell on Me or as a card in the corner of the page), we count when it is shown, closed or its button is tapped. Your browser remembers which notifications you have seen and closed (gl-notice-seen, gl-notice-closed, gl-notice-shown), and if you have an account the ones you closed are saved with your progress so they stay closed on your other devices. When you share or open an invite link, make or join an online table, or get a quick match, we also record that table's short code and whether you got a seat (and if not, why: for example the table was full or our server didn't answer), so our team can see which invites work and who played together. We also note your device's time zone (for example UTC+3), so our team sees play times in your own hours. For some games we also note how far a round got (for example which question, card or lock you reached), so we can see where people stop. We also record which pages you open during a visit (for example a guide, a game or a category page), in what order and how long you actively spend on each, so we can see which pages people read and whether they go on to play. These page records are deleted after 100 days.",
          "Error reports: if something breaks on a page, it sends us the error message, the page and game, the version of the site and a short device description (such as \"iOS, Safari, phone\"), so we can fix it. Nothing that identifies you is included, and reports are deleted after 30 days.",
          "Security records: to stop people guessing passwords or flooding the site, we briefly record the IP address used for sign-in, sign-up and guest-creation attempts. These records are deleted after 24 hours.",
        ],
      },
      {
        heading: "Signing in with Google, Discord or an email",
        body: [
          "You can sign up or sign in with Google or Discord instead of a password. We then receive from them your account's ID number with them, the name you use there and your email address (from Discord only if Discord has checked it). We use them only to sign you in, to show the name the first time, and so that \"Forgot password?\" can reach you. We never post anything for you and never get your contacts or password. You can unlink Google or Discord in Me › Settings › Sign-in methods (as long as one way in is left); deleting your account deletes all of it.",
          "If you add an email yourself, we send one email with a link to confirm it; the link works for 24 hours. When you use \"Forgot password?\", we send a link to the email on your account so you can choose a new password yourself; it works once, for 30 minutes. We send no other emails and never add you to a mailing list. The emails go out through Cloudflare's email service.",
        ],
      },
      {
        heading: "Chat at private tables",
        body: [
          "At tables you open with a friend's link, players with an account who have finished 3 online games can type messages; quick-match tables only have preset emotes. Chat is for people aged 13 and over.",
          "Every typed message is kept with your player ID, username, the table code, the game and the time, including messages our automatic filter stopped (never shown to anyone). We keep them for 30 days so we can check reports and keep players safe, then delete them. If a player is reported, warned, muted or banned, their messages are kept with that case for up to 1 year instead.",
          "If someone reports a player, the report keeps a copy of the table's recent messages. Reports, mutes and bans, and any appeal you send, are kept for 1 year, as a record of how we handled them, and may be shared with the authorities if the law requires it. Hiding someone's messages only changes your own screen and isn't stored.",
          "So that banned players can't just make a new account, we also keep a coded fingerprint of the network you type from: a one-way, keyed hash of your IP address (the address itself is never stored). It is deleted after 30 days. If an account is banned, the fingerprints of its networks are kept while the ban lasts, at most 30 days, and a new account made after the ban that types from one of them is held until we have looked. Accounts made before the ban are never affected.",
          "The filter and the automatic mutes run on our servers; a person on our team reviews reports and appeals. You can appeal a mute or ban from the chat box once.",
        ],
      },
      {
        heading: "Friends, challenges and notifications",
        body: [
          "Before you can chat or add friends, we ask the year you were born. We keep only whether you are 13 or older, never the year: on your account and on this device (gl-age). Under 13 means no chat and no friends; every game, online games included, still works. To keep children under 13 safe, chat lines are checked automatically for someone saying they are under 13, and players can report someone who seems under 13. Our team may then look at that account's chat, games and the people it plays with, and may set the account to under 13 or ask the age question again.",
          "With an account you can add friends. We keep your friends, friend requests (deleted after 60 days if not answered), the players you block, and which account you played a game with online and when (deleted after 90 days, used for \"you've played together\" and for who may send you requests). Your privacy choices (who can send requests, who can challenge you, who sees you online) are kept with your account. Everything starts private, and all of it is deleted with your account.",
          "Open challenges you post stay on our table server for up to 10 minutes with your player name, level and the game; nothing else is stored. Friends see that you're online only while GameLake is open in one of your tabs, and only if you allow it. At an online table the other players see a small flag of the country your connection comes from; the table forgets it when it closes.",
          "When friends can see you online, they also see which game's page you have open (\"Playing Chess\"); nothing is kept once you close it. For a game between two accounts we keep how many times each of you won against the other in that game (deleted after a year), so Friends can show \"you're 2–1 against her\".",
          "If you turn on notifications, we keep your browser's push address, language and time zone and, when you're signed in, your account, so a friend's challenge or someone taking yours can reach you. Every push is empty; your device asks us for the text, which we keep for 30 days in your inbox on Me. We don't send them between 11 pm and 8 am your time. Turn them off any time in Me › Settings.",
          "In Me › Settings you choose which notifications come: daily puzzles, a streak about to end (8 pm, from your saved progress: last daily day, streak and shields), challenges and rematches, and rewards unlocked (such as last week's crown). We keep those choices with your push address and on this device (gl-push-off). With an account, challenges, a streak about to end and crowns also go to the inbox on Me even when notifications are off; this device remembers what you've read or dismissed there and which rewards it has seen unlocked (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Your progress also keeps a few counts for each month (games played, your favourite game, best daily streak, best weekly place and new badges) for the monthly recap on Me; the recap picture is made on your device and goes nowhere unless you share or save it. This device remembers when you last opened Me and your weekly place (gl-me-seen, gl-me-rank0), for the \"While you were away\" card and the places you climbed this week. When the player just above you on this week's board beats one of your bests, Me and the inbox say so, from the scores already on the leaderboards; this device remembers when it first showed it (gl-rival-seen).",
        ],
      },
      {
        heading: "If you submit a game",
        body: [
          "When you send a game through the For developers page, we store your name or studio name, your email address, the game's title, description, category and languages, the links you give us, the language of the page and when you sent it. We use this only to review the game and reply to you about it, with your consent. We don't add you to any mailing list.",
          "We keep submissions for up to 12 months after we've finished reviewing them, or longer for games we publish (so we can credit you). Ask us at hello@gamelake.com and we'll delete yours sooner. To stop spam, the IP address used to send the form is kept in our security records for up to 24 hours.",
          "Embedded games: when a GameLake game is embedded on another website, we count how many times it loads per day and per website (the site's domain name only), and how many different people viewed it that day, using the same daily visitor code. Embedded games don't create a player profile or send scores; progress stays in the browser.",
        ],
      },
      {
        heading: "If you email us",
        body: [
          "When you write to hello@gamelake.com, we keep your message, your email address and name as your mail app sends them, any attachments, and our replies in our own mailbox, stored with Cloudflare (which also delivers the emails we send). We use them only to answer you and never add you to a mailing list. We keep a conversation for up to 2 years after the last message; messages we delete or mark as spam are erased after 30 days. Ask us and we'll delete yours sooner.",
        ],
      },
      {
        heading: "If you support GameLake on Patreon",
        onlyWhen: "support",
        body: [
          "If you choose to support GameLake on Patreon, payments are handled by Patreon under its own privacy policy; we never see your card or bank details. When you connect Patreon to your GameLake account, Patreon tells us only your Patreon account number, whether you support GameLake and how much a month. We keep that with your account to switch your perks and supporter badge on or off, and Patreon updates us when it changes. Your GameLake name can appear on the supporters wall (never the amount); you can hide it or unlink Patreon in Me › Settings, and it's deleted with your account.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "We use this data only to run the games, save your progress, show leaderboards, keep the site secure and understand which games people enjoy. Our legal basis is providing the service you ask for and our legitimate interest in keeping it safe and improving it.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "GameLake does not use cookies for playing. We set one security cookie for site administrators. We also use Google Analytics (Google Ireland Limited and Google LLC), which sets the cookies _ga and _ga_ followed by a code. They last up to 2 years and help us see which pages and games people use, with your IP address anonymised. Where the law requires your consent (the EU/EEA, the UK, Switzerland, Türkiye and Brazil) we ask once, with a small notice, and nothing from Google loads unless you accept; \"Decline\" works as well as \"Accept\". Elsewhere, including the United States, Google Analytics runs unless you opt out. Everywhere you can change your choice at any time with \"Cookie settings\" in the footer (declining deletes the cookies), and we honour the Global Privacy Control signal from your browser. In the EU/EEA, the UK and Switzerland, this notice may be Google's consent message, which also asks about ads on our guide pages (see \"Ads on guide pages\"). Our own visit counter also sets one cookie, gl_v (a random code for counting returning visitors, 13 months), under the same consent rules. Our notice also has \"More options\", where you can allow analytics and personalised ads separately; with personalised ads off, ads on GameLake don't use cookies to profile you.",
        ],
      },
      {
        heading: "Ads on guide pages",
        body: [
          "Our strategy guides may show ads from Google AdSense (Google Ireland Limited and Google LLC). Games themselves and the home page never show ads. Game pages may show them around the game (beside it, under the row of games and beside its guide), never inside it; everything in this section about guide pages applies to them too. On guide pages, Google and its ad partners may use cookies and similar technologies to show ads, limit how often you see them, measure them and prevent fraud, and, if you allow it, to choose ads based on your interests. Google acts as a separate controller for this; you can read how Google uses data at [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "In the EU/EEA, the UK and Switzerland we ask for your consent with Google's consent message, which lists the purposes and ad partners; you can accept, refuse or choose, and change your mind at any time with \"Cookie settings\" in the footer. If you refuse, guide pages may still show basic ads that don't use cookies to profile you. In the United States you can turn off personalised ads with the privacy link Google shows on guide pages, or at any time at [myadcenter.google.com](https://myadcenter.google.com).",
          "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to GameLake or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to GameLake and/or other sites on the internet. You can opt out of personalised advertising in Google's [Ads Settings](https://adssettings.google.com), and opt out of some third-party vendors' cookies for personalised advertising at [aboutads.info](https://www.aboutads.info/choices/) (in Europe, [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Who else processes data",
        body: [
          "The site is hosted by Cloudflare, which delivers the pages and stores the database. Like any web host, Cloudflare processes your IP address to deliver the site and protect it from attacks. If you accept analytics cookies, Google (Google Analytics) also receives your page views and an anonymised IP address, and acts as our processor; data may be transferred outside your country under Google's standard safeguards. Under the same choice, Ahrefs (Ahrefs Pte. Ltd., Singapore) counts page views for us with Ahrefs Web Analytics: it sets no cookies and stores nothing on your device, receives the page address, where you came from and your IP address (used only to work out your country, not stored), and acts as our processor. Otherwise we don't share your data with anyone else.",
          "On guide pages, Google (AdSense) and the ad partners listed in Google's consent message receive data such as your IP address and device information to show and measure ads, as described in \"Ads on guide pages\".",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep your profile, account and scores until you delete them. Guest players who haven't played for a long time may be removed. Security records are deleted after 24 hours.",
        ],
      },
      {
        heading: "Your choices and rights",
        body: [
          "You can change your nickname, sign out, or delete your account and all your scores at any time on the My games page. Depending on where you live, you may also have the right to access, correct, export or delete your data, or to object to how it's used; write to hello@gamelake.com and we'll help. You can also complain to your local data protection authority.",
        ],
      },
      {
        heading: "Children",
        body: [
          "GameLake is a general-audience site and anyone can play as a guest. We don't knowingly collect personal information from children under 13 beyond what's needed to run the games. If you believe a child has created an account, contact us and we'll delete it.",
        ],
      },
      {
        heading: "Changes",
        body: ["If we change how we handle data, we'll update this page and the date at the top."],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    description: "The simple rules for using GameLake: accounts and nicknames, playing fair, our content, embedding our games, game submissions and changes.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Using GameLake",
        body: [
          "GameLake is free to use for personal entertainment. By playing, you agree to these terms. If you don't agree, please don't use the site.",
        ],
      },
      {
        heading: "Accounts and nicknames",
        body: [
          "Keep your password to yourself; you're responsible for what happens on your account. Nicknames appear publicly on leaderboards, so don't use names that are offensive, impersonate someone, or include personal information. We may change any nickname or remove any account that breaks these rules.",
        ],
      },
      {
        heading: "Play fair",
        body: [
          "Don't cheat, use bots or scripts, submit fake scores, or try to break, overload or get unauthorised access to the site. We may remove scores and suspend players who do.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Be kind. No insults, hate, sexual talk, threats, spam or ads, and never ask for or share personal details (real names, addresses, phone numbers, social media or other apps). Don't try to get around the filter.",
          "Messages that break these rules are stopped automatically, and repeating them mutes you: 2 in 10 minutes for an hour, a third in a day for 24 hours. Reports from 2 people mute you until we have looked. We may warn, mute or ban anyone from chat, or close their account; 3 confirmed warnings or mutes in a year mean a 7-day chat ban. You can appeal once from the chat box. Making a new account to get around a ban isn't allowed: new accounts that chat from a banned player's network are held until we have looked.",
        ],
      },
      {
        heading: "Our content",
        body: [
          "The games, artwork, characters (including Hops), text and code on GameLake belong to GameLake. You're welcome to share links and screenshots, but please don't copy or republish the games or artwork.",
        ],
      },
      {
        heading: "Embedding our games",
        body: [
          "You may embed GameLake's own games on your website for free, using the code from the Embed button or the For developers page. Keep the frame, the GameLake bar and the credit link as they are: don't crop, cover, overlay or hide them, don't present the games as your own, and don't embed them on sites with illegal, adult, hateful or gambling content. Embedding gives you no rights to the games beyond showing them this way. We may disable embedding for sites that break these rules (the game is then replaced by a link to play it on GameLake), and change or retire games at any time.",
        ],
      },
      {
        heading: "Game submissions",
        body: [
          "If you send us a game, you keep the copyright. You give GameLake a free, non-exclusive, worldwide licence to host, adapt, translate and show the game with GameLake branding, including in embeds on other sites, and you confirm that you have the rights to everything in it. In return we credit you with your name and a link on the game's page and in our credits. We don't pay for submissions and aren't obliged to publish any game. We review and rebuild accepted games ourselves; submitted code never runs on GameLake unreviewed.",
        ],
      },
      {
        heading: "No guarantees",
        body: [
          "We work hard to keep GameLake running smoothly, but the site is provided as it is, without guarantees. Progress saved only on your device can be lost if your browser's data is cleared. To the extent the law allows, GameLake isn't liable for any loss arising from using the site.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "We may update the games and these terms from time to time. The date at the top shows the latest version. Questions? Write to hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default en;
