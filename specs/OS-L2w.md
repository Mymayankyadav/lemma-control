# OS-L2w · publish-artifacts workflow

Repo: `lemma` · Lane: control

Control adds `.github/workflows/publish-artifacts.yml` (template: plan `templates/ci/lemma-publish-artifacts.yml`) as a `rules:` PR after OS-L2 merges: nightly and on dispatch, builds `dist-android/lemma`, runs the OS-L2 packager, writes `SHA256SUMS`, attests build provenance, publishes release `web-YYYY.MM.DD`. Done = one dispatch run and `gh attestation verify` of an asset recorded in `docs/current/OS-L2.md`. Publishing needs Mayank's yes (release).
