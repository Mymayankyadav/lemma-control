# OS-L27 · Sign-in returns to the app that started it

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 for the 8 Dec beta: the canary app (`io.github.mymayankyadav.lemma.canary`, A17 and P4) must sign in without sending the session to the real app.

## Specification (Control, 5 Dec 2026)

`src/platform/device.ts` fixes `AUTH_CALLBACK` to `io.github.mymayankyadav.lemma://auth/callback`. `auth.ts` passes it to `signInWithOAuth`, and `links.ts` accepts only that prefix.

Done = On Android the callback is `<app id>://auth/callback`, where the app ID comes from `App.getInfo().id` (`@capacitor/app`, already a dependency). It is read once and cached, and falls back to the real app's ID if the call fails. `auth.ts` sends that callback, and `links.ts` accepts only the running app's own callback. The real app behaves exactly as today. The website is unchanged. `docs/current/OS-L27.md` lists the redirect URL the Owner adds in Supabase (Authentication → URL Configuration → Redirect URLs): `io.github.mymayankyadav.lemma.canary://auth/callback`.
Tests: unit tests for both app IDs (the callback sent, a matching link accepted, the other app's callback refused) and for the fallback.
Scope: src/platform/device.ts, src/platform/auth.ts, src/platform/links.ts, tests, docs/current/OS-L27.md.
Not: Android manifests (A17), Supabase settings (Owner).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
