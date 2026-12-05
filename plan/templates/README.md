# Templates

Starting points for agents. Each file names where it goes and which work item uses it.

| File | Goes to | Item |
|---|---|---|
| `AGENTS-template.md` | `AGENTS.md` in `lemma-browser`, `lemma-android`, `lemma-private` | B5, A1, P1 |
| `ci/lemma-publish-artifacts.yml` | `lemma/.github/workflows/publish-artifacts.yml` (Owner `rules:` PR) | OS-L2 |
| `ci/lemma-browser-ci.yml` | `lemma-browser/.github/workflows/ci.yml` | B5 |
| `ci/lemma-android-ci.yml` | `lemma-android/.github/workflows/ci.yml` | A2 |
| `ci/lemma-private-release.yml` | `lemma-private/.github/workflows/release.yml` | P2, P6 |
| `ci/lemma-private-canary.yml` | `lemma-private/.github/workflows/canary.yml` | P4 |
| `ci/lemma-private-backup.yml` | `lemma-private/.github/workflows/backup.yml` | P3 |
| `renovate.json` | `lemma-browser/renovate.json` | B5 |
| `contracts/life-tools.schema.json` | `lemma/contracts/schemas/` | OS-L1, OS-L16, OS-L18 |
| `contracts/device-command.schema.json` | `lemma/contracts/schemas/` | OS-L1, A6 |
| `contracts/site-rules.schema.json` | `lemma/contracts/schemas/` | OS-L1, B11, P5 |
| `contracts/fixtures/` | `lemma/contracts/fixtures/` | OS-L1 |
| `contracts/platform-port.ts` | `lemma/src/platform/port.ts` | OS-L4, A9 |
| `site-rules/default-groups.yaml`, `presets.yaml` | `lemma-private/personal/rules/` | P5 |
| `sql/life_01_access.sql` | `lemma/supabase/migrations/` | OS-L6 |
| `sql/life_08_browser.sql` | `lemma/supabase/migrations/` | OS-L17 |
| `sql/check/` | Local check of the two SQL skeletons (a Supabase-like mock and 12 assertions) | OS-L6, OS-L17 |
| `tokens/kotlin.mjs`, `tokens/LemmaTokens.kt` | `lemma/scripts/tokens/`; the `.kt` is an example generated from today's tokens | OS-L3 |

## What was checked on 1 Dec 2026

- The three JSON Schemas are valid JSON Schema 2020-12; the fixtures in `contracts/fixtures/valid` pass and those in `invalid` fail (a script step, six steps, a `javascript:` URL, a rule change through `access`).
- `default-groups.yaml` and `presets.yaml` validate against `site-rules.schema.json`.
- `platform-port.ts` type-checks with `tsc --strict`.
- Both SQL skeletons run on PostgreSQL 16 after `sql/check/supabase_mock.sql`, and all assertions in `sql/check/life_templates_check.sql` pass (fixed classes cannot be loosened, an order step can never be recorded as done by the AI, OAuth-client tokens read nothing, loosening is refused off the phone, Stop ends everything).
- All workflow files parse as YAML. They have not been run on GitHub.
- `LemmaTokens.kt` was generated from `lemma`'s current `design-tokens.json` (6 themes, 80 roles).
