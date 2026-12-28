/* ==========================================================================
   CONTENT — the single source of truth for all personal text and images.
   --------------------------------------------------------------------------
   Everything on the site reads from this file. To customize the website:
     1. Replace the placeholder strings below with your own writing.
     2. Swap the placeholder image paths (assets/photos/…) for your photos.
     3. Add or remove songs, photos, and "Open When" letters by editing the
        arrays — no other file needs to change.

   RULES OF THE FILE
   - Any string can be edited freely; empty strings are hidden gracefully.
   - Images: put your files in assets/photos/ (or any folder) and update
     the "src" paths. Recommended: .jpg/.webp, ~1200px wide, < 400 KB each.
   - Song links: use a full Spotify or YouTube URL. If "link" is empty,
     the button is hidden automatically.
   ========================================================================== */

window.SITE_CONTENT = {

  /* ---------- 1. HOMEPAGE ---------- */
  hero: {
    kicker: "A little something, made with love",          // small line above the title
    title: "For Verity",                                  // the big heading
    subtitle: "PLACEHOLDER — a short, sweet line about what this page is.",
    hint: "Scroll slowly. This page keeps its secrets in order.",
  },

  footer: {
    note: "PLACEHOLDER — e.g. \u201CMade by hand, for the one and only.\u201D",
  },

  /* ---------- 2. THE LETTER ---------- */
  letter: {
    greeting: "My dearest Verity,",
    // Each array item becomes one paragraph. Long text is fine — it wraps.
    paragraphs: [
      "I know you asked me to write you a letter, but I wanted to do something a little more than that. I wanted to make you something that would last, something you could come back to whenever you wanted, and something you could keep with you in a non-tangible sense. I know it's a little unconventional, but I thought it would be a nice way to put together some of my favorite memories, things I love about you, and things I don't always do the best job of expressing.",
      "One thing I've always struggled with is putting abstract feelings into words. I'm better at explaining something when I can point to it or show you exactly what I mean, but explaining how much I love you is a lot harder. It's not that I don't know how I feel, because I do. I just don't always know how to translate those feelings into words that do them justice. This however is not a valid reason for having never written you a full letter. So I am putting forth my maximal effort and locking in.",
      "Something that never fails to make me smile is when I retrospect on the very beginnings of our relationship. I remember driving you to school in my Jeep and being an absolute nervous wreck. My heart would be racing due to the fact that you were sitting next to me. Looking back on it, my nervousness seems so silly seeing as how comfortable I have become in your presence. I remember texting you on snapchat, staying up into the morning hours racking my brain for things to say that wouldn't make you think I was a complete weirdo. I also think about our first \"date\" when Makenna, Avery, you, and I went to Culver's and then played mini golf. I remember how excited but yet nervous I was. When we finally got some time alone at Culver\u2019s I could barely open my mouth, all I could muster up was some small talk about wrestling.",
      "Something I don't think I've ever properly explained to you is how much I appreciate how you've gotten to know me. As you know I used to struggle heavily socially. But you are so patient and easy to talk to that I was able to work through that. I have never felt comfortable opening up to anyone before you. I truly feel like you are the only person on this Earth that understands me. I attribute the vast majority of my social progress to you and I thank you for that.",
      "I also want you to know that I notice all the little things you do for me. Even if I don't always say anything about them, they mean significantly more than you probably realize. Like when we're at wrestling tournaments and you give me shoulder massages even though you really don't have to. Or how you always apologize when you know you've upset me, because you genuinely care about how I feel. Or when you can tell something is off and take the time to ask what's wrong instead of just ignoring it. Those things might seem small, but in reality they're some of the things that make me feel the most loved. I appreciate that you pay attention to me and that you care enough to notice things I don't even say out loud.",
      "There are also just so many things about you that I love. I love your smile, and I don't think I'll ever get tired of seeing it. I love how competitive you get when we play little games, even when there's absolutely nothing to win. I love how you reassure me when I'm feeling stupid or weak, and how you somehow make me feel better about things I would otherwise internalize and beat myself up over. I love that I can be myself around you without worrying about how I'm being perceived. And truthfully, you could pop a trillion pimples and I genuinely don't think it would make me love you even an ounce less (lets not test it though).",
      "This is of course one of the biggest things I've come to appreciate about our relationship. It's not just that I have someone to spend time with or someone to call my girlfriend. It's that I have someone I can actually be myself around. Someone who wants to know me, who cares about how I'm doing, who makes me laugh, and who makes even the most ordinary days better. I don't think you realize how rare that is for me, or how much I value it.",
      "I could keep going and find another hundred things to write about, but I don't want to turn this into an entire novel. I mostly just wanted to make sure you knew how much I appreciate you. I know I'm not always the best at putting my feelings into words, and sometimes I probably don't express just how much I care about you. But I hope that through this, and through everything else I do, you can understand at least a little bit of it.",
      "I'm really happy that I get to be with you, and even happier that I get to keep getting to know you. I look forward to all the memories we haven't made yet, all the places we haven't gone, and all the random little moments we'll probably end up remembering years from now.",
    ],
    closing: "I love you, and I'm really glad it's you. \u2764\uFE0F",
    signature: "Jude",
  },

  /* ---------- 3. OUR SOUNDTRACK ----------
     Add/remove/reorder songs by editing this array.
     Fields: title, artist, link (Spotify/YouTube URL
     or "" to hide the button), cover (image path — any placeholder works;
     a missing image falls back to a generated cover). */
  songs: [
    {
      title: "Everlong",
      artist: "Foo Fighters",
      link: "https://open.spotify.com/track/4nwkGGKnNBZFQ8wA3fbcwq",
      cover: "assets/photos/placeholder-cover-1.svg",
    },
    {
      title: "Loving Machine",
      artist: "TV Girl",
      link: "https://open.spotify.com/track/7JEzAlwHhCD2M1cYE6BeqJ",
      cover: "assets/photos/placeholder-cover-2.svg",
    },
    {
      title: "Don\u2019t Follow",
      artist: "Alice in Chains",
      link: "https://open.spotify.com/track/6PwvQd890aoV7Pq8gEXO16",
      cover: "assets/photos/placeholder-cover-3.svg",
    },
    {
      title: "Starting Over",
      artist: "LSD and the Search for God",
      link: "https://open.spotify.com/track/5dRe26M7Fy71bqGpB4ltyl",
      cover: "assets/photos/placeholder-cover-4.svg",
    },
    {
      title: "Escape (The Pi\u00F1a Colada Song)",
      artist: "Rupert Holmes",
      link: "https://open.spotify.com/track/5IMtdHjJ1OtkxbGe4zfUxQ",
      cover: "assets/photos/placeholder-cover-5.svg",
    },
  ],

  /* ---------- 4. PHOTO GALLERY ----------
     Each photo becomes a polaroid. Fields:
       src      — image path (replace placeholders with real photos)
       caption  — optional short caption shown under the photo
     Rotation is randomized per photo at load, so personality is automatic. */
  photos: [
    { src: "assets/photos/placeholder-photo-1.svg", caption: "PLACEHOLDER caption" },
    { src: "assets/photos/placeholder-photo-2.svg", caption: "PLACEHOLDER caption" },
    { src: "assets/photos/placeholder-photo-3.svg", caption: "PLACEHOLDER caption" },
    { src: "assets/photos/placeholder-photo-4.svg", caption: "PLACEHOLDER caption" },
    { src: "assets/photos/placeholder-photo-5.svg", caption: "PLACEHOLDER caption" },
    { src: "assets/photos/placeholder-photo-6.svg", caption: "PLACEHOLDER caption" },
  ],

  /* ---------- 5. OPEN WHEN… ----------
     One entry per envelope. Fields:
       category — the label on the envelope, e.g. "Open when you're sad"
       letter   — the letter revealed when opened. Use an array of strings
                  for paragraphs, or a single string.
     These are drafts — edit freely. */
  openWhen: [
    {
      category: "Open when you\u2019re sad",
      letter: [
        "Hey you. I don\u2019t know what kind of day it\u2019s been, but I\u2019m here, and I\u2019m not going anywhere. You don\u2019t have to be okay right now \u2014 you just have to be you, and that\u2019s already enough.",
        "If you need something small to hold onto: I think about you more than you know. And whatever this feeling is, it will pass \u2014 and I\u2019d rather sit in it with you than talk you out of it.",
      ],
      greeting: "Hey you,",
      closing: "Always yours,",
      signature: "Jude",
    },
    {
      category: "Open when you miss me",
      letter: [
        "Hi, it\u2019s me \u2014 the one you\u2019re missing. I know the distance feels heavy right now, but I want you to know I\u2019m missing you too, probably just as much.",
        "Until I can hold you again, here\u2019s something small to keep: every text I send you, I mean. Every time I think about you, I mean it.",
      ],
      greeting: "Hi, it\u2019s me,",
      closing: "Soon, I promise,",
      signature: "Jude",
    },
    {
      category: "Open when you need a smile",
      letter: [
        "Hello! You opened this because something needed to lift you, so here\u2019s the truth: you have this whole thing of making me smile just by being you \u2014 your laugh, the way you tease me, the way you light up over the smallest things.",
        "And for the record: you\u2019re more loved than you know, and you\u2019re prettier than you think. Consider this your official pick-me-up.",
      ],
      greeting: "Hello,",
      closing: "There it is,",
      signature: "Jude",
    },
    {
      category: "Open when you can\u2019t sleep",
      letter: [
        "Still awake? Okay. Here\u2019s my gentle nudge: put the phone down. Whatever you\u2019re scrolling won\u2019t get better the longer you stay up, and your brain will thank you in the morning.",
        "Take your melatonin, let the screen go dark, and let yourself rest. You\u2019ve done enough for today. The world will still be there tomorrow \u2014 and so will I.",
      ],
      greeting: "Still awake?",
      closing: "Now go to sleep, love,",
      signature: "Jude",
    },
    {
      category: "Open when you need a reminder of how much I love you",
      letter: [
        "My love \u2014 you asked for a reminder, so here it is, in case you ever forget: I love you. Not in a vague way. In a specific, every-day, I-notice-the-little-things way.",
        "I love how you make ordinary days better. I love that I can be myself around you. And I love you more than I\u2019m good at saying \u2014 which is exactly why I keep writing letters like this one.",
      ],
      greeting: "My love,",
      closing: "Always, and always,",
      signature: "Jude",
    },
  ],
};