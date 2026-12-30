/*
 * WUNMOWIN — portfolio content
 * ------------------------------------------------------------------
 * Edit the text in this file to make the site yours. No build step.
 *
 * QUICK START
 * 1. brand / email / socials ....... your name, inbox and links
 * 2. reelUrl ....................... YouTube, Vimeo or .mp4 link
 * 3. projects[] .................... replace the sample cuts with your work
 *
 * For a project, add a videoUrl (YouTube, Vimeo or a direct video file)
 * and it will appear inside the case-study window. Leave it empty to
 * show "Ask for the full reel" instead.
 */
window.PORTFOLIO = {
  brand: "WUNMOWIN",
  tagline: "VIDEO EDITOR / POST-PRODUCTION",
  season: "PORTFOLIO / 2026",
  availability: "BOOKING 2026",
  email: "wunmowin@gmail.com",
  reelUrl: "https://www.youtube.com/watch?v=wuPG9b9VcLg",
  socials: [
    { label: "INSTAGRAM", url: "https://www.instagram.com/wunmowin/" },
    { label: "YOUTUBE", url: "https://www.youtube.com/@wunmowin" },
    { label: "TIKTOK", url: "https://www.tiktok.com/@wunmowin" },
    { label: "X", url: "https://x.com/WunMoWin_" }
  ],

  hero: {
    eyebrow: "INDEPENDENT VIDEO EDITOR / POST-PRODUCTION",
    lines: ["I CUT", "FRAMES", "INTO"],
    accent: "FEELING.",
    intro: "Trailers, music videos and brand films built on rhythm. I find the beat in the footage, then cut until every second earns its place.",
    primaryCta: "VIEW SELECTED WORK",
    secondaryCta: "START A PROJECT",
    reelCta: "PLAY SHOWREEL",
    tags: ["TRAILERS", "SHORT FILMS", "MUSIC VIDEOS", "BRAND FILMS"],
    frame: {
      file: "REEL_2026.MP4",
      scene: "SCENE 04 / TAKE 02",
      stamp: "● REC",
      footerLeft: "RAW → RHYTHM",
      footerRight: "SOUND ON",
      stickerTop: "OPEN FOR",
      stickerAccent: "BOOKINGS",
      stickerNote: "2026 SLOTS"
    }
  },

  marquee: [
    "TRAILERS",
    "SHORT FILMS",
    "MUSIC VIDEOS",
    "BRAND FILMS",
    "MOTION",
    "COLOR",
    "SOUND"
  ],

  work: {
    kicker: "01 / SELECTED WORK",
    note: "SIX CUTS / DIFFERENT PULSES",
    titleTop: "SELECTED",
    titleAccent: "CUTS",
    lead: "Six pieces, six different pulses. Each one starts with the same job: find the rhythm hiding in the footage.",
    footNote: "MORE CUTS AVAILABLE ON REQUEST",
    footCta: "REQUEST THE FULL REEL",
    projects: [
      {
        id: "runner-high",
        title: "RUNNER'S HIGH",
        category: "GAME TRAILER",
        year: "2026",
        runtime: "01:24",
        role: "EDIT / SOUND DESIGN",
        image: "assets/img/work-runner.webp",
        imageAlt: "Two silhouetted runners cross a red line on a bright yellow-green field.",
        blurb: "A 90-second trailer that starts as a countdown and ends as a full sprint. Hard cuts on movement, a rising sound bed and one held breath before the title.",
        brief: "Make the trailer feel like a chase, not a feature list.",
        approach: [
          "Open on stillness. Let the countdown do the heavy lifting.",
          "Cut on movement so each shot pushes the next one forward.",
          "Drop the sound for a single frame before the title. Let the silence shout."
        ],
        deliverables: ["16:9 master", "9:16 teaser", "Title cards"],
        tools: ["Premiere Pro", "After Effects", "CapCut"],
        videoUrl: "",
        tone: "lime",
        layout: "feature"
      },
      {
        id: "acid-bloom",
        title: "ACID BLOOM",
        category: "FASHION FILM",
        year: "2026",
        runtime: "00:48",
        role: "EDIT / MOTION",
        image: "assets/img/work-acid.webp",
        imageAlt: "Acid green poster with a sculpted digital face and repeating pixel type.",
        blurb: "A short fashion film cut like a flipbook. Hard rhythmic jumps, stuttered frames and split-second color flashes turn a single look into a full trip.",
        brief: "Turn one look into 48 seconds of pure momentum.",
        approach: [
          "Build the first pass on the beat grid, then break it on purpose.",
          "Repeat frames like a stutter until the rhythm feels physical.",
          "Keep the palette strict: acid green, black and one hit of hot pink."
        ],
        deliverables: ["16:9 film", "9:16 social cuts", "Looping teaser"],
        tools: ["Premiere Pro", "After Effects"],
        videoUrl: "",
        tone: "acid",
        layout: "square"
      },
      {
        id: "night-shift",
        title: "NIGHT SHIFT",
        category: "MUSIC VIDEO",
        year: "2025",
        runtime: "03:12",
        role: "EDIT / COLOR",
        image: "assets/img/work-helmet.webp",
        imageAlt: "A rider in a glossy black helmet and neon pink armor under blue night light.",
        blurb: "A performance-led music video with a mean case of insomnia. The edit circles the artist like a slow strobe, then snaps tight when the bass drops.",
        brief: "Make the room feel like the last hour of a very long night.",
        approach: [
          "Hold shots longer than is comfortable, then cut twice as fast.",
          "Match every camera push to a synth lift.",
          "Grade the shadows deep blue and let the pinks burn."
        ],
        deliverables: ["Performance cut", "Lyric version", "Vertical clips"],
        tools: ["Premiere Pro", "CapCut"],
        videoUrl: "",
        tone: "pink",
        layout: "portrait"
      },
      {
        id: "typography-motion",
        title: "TYPOGRAPHY MOTION",
        category: "MOTION GRAPHICS",
        year: "2026",
        runtime: "00:14",
        role: "MOTION DESIGN",
        image: "assets/img/work-typography.webp",
        imageAlt: "Cream word louder over glowing teal word Bolder on a dark gray background.",
        blurb: "A 14-second typography study made while learning After Effects. Two words slide in, stack up and glow with the beat.",
        brief: "Make type move with weight and sound.",
        approach: [
          "Start with the word. Let letterforms carry the motion.",
          "Time each reveal to the sound so the type lands on the beat.",
          "Keep the palette to two colors: cream and glow teal."
        ],
        deliverables: ["Vertical 9:16 short", "Cover frame"],
        tools: ["After Effects"],
        videoUrl: "https://www.youtube.com/shorts/sAHC__C0N5U",
        tone: "cobalt",
        layout: "portrait"
      },
      {
        id: "soft-error",
        title: "SOFT ERROR",
        category: "BRAND FILM",
        year: "2025",
        runtime: "01:10",
        role: "EDIT / COLOR / SOUND",
        image: "assets/img/work-soft-error.webp",
        imageAlt: "A fragmented profile portrait in purple, pink and lime collage pieces.",
        blurb: "A brand film about the beautiful mess of being online. Cut in overlapping layers, with digital fragments that resolve into one clear portrait by the final beat.",
        brief: "Make digital noise feel human, warm and a little bit funny.",
        approach: [
          "Layer screenshots, textures and macro shots into a visual murmur.",
          "Let the voiceover lead the pace and cut picture to its pauses.",
          "Resolve the chaos in the last five seconds. Earn the calm."
        ],
        deliverables: ["60s hero film", "30s cutdown", "Social teasers"],
        tools: ["Premiere Pro", "After Effects", "CapCut"],
        videoUrl: "",
        tone: "violet",
        layout: "portrait"
      },
      {
        id: "dead-channel",
        title: "DEAD CHANNEL",
        category: "EXPERIMENTAL SHORT",
        year: "2024",
        runtime: "02:40",
        role: "EDIT / SOUND / GRADE",
        image: "assets/img/work-glitch.webp",
        imageAlt: "Glitch collage with pixel figures, hot pink and acid green blocks and large vertical type.",
        blurb: "A lo-fi experiment in found footage and broken signals. The edit behaves like a damaged transmission: repeating, skipping and finally snapping back into focus.",
        brief: "Build a short that feels like flipping channels at 3 a.m.",
        approach: [
          "Treat every channel as its own rhythm. Hard-cut between them.",
          "Use tracking errors and frame holds as punctuation.",
          "Land on the one clean shot that makes sense of the noise."
        ],
        deliverables: ["Short film", "Loop pack", "Poster frames"],
        tools: ["Premiere Pro", "After Effects", "CapCut"],
        videoUrl: "",
        tone: "acid",
        layout: "banner"
      }
    ]
  },

  approach: {
    kicker: "02 / APPROACH",
    note: "STORY → RHYTHM → FINISH",
    titleTop: "HOW I BUILD",
    titleAccent: "A CUT.",
    lead: "Great editing is invisible until you feel it. My process keeps the story in front and the ego in the bin.",
    steps: [
      {
        title: "FIND THE PULSE",
        label: "STORY FIRST",
        body: "I watch everything, log the gold and find the emotional spine. Before a single cut, we agree on what the piece needs to make people feel.",
        tags: ["STORY", "SELECTS", "STRUCTURE"]
      },
      {
        title: "BUILD THE RHYTHM",
        label: "PACE IS EVERYTHING",
        body: "Picture and sound get assembled together. Cuts land on breath, movement and music. Then I watch it with the sound off to check the pace still works.",
        tags: ["PACING", "SOUND", "MUSIC"]
      },
      {
        title: "FINISH THE FEELING",
        label: "SWEAT THE DETAILS",
        body: "Color, titles, texture and mix. I polish the details, trim the last three frames and deliver versions sized for every screen you need.",
        tags: ["GRADE", "MOTION", "DELIVERY"]
      }
    ],
    quote: {
      before: "IF A CUT DOESN'T ADD ",
      highlight: "FEELING",
      after: ", IT'S JUST A BUTTON PRESS."
    },
    quoteLabel: "— THE ONLY RULE"
  },

  about: {
    kicker: "03 / ABOUT",
    note: "REMOTE / WORLDWIDE",
    titleTop: "ALL KILLER.",
    titleAccent: "NO FILLER.",
    lead: "I'm an independent editor who likes sharp cuts, loud color and quiet moments that land.",
    body: [
      "I work with directors, brands and musicians who have a lot of footage and a strong point of view. My job is to turn that pile into a piece that moves people without wasting their time.",
      "No bloated timelines. No effects for the sake of effects. Just clear storytelling, tight pacing and sound that does half the work."
    ],
    toolkit: ["Premiere Pro", "CapCut", "After Effects"],
    boardCaption: "REF BOARD / LOUD, SHARP, ALIVE",
    sticker: ["CUTS", "ON", "BEAT"]
  },

  contact: {
    kicker: "04 / NEXT FRAME",
    note: "AVAILABLE FOR FREELANCE & REMOTE WORK",
    eyebrow: "HAVE FOOTAGE? A ROUGH IDEA? A DEADLINE?",
    titleLines: ["LET'S MAKE", "THE CUT", "LAND."],
    body: "Send the brief, the footage or just the seed of an idea. Tell me what you are making and when it needs to land.",
    ctaLabel: "START A PROJECT",
    copyLabel: "COPY EMAIL",
    copiedLabel: "EMAIL COPIED",
    small: "NO PRESSURE. JUST SEND THE FOOTAGE."
  },

  footer: {
    line: "ALL CUTS RESERVED.",
    backToTop: "BACK TO TOP ↑"
  }
};
