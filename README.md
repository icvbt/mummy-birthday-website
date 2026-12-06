# मम्मी के लिए एक छोटी-सी चिट्ठी ♥

🌐 **Live:** https://mummy-birthday-website-five.vercel.app
👉 **Start with [FILL-ME-IN.md](FILL-ME-IN.md)**, a checklist of everything to personalise, including the photos.

> ⚠️ The live site still shows the `[bracketed]` placeholders. Fill them in, then [update the live site](#-update-the-live-site) before you send the link to Mummy.

A small, hand-made birthday website, written in Hindi. The soft-blue storybook look carries Indian touches: a marigold toran, mehendi corners, a rangoli and lit diyas. It's plain HTML, CSS and JavaScript, so there's nothing to install and no build step.

## How it flows
1. **Arrival:** under a marigold toran, a bluebird delivers a sealed envelope: *आपके लिए एक छोटी-सी चिट्ठी आई है।* Tapping *खोलिए* opens it and starts the music. *अभी नहीं* gets a shy reply.
2. **Reveal:** *पता है आज कौन-सा दिन है?* A desk calendar flips to **दिसंबर ६**, flowers grow and petals fall, then **जन्मदिन मुबारक हो, मम्मी!** appears with *४४ बरस आपके…*
3. **The letter:** *प्यारी मम्मी,* on torn-edge cream paper with mehendi corners, signed in handwriting.
4. **आपकी कुछ बातें, जो मुझे सबसे प्यारी हैं:** six numbered cards (०१–०६), each with a photo.
5. **The wish:** a cake with two lit diyas. She makes a wish (*इच्छा माँग ली*), then blows out the candle by tapping the flame or blowing into the mic. The diyas stay lit.
6. **Ending:** a final note under a rangoli, with a *फिर से पढ़िए ↺* button.

## Run it on your computer
Open a terminal in this folder and run either:

```bash
python -m http.server 8000        # then open http://localhost:8000
# or
npx serve .
```

Double-clicking `index.html` mostly works too. A local server is more reliable for music and photos.

While you preview on `localhost`, any text still inside **[square brackets]** gets a yellow highlight so you can spot it. Replace every one before you share the site.

## ✏️ Edit the words: `js/content.js`
Everything personal lives in this one file: her name, birthday, your name (`from`), the letter, the six "things", the cake lines, the final wish and the small button labels. **[FILL-ME-IN.md](FILL-ME-IN.md) walks you through each item.**

- The letter is the `letter.paragraphs` list. Each item in quotes is one paragraph.
- Replace each `[placeholder]` with your own words. A specific, true memory will mean more to her than anything polished.
- Don't forget `from: "[आपका नाम]"` at the top. It's used for the signatures.
- The default Hindi is gender-neutral (no रहा/रही), so it works whether you're her son or daughter. In your own lines, write the way you naturally talk to her.
- `ui.devanagariDigits: true` shows ६ / ४४. Set it to `false` for 6 / 44.

## 📷 Add photos
Put up to six photos in `assets/photos/` named:

```
photo-1.jpg  photo-2.jpg  photo-3.jpg  photo-4.jpg  photo-5.jpg  photo-6.jpg
```

Photo 1 goes with card ०१ (आपकी हँसी), and so on. FILL-ME-IN.md suggests a photo for each card. To use different file names, change the `photo:` paths in `content.js`.
- Portrait photos (roughly 4:5) fit the frames best.
- Keep each one under about 500 KB so the site loads quickly on a phone. https://squoosh.app is a handy resizer.
- If a photo is missing, a little drawn flower shows in its frame, so nothing looks broken.

## 🎵 Music
By default the site plays **"Mummy's Lullaby"**, an original music-box waltz written for this site. It's generated live in the browser, so there's no file and no copyright issue.

To use your own song, save it as **`assets/audio/music.mp3`**. The site picks it up automatically and loops it. Only use music you have the rights to share; royalty-free libraries such as Pixabay Music or the YouTube Audio Library are good places to look.

Music never autoplays. It starts when she taps *खोलिए*, and the little record button in the corner pauses it or plays it again at any time.

## 🌍 Live site (Vercel)
The site is deployed on Vercel at **https://mummy-birthday-website-five.vercel.app**.

### 🔄 Update the live site
After you edit words or add photos/music, open a terminal in this folder and run:

```bash
npx vercel@latest deploy --prod
```

The link stays the same; it just shows your latest version within a minute.
- If it asks you to log in, run `npx vercel@latest login` and approve in the browser.
- To get a nicer address (for example `mummy-birthday.vercel.app`), open the project in the Vercel dashboard and go to **Settings → Domains**.

### Before you send it to Mummy
1. Preview locally and make sure **no yellow highlights** are left.
2. Deploy with the command above.
3. Open the live link **on your phone** and go through the whole journey once.
4. Send it to her ❤️

*Alternative hosting:* drag this folder onto https://app.netlify.com/drop, or use GitHub Pages.

## Files
```
index.html          page structure + hand-drawn SVG art (bird, envelope, cake, diyas, rangoli, mehendi)
css/styles.css      all styling and animation
css/fonts-hi.css    self-hosted Devanagari fonts (Tiro Devanagari Hindi, Kalam; SIL Open Font License)
js/content.js       ← your words (all in Hindi)
FILL-ME-IN.md       checklist of what to fill in + photo guide
js/main.js          the journey and interactions
js/music.js         music player + the built-in lullaby
js/confetti.js      petals and confetti
assets/             fonts, photos, audio
```
