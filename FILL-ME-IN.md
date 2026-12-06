# ✏️ Fill-me-in checklist

Everything below lives in **`js/content.js`**. Open it in VS Code, find each item by the name in the **Where** column, and replace the `[bracketed]` text with your own words. **Delete the square brackets too.**

While you preview on `localhost`, anything still in brackets glows yellow. When nothing is yellow, you're done.

> **Tip on Hindi grammar:** the default lines are written gender-neutral (no रहा/रही, था/थी about yourself), so they work whether you're her son or daughter. In your own lines, write the way you naturally speak to her.

---

## A. Must fill (9 items)

| # | Where in `content.js` | What to write | Shown in |
|---|---|---|---|
| ☐ 1 | `from: "[आपका नाम]"` | How you sign a card to her: your name, a nickname, or "आपका बेटा / आपकी बेटी" | Letter signature and the final note |
| ☐ 2 | `letter.paragraphs`, 2nd line: `[कोई एक बात जो मम्मी आपके लिए करती हैं…]` | One specific thing she does for you that you've never properly thanked her for. E.g. *"सुबह-सुबह उठकर मेरा टिफ़िन बनाना, चाहे आप कितनी भी थकी हों।"* | The letter |
| ☐ 3 | `letter.paragraphs`, 3rd line: `[कोई याद — …]` | One real memory: a trip, a conversation, an ordinary day that stayed with you. The sentence continues with *"…याद आता है"*, so write it to fit. E.g. *"वो बारिश वाला दिन जब हम दोनों ने छत पर पकौड़े खाए थे"* | The letter |
| ☐ 4 | `letter.paragraphs`, 5th line: `[इस साल आप मम्मी के लिए क्या चाहते हैं…]` | What you hope for her this year, as a full sentence or two | The letter |
| ☐ 5 | `things` → 1 `आपकी हँसी` | What makes her laugh the most | Card ०१ |
| ☐ 6 | `things` → 2 `आपके हाथ का खाना` | Her dish you love most, and why | Card ०२ |
| ☐ 7 | `things` → 3 `आपकी फ़िक्र` | The way she worries about you, and why you secretly love it | Card ०३ |
| ☐ 8 | `things` → 4 `आपकी हिम्मत` | A moment you saw how strong she is | Card ०४ |
| ☐ 9 | `things` → 5 `छोटी-छोटी बातें` | A tiny habit of hers you'd recognise anywhere | Card ०५ |

Card ०६ (*"कि आप मेरी हैं"*) is already written. Change it if you like.

---

## B. Optional: make it more *yours*

Already filled with something sensible. Change anything that doesn't sound like you.

| ☐ | Where | Current text |
|---|---|---|
| ☐ | `name` | मम्मी. Change to माँ / मॉम / अम्मा, whatever you call her. It updates the whole site. |
| ☐ | `letter.greeting` | प्यारी मम्मी, |
| ☐ | `letter.paragraphs` 1, 4, 6 | The opening, the "I don't say it often" paragraph, and the closing. Rewrite in your own voice if you want. |
| ☐ | `letter.signoff` | ढेर सारे प्यार के साथ, |
| ☐ | `things` titles | आपकी हँसी, आपके हाथ का खाना, … Swap any for something truer to her. |
| ☐ | `reveal.subline` | ४४ बरस आपके — और आपकी वजह से यह दुनिया थोड़ी और कोमल है। |
| ☐ | `ending.wish` | The final wish (mentions चाय and slow mornings). Make it specific to her. |
| ☐ | `cake.done` | भगवान करे, आपकी हर इच्छा पूरी हो। |
| ☐ | `ui.devanagariDigits` | `true` shows ६ / ४४. Set to `false` for 6 / 44. |

---

## C. Photos (6, optional but lovely)

Save them in **`assets/photos/`** with **exactly** these names:

| ☐ | File name | Goes with card | Photo idea |
|---|---|---|---|
| ☐ | `photo-1.jpg` | ०१ आपकी हँसी | Mummy mid-laugh, a candid one, not posed |
| ☐ | `photo-2.jpg` | ०२ आपके हाथ का खाना | Her in the kitchen, or that famous dish |
| ☐ | `photo-3.jpg` | ०३ आपकी फ़िक्र | The two of you together |
| ☐ | `photo-4.jpg` | ०४ आपकी हिम्मत | A photo from a big moment in her life |
| ☐ | `photo-5.jpg` | ०५ छोटी-छोटी बातें | Something everyday: her chai cup, her garden, her saree |
| ☐ | `photo-6.jpg` | ०६ कि आप मेरी हैं | An old photo of her holding you as a baby, if you have one ❤️ |

**Photo tips**
- **Portrait (tall) photos** fit best. Cards 1, 3 and 5 are oval frames (4:5), and 2, 4 and 6 are polaroids (5:6).
- Keep each file under **~500 KB** so it loads fast on her phone. Resize at **https://squoosh.app** (drag the photo in, set width to about 900 px, save as JPG).
- Got a `.png` or `.jpeg`? Either rename it to `.jpg`, or change the `photo:` path in `content.js` to match.
- A missing photo just shows a little drawn flower, so it's fine to add only some.

---

## D. Music (optional)

| ☐ | What | How |
|---|---|---|
| ☐ | Your own song | Save it as **`assets/audio/music.mp3`**. It replaces the built-in music-box lullaby automatically. An old Hindi song she loves would be perfect, but only use audio you're allowed to share. |

If you skip this, the original lullaby plays. That's fine too.

---

## E. Before you send it

- ☐ Preview it: in this folder, run `python -m http.server 8000`, then open http://localhost:8000
- ☐ **No yellow highlights left** anywhere on the page
- ☐ Read the whole letter out loud once. If a line doesn't sound like you, change it.
- ☐ Go through the full journey: open the envelope → calendar → letter → photos → cake → ending
- ☐ Deploy: drag the folder onto **https://app.netlify.com/drop** and copy the link
- ☐ Open that link **on your phone** before sending it to her
- ☐ Send it to Mummy ❤️
