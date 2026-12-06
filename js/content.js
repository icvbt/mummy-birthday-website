/* ==========================================================================
   ✏️  EDIT ME — everything personal on the website lives in this one file.
   (See FILL-ME-IN.md for a step-by-step checklist.)

   • Text inside [square brackets] is a placeholder. Replace it with your own
     words (and delete the brackets). While you preview on localhost, any
     leftover [placeholder] is highlighted in yellow so nothing slips through.
   • Keep the quotes "..." around each piece of text.
   • To add a paragraph to the letter, add a new line to the list.
   • The default Hindi is written gender-neutral (no रहा/रही), so it works
     whether you are her son or daughter. If you add lines, use your own form.
   ========================================================================== */

window.CONTENT = {
  // What you call her
  name: "मम्मी",

  // Her birthday (month is 1–12). Used for the calendar and her age.
  // ← Change this to her real birthday.
  birthday: { day: 1, month: 1, year: 1975 },

  // Your name, as you'd sign a card to her
  from: "[आपका नाम]",

  // ── 1. Opening ─────────────────────────────────────────────────────────
  arrival: {
    line: "आपके लिए एक छोटी-सी चिट्ठी आई है।",
    envelopeFor: "के लिए",           // shown under her name on the letter
    stamp: "प्यार सहित ♥",
    open: "खोलिए",
    notYet: "अभी नहीं",
    notYetReplies: [
      "कोई बात नहीं, यह यहीं आपका इंतज़ार करेगी ♥",
      "अब भी यहीं है… जब आप तैयार हों ♥",
      "अच्छा बाबा — पर यह सच में आपके लिए ही है।",
    ],
  },

  // ── 2. Reveal ──────────────────────────────────────────────────────────
  reveal: {
    question: "पता है आज कौन-सा दिन है?",
    title: "जन्मदिन की शुभकामनाएँ,",       // followed by her name
    // {age} is filled in automatically
    subline: "{age} बरस आपके — और आपकी वजह से यह दुनिया थोड़ी और कोमल है।",
    scrollHint: "आपके लिए एक चिट्ठी है",
  },

  // ── 3. The letter ──────────────────────────────────────────────────────
  letter: {
    greeting: "प्यारी मम्मी,",
    paragraphs: [
      "यह चिट्ठी कितनी ही बार शुरू की और फिर मिटा दी। हर बार लगा कि शब्द आपके आगे छोटे पड़ जाते हैं। इसलिए अब इसे परफ़ेक्ट बनाने की कोशिश छोड़ दी है — बस वैसे ही लिख दिया है, जैसे रसोई में आपके पास बैठकर कहना होता।",
      "शुक्रिया, मम्मी — [कोई एक बात जो मम्मी आपके लिए करती हैं…] के लिए।",
      "मुझे आज भी [कोई याद — …] याद आता है। शायद आपको पता भी नहीं कि वह मेरे लिए कितना ख़ास था।",
      "यह बात मुझसे अक्सर कही नहीं जाती — कभी जल्दबाज़ी, कभी चिड़चिड़ापन, और कभी यह सोच कि आप तो जानती ही हैं। पर आज इसे कहीं लिखकर रखना था, ताकि जब मन करे आप दोबारा पढ़ सकें: आप मेरी सबसे प्यारी इंसान हैं, और मैं जो कुछ भी हूँ, उसकी शुरुआत आपसे ही हुई है।",
      "[इस साल आप मम्मी के लिए क्या चाहते हैं…]",
      "जन्मदिन की शुभकामनाएँ मम्मी।",
    ],
    signoff: "ढेर सारे प्यार के साथ,",
    // signature uses the "from" name above
  },

  // ── 4. Things I love about you ─────────────────────────────────────────
  // Put photos in assets/photos/ with these names (or change the names).
  // If a photo is missing, a little drawn flower appears instead.
  thingsKicker: "आपकी कुछ बातें, जो",
  thingsTitle: "मुझे सबसे प्यारी हैं",
  things: [
    { photo: "assets/photos/photo-1.jpg", title: "आपकी हँसी" },
    { photo: "assets/photos/photo-2.jpg", title: "आपके हाथ का खाना" },
    { photo: "assets/photos/photo-3.jpg", title: "आपकी फ़िक्र" },
    { photo: "assets/photos/photo-4.jpg", title: "आपकी हिम्मत" },
    { photo: "assets/photos/photo-5.jpg", title: "छोटी-छोटी बातें" },
    { photo: "assets/photos/photo-6.jpg", title: "कि आप मेरी हैं" },
  ],

  // ── 5. The wish ────────────────────────────────────────────────────────
  cake: {
    prompt: "आँखें बंद कीजिए, और मन ही मन एक इच्छा माँग लीजिए…",
    wished: "इच्छा माँग ली",
    blowHint: "अब मोमबत्ती बुझाइए — लौ पर टैप कीजिए",
    micLabel: "या माइक में फूँक मारिए",
    done: "भगवान करे, आपकी हर इच्छा पूरी हो।",
  },

  // ── 6. Ending ──────────────────────────────────────────────────────────
  ending: {
    wish: "मम्मी, प्रार्थना है कि यह साल आपके साथ बहुत प्यार से पेश आए — अच्छी चाय, सुकून भरी सुबहें, और ऐसे लोग जो आपको उतना ही चाहें जितना आप सबको चाहती हैं।",
    closing: "हमेशा प्यार के साथ,",
    again: "फिर से पढ़िए",
  },

  // Small labels (for buttons & screen readers)
  ui: {
    pageTitle: "मम्मी के लिए एक छोटी-सी चिट्ठी ♥",
    musicPlay: "संगीत चलाएँ",
    musicPause: "संगीत रोकें",
    blowLabel: "मोमबत्ती बुझाइए",
    photoAlt: "एक तस्वीर",
    months: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
    devanagariDigits: true,   // show ६, ४४ … instead of 6, 44
  },

  // ── Music ──────────────────────────────────────────────────────────────
  // Drop an MP3 at this path to use your own song. If there's no file,
  // a gentle music-box melody (written for this site) plays instead.
  music: "assets/audio/music.mp3",
};
