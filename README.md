# मम्मी के लिए एक छोटी-सी चिट्ठी ♥

*A little letter for Mummy*: a hand-made birthday website, written in Hindi.

🌐 **Live demo:** https://mummy-birthday-website-five.vercel.app

A soft-blue storybook with Indian touches: a marigold toran, mehendi corners, a rangoli and lit diyas. It's plain HTML, CSS and JavaScript, so there are **no dependencies and no build step**. You can fork it, change the words, add your photos and send it to your own mother.

---

## ✨ The journey

1. **Arrival:** under a marigold toran, a bluebird brings a sealed envelope: *आपके लिए एक छोटी-सी चिट्ठी आई है।* Tapping *खोलिए* opens it and starts the music. Tapping *अभी नहीं* gets a shy reply.
2. **Reveal:** *पता है आज कौन-सा दिन है?* A desk calendar flips to her birthday, flowers grow, petals fall, and **जन्मदिन मुबारक हो, मम्मी!** appears.
3. **The letter:** *प्यारी मम्मी,* on torn-edge cream paper with mehendi corners, signed in handwriting.
4. **आपकी कुछ बातें, जो मुझे सबसे प्यारी हैं:** six numbered cards (०१–०६), each with a photo.
5. **The wish:** a cake with lit diyas. She makes a wish, then blows out the candle by tapping the flame or **blowing into the mic**.
6. **Ending:** a final note under a rangoli, with a *फिर से पढ़िए ↺* button to read it again.

## 🌸 Features

- **Zero setup:** static files only. Host it anywhere.
- **One file for all the words:** everything personal lives in [`js/content.js`](js/content.js).
- **Gender-neutral Hindi by default**, so it works whether you're her son or daughter.
- **Original built-in music:** "Mummy's Lullaby", a music-box waltz generated live in the browser with the Web Audio API. There's no audio file and no copyright issue.
- **Hand-drawn SVG art:** bird, envelope, cake, diyas, rangoli, mehendi.
- **Self-hosted Devanagari fonts** (Tiro Devanagari Hindi, Kalam).
- **Placeholder highlighter:** on `localhost`, any leftover `[bracketed]` text glows yellow so nothing slips through.
- **Graceful fallbacks:** if a photo is missing, a drawn flower fills its frame.
- **Phone-friendly:** made to be opened from a link on a phone.

## 🚀 Make one for your Mummy

### 1. Get the code
Fork this repo, or clone it:

```bash
git clone https://github.com/<your-username>/mummy-birthday-website.git
cd mummy-birthday-website
```

### 2. Write your words: `js/content.js`
Set her name, her birthday, your name (`from`), the letter, the six "things", the cake lines and the final wish.
**[FILL-ME-IN.md](FILL-ME-IN.md)** is a step-by-step checklist with examples for every item.

- `birthday: { day, month, year }` drives the calendar and her age.
- `letter.paragraphs` is a list. Each quoted line is one paragraph.
- `ui.devanagariDigits: true` shows ६ / ५०. Set it to `false` for 6 / 50.
- A specific, true memory will mean more to her than anything polished.

### 3. Add photos
Put up to six photos in `assets/photos/`, named `photo-1.jpg` … `photo-6.jpg`. Photo 1 goes with card ०१, photo 2 with card ०२, and so on.

- Portrait photos (about 4:5) fit the frames best.
- Keep each one under ~500 KB so it loads fast on a phone. [Squoosh](https://squoosh.app) is a handy resizer.
- Photos (and `assets/audio/`) are git-ignored, so your family pictures stay on your computer and never end up in a public repo. Remove those lines from `.gitignore` only if your repo is private.

### 4. (Optional) Use your own song
Save it as `assets/audio/music.mp3`. It's picked up automatically and loops. Only use music you have the rights to share; Pixabay Music and the YouTube Audio Library are good places to look.
Music never autoplays. It starts when she taps *खोलिए*, and the record button in the corner pauses or resumes it.

### 5. Preview locally

```bash
python -m http.server 8000   # then open http://localhost:8000
# or
npx serve .
```

Make sure **no yellow highlights** are left.

### 6. Deploy
Any static host works:

- **Vercel:** `npx vercel@latest deploy --prod`
- **Netlify:** drag the folder onto https://app.netlify.com/drop
- **GitHub Pages:** go to *Settings → Pages* and deploy from the `main` branch, root folder

Open the live link **on your phone**, go through the whole journey once, then send it to her ❤️

## 📁 Project structure

```
index.html          page structure + hand-drawn SVG art
css/styles.css      styling and animation
css/fonts-hi.css    self-hosted Devanagari font faces
js/content.js       ← all the words (edit this)
js/main.js          the journey and interactions
js/music.js         music player + the built-in lullaby
js/confetti.js      petals and confetti
assets/fonts/       Tiro Devanagari Hindi, Kalam (.woff2)
assets/photos/      photo-1.jpg … photo-6.jpg
assets/audio/       optional music.mp3
FILL-ME-IN.md       personalisation checklist
```

## 🙏 Credits

- Fonts: [Tiro Devanagari Hindi](https://fonts.google.com/specimen/Tiro+Devanagari+Hindi) and [Kalam](https://fonts.google.com/specimen/Kalam), both under the [SIL Open Font License](https://openfontlicense.org).
- Music, art and code were made for this project.

---

<p align="center"><i>Made with love, for Mummy, on her birthday. ♥</i></p>
