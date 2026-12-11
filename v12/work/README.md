# v12 work checkpoints

The v12 design helper builds in a chat whose machine can be reset, and it cannot push to GitHub. At each milestone it packs its scripts, data and frames into `.tar.xz` parts of up to 7 MB and uploads them to Drive "Lemma redesign v2" / v12 / 00-render-requests. Control downloads every part and commits it here, so nothing is lost if the helper's machine is reset.

- `checkpoints/`: each part as uploaded, renamed with its upload time (UTC) in front. Unpack with `tar -xJf <file>`.
- `latest/`: the newest checkpoint, unpacked, for reading on GitHub.

| Upload (UTC) | Drive file | Size | sha256 | Contents |
| --- | --- | ---: | --- | --- |
| 2026-12-11 20:28 | `v12-full-part-01-of-01.tar.xz` (id `1GMf571ai54083a77mmwtxjwXRWqof-V5`) | 100,608 B | `962f07761919b96d7ecfe4bf20667d90992d0a7b758b000fbe99a5f87fe623ed` | Checkpoint 1: scripts (v12.css tokens and shell, v12_icons.py shell icon set, audit and render scripts) and derived data (inventory of every v9.4 frame, old header extraction). No frames yet. Built from assets-v12 at `3c3eb76`. |
