# The Dementia Barber Co. — website

One-page site for Chris Floyd's mobile, dementia-safe barbering service covering
roughly 50 miles around Birmingham. No build step, no framework, no dependencies —
plain HTML, one stylesheet and one small script, ready to serve from GitHub Pages.

Built from the "The Dementia Barber Co - Home" design (dark charcoal, gold
accents, Playfair Display + Inter).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: hero, story, services, the kit, testimonial, booking form, footer |
| `styles.css` | Colours (CSS custom properties on `:root`), type and layout |
| `app.js` | Mobile menu and the enquiry form |
| `images/` | Logo, hero photo, favicon |
| `fonts/` | Self-hosted Inter and Playfair Display (latin subset), so no Google Fonts call |

## The enquiry form

The form sends enquiries to `dementiabarberco@outlook.com` through
[Web3Forms](https://web3forms.com). The access key is the hidden `access_key`
field in the form in `index.html`. It is safe to have in public code: it can only
send to that inbox.

- `app.js` posts the form in the background, shows "Sending..." on the button,
  then the thank-you note. If sending fails, it shows an error with Chris's phone
  number.
- A hidden `botcheck` checkbox acts as a spam trap.
- To send enquiries to a different inbox, create a new access key at
  web3forms.com for that address and replace the `access_key` value.
- The first enquiry may land in junk. Mark it "Not junk" so later ones reach the
  inbox.

## Before this goes live

- **Testimonial** — check the care home manager is happy for the quote to be published.
- **Photographs** — do not publish any photograph of a resident without written
  permission from the resident or the person authorised to give it on their behalf.
- **Claims** — the site says *dementia-safe*, never "dementia trained" or "certified".
  Keep it that way unless a formal qualification is in place.

## Running it locally

```bash
python3 -m http.server 8731
```

Then open <http://localhost:8731>.

## Deploying to GitHub Pages

```bash
gh repo create nass84/dementia-barber-co --public --source=. --remote=origin --push
gh api -X POST repos/nass84/dementia-barber-co/pages -f 'source[branch]=master' -f 'source[path]=/'
```

`.nojekyll` is present so GitHub serves the files as-is.

## Accessibility notes

Built for an audience that skews older and is often reading under stress:

- 18–20px body text, 1.6 line height, light-on-dark contrast throughout
- Skip link, visible gold focus rings, 48px minimum tap targets
- Enquiry type is a set of large radio pills rather than a dropdown
- Works with JavaScript off: anchors scroll natively, the nav stays visible, the
  form still posts straight to Web3Forms
- Motion respects `prefers-reduced-motion`; print stylesheet included
