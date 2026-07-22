# The Personality Field Guide — Volume II: Say It in Context

A companion web object to Volume I, reviewing 13 personality adjectives for
ESL learners at level B1–B2 — with a harder speaking activity: full
sentences instead of single words.

Outgoing · Punctual · Whiney · Well-read · Rational · Bossy · Romantic ·
Addictive · Caring · Moody · Conceited · Cruel · Malicious

## What's different from Volume I

The **Sentence Booth** now asks the learner to say a whole target sentence
aloud, e.g. instead of just *"outgoing"*, the prompt is:

> "My cousin is very outgoing at parties."

The speech recognition result is compared to the target sentence **word by
word** using a sequence-alignment algorithm (edit distance with backtrace,
the same idea used in spell-checkers and diff tools), not just a single
pass/fail check. The feedback shows:

- A **match percentage** (words correctly recognised ÷ total words in the sentence).
- The target sentence with each word colour-coded:
  - green = said correctly
  - gold/underlined = said, but not an exact match (close pronunciation)
  - red/strikethrough = not recognised at all
- Any **extra words** the recogniser picked up that aren't part of the sentence (e.g. hesitations like "um").

Score bands: **90%+** → "excellent," **60–89%** → "good attempt," **below 60%** → "try again."

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure — Guide, Match, Sentence Booth, Quiz, Fill the Blanks |
| `styles.css` | Visual design, shared with Volume I plus new styles for the word-by-word diff |
| `data.js` | The 13 vocabulary entries — word, IPA, definition, fill-in-the-blank example, **target phrase**, pronunciation tip |
| `app.js` | Interactive logic, including the word-alignment speech-scoring engine |

No build step, no dependencies, no server required beyond static file hosting.

## Activities

1. **Guide** — reference cards for all 13 words.
2. **Match — Definition Detective** — pick the word that matches a definition. 10 rounds.
3. **Sentence Booth** — press **Listen** to hear the full model sentence, then **Record** and say the whole sentence aloud. Get a percentage score and word-by-word highlighting.
4. **Quiz** — multiple-choice: word → correct definition. 10 rounds.
5. **Fill the Blanks** — type the missing word to complete a sentence. 10 rounds.

## Browser support for speech features

Same as Volume I: **Chrome, Edge, and Chrome on Android** currently offer the
best `SpeechRecognition` support. Safari and Firefox have limited or no
support — the app detects this, disables Record, and shows a notice, while
Listen and the other activities keep working. Recording needs microphone
permission and (outside `localhost`) HTTPS, which GitHub Pages provides
automatically.

## Deploying to GitHub Pages

1. Push these four files (`index.html`, `styles.css`, `data.js`, `app.js`) to a repository — either alongside Volume I in a subfolder (e.g. `/volume-2`) or as its own repository.
2. In **Settings → Pages**, choose the branch (and folder, if used), and save.
3. The site publishes at `https://<username>.github.io/<repo-name>/` (or `.../volume-2/` if nested).

## Customising the word list

Edit `data.js`. Each entry now needs a `phrase` field in addition to the fields from Volume I:

```js
{
  id: "unique-id",
  word: "Word",
  ipa: "/pronunciation/",
  part: "adjective",
  definition: "Plain-English definition.",
  example: "A fill-in-the-blank sentence with {blank} where the word goes.",
  phrase: "The full sentence the learner will say aloud in the Sentence Booth.",
  tip: "A short pronunciation tip."
}
```
