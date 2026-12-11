# v12 work checkpoints

The v12 design helper builds in a chat whose machine can be reset, and it cannot push to GitHub. At each milestone it packs its scripts, data and frames into `.tar.xz` parts of up to 7 MB and uploads them to Drive "Lemma redesign v2" / v12 / 00-render-requests. Control downloads every part and commits it here, so nothing is lost if the helper's machine is reset.

- `checkpoints/`: each part as uploaded, renamed with its upload time (UTC) in front. Unpack with `tar -xJf <file>`.
- `latest/`: checkpoint 1, unpacked, for reading on GitHub. The final package (parts 2 and 3 and the spec and plan) is kept here as uploaded until part 1 arrives; then it is unpacked under `v12/`.

| Upload (UTC) | Drive file | Size | sha256 | Contents |
| --- | --- | ---: | --- | --- |
| 2026-12-11 20:28 | `v12-full-part-01-of-01.tar.xz` (id `1GMf571ai54083a77mmwtxjwXRWqof-V5`) | 100,608 B | `962f07761919b96d7ecfe4bf20667d90992d0a7b758b000fbe99a5f87fe623ed` | Checkpoint 1: scripts (v12.css tokens and shell, v12_icons.py shell icon set, audit and render scripts) and derived data (inventory of every v9.4 frame, old header extraction). No frames yet. Built from assets-v12 at `3c3eb76`. |
| 2026-12-11 23:12 | `v12-spec.md` (id `18NQUIVtcsjbl38Q4S1YnwO-m5kVz3vKP`, v12 folder) | 16,116 B | `133a9ed5d6a77d356d89fecc8deb40cba860152fe5cbec1a8b4a45842ebbfd0a` | Final package: the header, navigation and design-language spec. |
| 2026-12-11 23:12 | `v12-plan.md` (id `1Xgw963rBXagO3S5HeZNVCM4kgjY8hCWD`, v12 folder) | 8,924 B | `ac133b5ffa0618a56e1fc8ae23f32b3796c7becdb54620b86a8c6e1a0a692bfa` | Final package: the plan for the coding agents. |
| not on Drive | `v12-full-part-01-of-03.tar.xz` | 751,128 B | `859984d7e5c3b79831d373deaa65cc6c36ef15043b559ffa0b45059365bbc8d8` | Final package, part 1 (209 files): `v12/frames/styles/` (incl. the final `v12.css`), `v12/frames/assets/art/`, `v12/frames/index.html`, `v12/tools/`, `v12/data/`, `v12/docs/` (consistency audit, coverage, fixes). A safety check in the helper's chat stopped this upload, so it is missing; the frames below need it to render. |
| 2026-12-11 23:19 | `v12-full-part-02-of-03.tar.xz` (id `1N7gWAu-_qQb95yR94BZ_wI0CvdHZzb88`, v12/package) | 1,841,308 B | `00367187e4985b7cb256987a40090bde102484f8e53d42f11bf0d2684fbdd180` | Final package, part 2: `v12/frames/day/`, all 1,039 v12 frames in day mode (943 v9.4 frames less 24 superseded, plus the 120 calendar v10 pick frames). |
| 2026-12-11 23:19 | `v12-full-part-03-of-03.tar.xz` (id `1G5ofx4bGoFBSt8i2BPlfBVrizom73wXb`, v12/package) | 1,844,736 B | `3a54ebb44290dfcb3d5c8106fa6754f5b6bf255ee3d9a020fcf8ad9bbf9b4f99` | Final package, part 3: `v12/frames/night/`, the same 1,039 frames in night mode. |
