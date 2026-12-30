# Deeper

240 conversation starters for friends, small groups and anyone you want to know better: one set for everyone, one for people of faith. Plain HTML, CSS and JavaScript; no build step.

- `index.html`: the whole app, including the questions (`BASE_QUESTIONS`) and Firebase sign-in
- `sw.js`: offline support; bump `CACHE` when an icon or font changes
- `icons/`: `icon.svg` is the source for the PNG sizes
- `fonts/`: Hedvig Letters Serif, SIL Open Font License

Sign-in needs the site's domain listed in Firebase under Authentication > Settings > Authorized domains.
