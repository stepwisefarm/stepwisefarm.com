# stepwisefarm.com

The Stepwise Farm website: one page (`index.html`) and one stylesheet (`assets/css/styles.css`). There is no build step.

**View it locally:** run `python3 -m http.server` in this folder, then open http://localhost:8000.

**Change it:** work on the `dev` branch.

**Publish it:** merge `dev` into `master`. Vercel puts it live. Old page addresses redirect through `vercel.json`.

**Edit the horses:** in `index.html`, find `HORSES` for the five champions, `MARES` for the mares behind them, `MORE HORSES` for the longer list, and `NOW` for the mares Stepwise owns today.

Every horse in the first three lists is written the same way. The note at `HORSES` has a block to copy:

1. Name, then badges (optional).
2. Breeding: `2014 gelding by Creative Cause, out of Tiffany Twisted`.
3. Money (optional): `Earned $939,135`, then the Equibase link. For the mares, two lines instead: winners produced, then what her foals earned.
4. Highlights, in a line or two. If Stepwise co-bred or only raced the horse, say so here.

- **Order of the longer list:** graded stakes winners, stakes winners, horses placed in stakes, then the rest: first by earnings, then horses known for something other than racing.
- **Badges:** gold for a champion, `<p class="badge champion">New York-bred champion 3-year-old filly, 2018</p>`, always with "New York" in it. Then one stakes badge, the horse's best: `<p class="badge graded">Graded stakes winner</p>`, `<p class="badge">Stakes winner</p>`, `<p class="badge graded placed">Graded stakes placed</p>` or `<p class="badge placed">Stakes placed</p>`. Leave out any that don't apply.
- **Equibase link:** at the end of the money line (for a mare, after her winners). Change both the address and the horse's name inside it, which screen readers read out. In the address, write `&` as `&amp;`. Leave the link out if there isn't one.

**Link to another site:** add `target="_blank" aria-describedby="new-tab"` to the link. It then opens in a new tab, gets its arrow from the stylesheet, and screen readers say so. Links within the page and the email link stay plain.

**Change a quote:** in `index.html`, find `class="quote"`. The words alone go in the `blockquote`, exactly as printed. The line under it says who said them and about what, then links the source and year. The one on the farm's name is larger (`quote motto`).

**Change a photo:** each one is saved in `assets/img` in two or three widths, as WebP without its hidden data (place, date, camera). Change every width together, then the alt text and the caption.

- Name a horse in a caption or alt text only when someone who knows has confirmed it. Notes in `index.html` mark the photos nobody has confirmed.
- A photo credit goes at the end of the caption: `Photo: Chelsea Durand.`
- The five champions' small photos are the exception to both rules: one file each, `champion-` and the horse's name, cropped 4 wide by 5 tall and saved at 288 by 360 pixels, or as near as the original allows. The page shows them 144 wide. One line under the list (find `credits`) says who took each one, and its alt text says which race or place it shows.
- The three photos at the end of the horses show three different horses, so don't write as if one is growing up. The horse posed for its sale shows whole, with the photographer's mark.

**Add an article:** in `index.html`, find `NEWS`. Copy a whole `<li>` block and change the address, the headline, and the source and year under it. Newest first, headlines in sentence case.

**Change what search results and shared links show:** at the top of `index.html`. Keep the title under 60 characters and the description under 160. The title is there twice (`title` and `og:title`), so change both. The picture is `assets/img/link-preview.jpg`, 1200 by 630.

**The floating menu:** the stylesheet keeps the links on screen as the page scrolls. `assets/js/nav.js` only adds their frame and the small logo.

**Edit the email:** the address is kept in two halves to hide it from spam robots, and `assets/js/email.js` joins them when a visitor uses it. Find `EMAIL` in `index.html` for the part before the @, and `EMAIL` in `assets/css/styles.css` for the rest, which stays in separate quoted pieces. This repo is public, so never type a whole address in any file, commit message or pull request.

The typeface is Goudy Bookletter 1911, by Barry Schwartz, under the SIL Open Font License (`assets/fonts/OFL.txt`). The arrow is from Lucide; its license is inside `assets/img/arrow-up-right.svg`.
