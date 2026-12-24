# stepwisefarm.com

The Stepwise Farm website: one page (`index.html`) and one stylesheet (`assets/css/styles.css`). There is no build step.

**View it locally:** run `python3 -m http.server` in this folder, then open http://localhost:8000.

**Change it:** work on the `dev` branch.

**Publish it:** merge `dev` into `master`. Vercel puts it live. Old page addresses redirect through `vercel.json`.

**Edit the horses:** in `index.html`, find `HORSES` for the five champions, `MORE HORSES` for the list below them, and `NOW` for the horses Stepwise owns today. To add a horse to either list, copy one whole `<li>` block and change its name and the line under it. If Stepwise co-bred or only raced the horse, say so in that line.

**Edit the email:** in `index.html`, find `EMAIL`. The address is split around the word "at" to hide it from spam robots, and `assets/js/email.js` joins it when a visitor uses it. Change the words on either side of the `<span>` and nothing else. This repo is public, so never type a whole address in any file, commit message or pull request.

The typeface is Goudy Bookletter 1911, by Barry Schwartz, under the SIL Open Font License (`assets/fonts/OFL.txt`).
