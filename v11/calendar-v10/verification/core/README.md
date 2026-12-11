# Calendar essentials verification

The report covers the 70 implementations in concepts 01–14 and an independent check of task placement in 15A. CORE-VALIDATION.json identifies the build and links the individual reports. Evidence paths are relative to this folder.

The seven initial suites recorded 559 passing checks. The functional implementation was then refined through a night-text contrast correction and two date-state corrections. The supplemental reports distinguish those revisions and their effects on initial screens. The color audit compares 210 device views. The date corrections have four focused assertions and an additional 210-view DOM comparison.

The evidence includes real mobile Chromium touch input, keyboard-only paths, calendar arithmetic exercised through the interface, native dialog focus return, narrow and wide layouts, and independent deck navigation. A resource-contended parallel run is documented separately from the successful initial smoke. The captured states are browser simulations and have not been tested with study participants.

The serial release smoke checks the assembled HTML after the final date and color corrections. Its exact deck identity and individual results are in serial-release-smoke.json.
