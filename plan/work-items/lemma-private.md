# `lemma-private` work items (P)

Private repo. Small on purpose: personal configuration, release assembly and signing, canary, backups and runbooks. No credentials in git: secrets live in GitHub environment secrets or on your PC.

## P1 Repository bootstrap

Stage: Foundations · Status: open · Needs: — · Assigned: —
Done = Private repo with `AGENTS.md` (from the template), branch protection, environments `release` (tags only), `canary` (main only) and `backup`, each holding only its own secrets; CODEOWNERS on `.github/**` and `release/**`.
Tests: A workflow on a branch cannot read `release` secrets.
Scope: repository settings, AGENTS.md, CODEOWNERS.
Not: Builds.

## P2 Private release with the same key

Stage: Foundations · Status: open · Needs: P1, D10 · Assigned: —
Done = `release.yml` (from `templates/ci/lemma-private-release.yml`) checks out `lemma` at a tag, builds `android/` exactly as `android.yml` does, signs with the same key in the `release` environment, verifies with `apksigner`, and publishes a private release. You install it over the current app and your data stays.
Tests: `apksigner verify --print-certs` matches the current certificate; install-over on the POCO recorded in the PR.
Scope: .github/workflows/release.yml, release/assemble.sh.
Not: The cutover (P6).

## P3 Weekly encrypted backup

Stage: Foundations · Status: open · Needs: P1, D12 · Assigned: —
Done = `backup.yml` (from `templates/ci/lemma-private-backup.yml`) dumps the owner's schemas weekly through Supabase's session pooler (GitHub runners have no IPv6), with a `pg_dump` matching the project's Postgres version, encrypts with `age` to your public key, keeps 90 days of private release assets; `ops/restore.md` describes the restore; the first restore drill is done.
Tests: The drill loads the dump into a local Postgres and runs `lemma`'s SQL suite.
Scope: .github/workflows/backup.yml, ops/restore.md.
Not: Storage outside GitHub unless D12 says so.

## P4 Nightly canary

Stage: Android · Status: open · Needs: P1, A2 · Assigned: —
Done = `canary.yml` (from `templates/ci/lemma-private-canary.yml`) builds `lemma-android` main nightly with the personal module, signs with the canary key as `….lemma.canary`, and publishes a private pre-release.
Tests: The canary installs beside the real app and signs in.
Scope: .github/workflows/canary.yml.
Not: Release signing.

## P5 Personal module: rules and configuration

Stage: Drive · Status: open · Needs: P4, B11 · Assigned: —
Done = `personal/rules/default-groups.yaml` and `presets.yaml` (from `templates/site-rules/`) valid against `site-rules.schema.json`; IMSc configuration after discovery; injected into the personal flavour.
Tests: Schema validation in CI; the rule engine loads them.
Scope: personal/**.
Not: Recipes (P8).

## P6 Cutover to `lemma-android`

Stage: Android · Status: open · Needs: P4 live for 14 days with parity · Assigned: —
Done = `release.yml` builds from `lemma-android` at a tag; same application id and key; `versionCode` continues above the last public build. You install over the current app.
Tests: Install-over on the POCO keeps Pad drafts and the offline cache (same origin).
Scope: .github/workflows/release.yml, release/assemble.sh.
Not: Deleting `lemma/android` (OS-L26).

## P7 Local signing (only if D10 says PC)

Stage: Foundations · Status: blocked · Needs: D10 · Assigned: —
Done = Private CI produces an unsigned, attested APK; `release/sign-local.sh` verifies the attestation and hash, signs with the key on your PC, verifies with `apksigner`, and uploads.
Tests: A tampered APK is refused by the script.
Scope: release/sign-local.sh, the release workflow's signing step.
Not: Canary (keeps its CI key).

## P8 Lookup recipes

Stage: Unattended · Status: open · Needs: B20, P5 · Assigned: —
Done = One PR per recipe: `zepto.search`, `blinkit.search`, `amazon-in.orders`, `flipkart.orders`, `imsc-web.notices`, each with recorded fixtures, argument rules and rate limits.
Tests: Recipe fixture tests; the state-changing-link trap for each.
Scope: personal/recipes/**, personal/fixtures/**.
Not: Any click or type step.

## P9 Runbooks

Stage: Harden · Status: open · Needs: P3 · Assigned: —
Done = `ops/` holds the runbooks in `16-costs-and-operations.md` §4 and the device checklist from `08-android-native.md` §13; the first kill-switch drill is logged.
Tests: — (drills are logged in `ops/incident-log.md`).
Scope: ops/**.
Not: Code.
