# stepwisefarm.com

The Stepwise Farm website: one page (`index.html`) and one stylesheet (`assets/css/styles.css`). There is no build step.

**View it locally:** run `python3 -m http.server` in this folder, then open http://localhost:8000.

**Change it:** work on the `dev` branch.

**Publish it:** merge `dev` into `master`. Vercel puts it live. Old page addresses redirect through `vercel.json`.

**Edit the horses:** in `index.html`, find `HORSES` for the five champions and `NOW` for current horses.

**Edit the email:** in `index.html`, find `EMAIL` and change the address in both places on that line. In the second, type `<wbr>` right after the `@`, so a long address wraps there and nowhere else.

The typeface is Goudy Bookletter 1911, by Barry Schwartz, under the SIL Open Font License (`assets/fonts/OFL.txt`).
