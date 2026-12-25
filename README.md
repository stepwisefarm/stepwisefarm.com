# stepwisefarm.com

The Stepwise Farm website: one page (`index.html`) and one stylesheet (`assets/css/styles.css`). There is no build step.

**View it locally:** run `python3 -m http.server` in this folder, then open http://localhost:8000.

**Change it:** work on the `dev` branch.

**Publish it:** merge `dev` into `master`. Vercel puts it live. Old page addresses redirect through `vercel.json`.

**Edit the horses:** in `index.html`, find `HORSES` for the five champions, `MARES` for the mares behind them, `MORE HORSES` for the longer list, and `NOW` for the mares Stepwise owns today. To add one, copy a whole `<li>` block from the same list and change the words. If Stepwise co-bred or only raced the horse, say so in its record.

- **Order of the longer list:** graded stakes winners, stakes winners, horses placed in stakes, then the rest by earnings.
- **Badges:** gold for a champion, `<p class="badge champion">New York-bred champion, 2018</p>`, always with "New York" in it. Then one of `<p class="badge graded">Graded stakes winner</p>` or `<p class="badge">Stakes winner</p>`. Leave out any that don't apply.
- **Equibase link:** the `<a>` at the end of a record. Change both the address and the horse's name inside it, which screen readers read out. In the address, write `&` as `&amp;`. Leave the link out if there isn't one.

**Edit the email:** the address is kept in two halves to hide it from spam robots, and `assets/js/email.js` joins them when a visitor uses it. Find `EMAIL` in `index.html` for the part before the @, and `EMAIL` in `assets/css/styles.css` for the rest, which stays in separate quoted pieces. This repo is public, so never type a whole address in any file, commit message or pull request.

The typeface is Goudy Bookletter 1911, by Barry Schwartz, under the SIL Open Font License (`assets/fonts/OFL.txt`).
