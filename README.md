# Deeper

240 conversation starters for friends, small groups and anyone you want to know better: one set for everyone, one for people of faith. Plain HTML, CSS and JavaScript; no build step.

- `index.html`: the whole app, including the questions (`BASE_QUESTIONS`) and Firebase sign-in
- `sw.js`: offline support; bump `CACHE` when an icon changes
- `icons/`: `icon.svg` is the source for the PNG sizes

## Accounts and sync

Saved, written and already-seen questions, and the notes in Talks, sync to Firestore at `users/{uid}`, in a field named `deeper`. Altar uses other fields of the same record; writes always merge, so neither app touches the other's data. The Firestore rules must let a signed-in person read and write their own record:

```
match /users/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

Sign-in needs the site's domain listed in Firebase under Authentication > Settings > Authorized domains.

## Privacy

Private content is locked on the person's device before it is stored (`lock.js`, the same file in every vLin Labs app). vLin Labs can't read it or reset a recovery code.

- Never send or log a recovery code, a key or anything a person wrote.
- Keep `privacy.html` true: change it, and its date, whenever the app changes what it stores or shares.
