# Source and additional coverage guide

The original volume established broad study, life and browser themes. This volume adds more specific flows, states and control vocabulary found in the three repositories. "Additional coverage" means greater depth and more placement options; it does not claim that every broad topic was wholly absent from the first volume.

## Reviewed snapshots

- [Mymayankyadav/lemma](https://github.com/Mymayankyadav/lemma/tree/b9d2f1c6dd855546a0dccc0b0bb4f334cba530af): `b9d2f1c6dd855546a0dccc0b0bb4f334cba530af`
- [Mymayankyadav/lemma-android](https://github.com/Mymayankyadav/lemma-android/tree/429cc276f88059537002f938bddba5b7af7ef4d5): `429cc276f88059537002f938bddba5b7af7ef4d5`
- [Mymayankyadav/lemma-browser](https://github.com/Mymayankyadav/lemma-browser/tree/1f0e94c09f95319de4c2c29d8b888e26ab17f0d6): `1f0e94c09f95319de4c2c29d8b888e26ab17f0d6`

## Interpret the source labels

| Label | Meaning |
|---|---|
| Implemented | The reviewed source contains the relevant implementation or reusable UI context. |
| Canary | The reference is gated, limited to a Canary/Beta path or otherwise qualified in its source. |
| Contract | The source documents or exposes a contract or bridge whose general availability is not established by that record. |
| Planned | The record is grounded in a source plan rather than an implemented feature. |

These labels describe source evidence, not artwork quality. Every record has `integrationStatus: proposed-artwork`. The shared UI families additionally carry `referenceScope: shared-ui-context`: an existing component motivates a symbol family, without asserting that every illustrated command is already exposed.

Each asset's source list has a path, pinned commit, symbol and specific reason. This is a curated source review, not a claim to have inspected every line of all three repositories. Android app-lock behavior is implemented behind a guard, with Life and secure-window preferences defaulting off. Health Connect totals, usage aggregates and IMSc on-device mail retain Canary qualifications; device-key enrollment is also gated. The core Reader and Life briefs and browser experiment-specific actions retain their qualifications in the catalogue.

## Collection map

| Collection | Kind | IDs | App reference | Source labels |
|---|---|---|---|---|
| S01 · Android share intake | scene | L1001–L1025 | Android | implemented |
| S02 · Device calendar provider | scene | L1026–L1050 | Android | implemented |
| S03 · Launcher and Quick Settings | scene | L1051–L1075 | Android | canary, implemented |
| S04 · Native focus timer | scene | L1076–L1100 | Android | implemented |
| S05 · Reminder channels and study mode | scene | L1101–L1125 | Android | implemented |
| S06 · Device-held Money intake | scene | L1126–L1150 | Android | implemented |
| S07 · App lock and secure windows | scene | L1151–L1175 | Android | contract |
| S08 · Health Connect daily totals | scene | L1176–L1200 | Android | canary |
| S09 · Screen time intervals | scene | L1201–L1225 | Android | canary |
| S10 · IMSc mail on device | scene | L1226–L1250 | Android | canary |
| S11 · System speech and haptic input | scene | L1251–L1275 | Android | implemented |
| S12 · Adaptive Android host | scene | L1276–L1300 | Android | implemented |
| S13 · Device key enrollment | scene | L1301–L1325 | Android | canary |
| S14 · Atlas relations and map evidence | scene | L1326–L1350 | Lemma core | implemented |
| S15 · Adaptive calibration and capacity | scene | L1351–L1375 | Lemma core | implemented |
| S16 · Plan proposals and checkpoint decisions | scene | L1376–L1400 | Lemma core | implemented |
| S17 · Card recall and interval history | scene | L1401–L1425 | Lemma core | implemented |
| S18 · Review receipts and round recovery | scene | L1426–L1450 | Lemma core | implemented |
| S19 · Reading library intake and reconstruction | scene | L1451–L1475 | Lemma core | canary |
| S20 · Reader marks and passage restoration | scene | L1476–L1500 | Lemma core | canary |
| S21 · Reading references and passage actions | scene | L1501–L1525 | Lemma core | canary |
| S22 · Reading plans and section budgets | scene | L1526–L1550 | Lemma core | canary |
| S23 · Mathematical ink and equation authorship | scene | L1551–L1575 | Lemma core | implemented |
| S24 · Exam blueprint and coverage | scene | L1576–L1600 | Lemma core | implemented |
| S25 · Calendar intersections and focus logs | scene | L1601–L1625 | Lemma core | implemented |
| S26 · Focus drift and parked thoughts | scene | L1626–L1650 | Lemma core | implemented |
| S27 · Morning and weekly Life briefs | scene | L1651–L1675 | Lemma core | canary |
| S28 · Scoped omnibox and native new tab | scene | L1676–L1700 | Browser | implemented |
| S29 · Tab groups, inactivity and undo | scene | L1701–L1725 | Browser | implemented |
| S30 · Reader appearance and narration | scene | L1726–L1750 | Browser | implemented |
| S31 · Translation, Find and page output | scene | L1751–L1775 | Browser | implemented |
| S32 · Image provenance evidence | scene | L1776–L1800 | Browser | canary |
| S33 · Media choices and captured moments | scene | L1801–L1825 | Browser | canary |
| S34 · Research budgets and citations | scene | L1826–L1850 | Browser | canary |
| S35 · Watch filters and visible effects | scene | L1851–L1875 | Browser | contract |
| S36 · Collector typed drafts | scene | L1876–L1900 | Browser | contract |
| S37 · Origin information and permissions | scene | L1901–L1925 | Browser | contract, implemented |
| S38 · History and offline library | scene | L1926–L1950 | Browser | implemented |
| S39 · Transfer verification and recovery | scene | L1951–L1975 | Browser | canary, implemented |
| S40 · Mini browser session choreography | scene | L1976–L2000 | Browser | canary |
| I01 · Shared files and transfer | icon | I0001–I0025 | Android | implemented |
| I02 · Calendar provider actions | icon | I0026–I0050 | Android | implemented |
| I03 · Launcher and timer controls | icon | I0051–I0075 | Android | canary, implemented |
| I04 · Notifications and study mode | icon | I0076–I0100 | Android | implemented |
| I05 · Local Money signals | icon | I0101–I0125 | Android | implemented |
| I06 · Device protection | icon | I0126–I0150 | Android | canary, contract |
| I07 · Health Connect access | icon | I0151–I0175 | Android | canary |
| I08 · Usage activity | icon | I0176–I0200 | Android | canary |
| I09 · Native IMSc mail | icon | I0201–I0225 | Android | canary |
| I10 · Atlas relationship types | icon | I0226–I0250 | Lemma core | implemented |
| I11 · Adaptive study evidence | icon | I0251–I0275 | Lemma core | implemented |
| I12 · Plan proposal changes | icon | I0276–I0300 | Lemma core | implemented |
| I13 · Card scheduling and recall | icon | I0301–I0325 | Lemma core | implemented |
| I14 · Reading library intake | icon | I0326–I0350 | Lemma core | canary |
| I15 · Reader passage anchors | icon | I0351–I0375 | Lemma core | canary |
| I16 · Mathematical input and recognition | icon | I0376–I0400 | Lemma core | implemented |
| I17 · Exam marks, coverage and topic actions | icon | I0401–I0425 | Lemma core | implemented |
| I18 · Focus and scheduled time | icon | I0426–I0450 | Lemma core | implemented |
| I19 · Omnibox and new tab | icon | I0451–I0475 | Browser | implemented |
| I20 · Tab tray and groups | icon | I0476–I0500 | Browser | implemented |
| I21 · Reader and page tools | icon | I0501–I0525 | Browser | implemented |
| I22 · Site choices and data windows | icon | I0526–I0550 | Browser | contract, implemented |
| I23 · Library and transfers | icon | I0551–I0575 | Browser | implemented |
| I24 · Media save routes | icon | I0576–I0600 | Browser | canary, implemented |
| I25 · Image source evidence | icon | I0601–I0625 | Browser | canary |
| I26 · Research, Watch and Collector | icon | I0626–I0650 | Browser | canary, contract |
| I27 · Mini browser surfaces | icon | I0651–I0675 | Browser | canary |
| I28 · Navigation actions | icon | I0676–I0700 | Shared UI | implemented |
| I29 · Selection and item actions | icon | I0701–I0725 | Shared UI | implemented |
| I30 · Layouts and views | icon | I0726–I0750 | Shared UI | implemented |
| I31 · Typography and text editing | icon | I0751–I0775 | Shared UI | implemented |
| I32 · Drawing and canvas tools | icon | I0776–I0800 | Shared UI | implemented |
| I33 · Color and appearance | icon | I0801–I0825 | Shared UI | implemented |
| I34 · Feedback and progress | icon | I0826–I0850 | Shared UI | implemented |
| I35 · Accessibility and input | icon | I0851–I0875 | Shared UI | implemented |
| I36 · Search, filter and sort | icon | I0876–I0900 | Shared UI | implemented |
| I37 · Charts and measures | icon | I0901–I0925 | Shared UI | implemented |
| I38 · Content containers | icon | I0926–I0950 | Shared UI | implemented |
| I39 · Overlays and controls | icon | I0951–I0975 | Shared UI | implemented |
| I40 · Gestures and interaction | icon | I0976–I1000 | Shared UI | implemented |

For a precise placement decision, use the gallery detail panel or `source-references.csv` rather than inferring behavior from an illustration alone.
