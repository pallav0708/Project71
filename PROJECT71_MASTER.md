# Project 71 — master project reference

Last consolidated: 5 December 2026. Current source release: **V2.2.0 — Volt Performance**. This is the durable handover and change-control reference; the source code is authoritative for current behaviour. User-specific goals, meal quantities, medical information, personal records, photos and the private programme import must remain off this public repository.

## Product direction
An offline-first personal fitness companion for iPhone, installed from Safari to the home screen; also usable from desktop browsers. Premium, intuitive and fast rather than form-heavy. No exercise imagery, stock photography, compulsory journal entries, calorie counting, AI recommendations, paid hosting additions or unnecessary features. Use British English. Use actual data, not fabricated metrics. Preserve existing records and programme logic when changing UI. Prefer tap-to-log, previous-value defaults, progressive disclosure and optional editing. User reviews real usage before further redesign.

## Source and deployment
- Repository: pallav0708/Project71; production branch main.
- Live app: https://damp-pond-d031.sinhacso.workers.dev/
- Cloudflare Worker: damp-pond-d031; assets directory ./public; deploy command npx wrangler deploy. GitHub integration was configured in the dashboard; individual deployment success must be verified independently.
- public/index.html: entry point; public/full.js: screens, programme logic, storage, events; public/full.css: visual styling; public/sw.js: offline asset cache; manifests and icons: installation metadata.
- Current cache: project71-full-v2.2.0. Latest functional release commit: cd64bb4f7eb4865564df7a92d2dbdcda7b79deed.
- On changes: inspect current files first, preserve data compatibility, test syntax and relevant logic, update version and cache when assets change, commit, verify deployment if possible, report remaining device checks. Do not claim a GitHub commit proves deployment. Documentation-only changes need no cache bump.
- No manual ZIP upload needed when GitHub deployment works.

## Data and privacy
IndexedDB journal and photo stores on the user's device. Private setup JSON imports programme and preferences; source code does not include that private dataset. Data schema version 2; supplements are an optional per-day field compatible with older backups. Export complete JSON (including photos and programme) and CSV; manual weekly backup to Files/iCloud Drive/other chosen storage. No automatic cloud synchronisation. Do not clear website data, uninstall or replace the journal without a verified backup. Repository is public: never commit private setup, personal metrics, photographs, health information, exports, credentials or copyrighted training source material. Only public-safe app requirements belong here.

## Screens and interactions
- Today: weight hero and goal ring; direct next-session start/resume; table tennis and swimming tiles; meal circles; independent supplement circles beneath meals; recovery tiles; optional weekly reminders. Date navigation allows retrospective editing; no project-start banner.
- Train: next pending session, programme progress, alternative session selector, custom sessions, history, activity tiles. Rest day is intentional; optional training remains possible.
- Focused training: one current exercise, segmented exercise progress, editable set table, prior performance, large rest timer, exercise menu, next exercise. Main navigation hidden during active exercise; return via top control. Technique and alternatives remain accessible, without imagery.
- Nutrition: meal rhythm and completion, detailed timeline and meal options; partial, skipped, not-applicable, timestamps, extra food notes. Independent supplement tracker.
- Progress: overview, weight, strength, measurements, photos. Seven-day average, time filters, recorded trends, adherence, activity duration. Twelve measurements in inches/cm; weekly front/side/back photos and comparison. No invented chart data.
- Journal: sleep onset and wake-up with elapsed overnight interval; energy/motivation optional 1–10; reflection and optional sports.
- Settings: grouped backup/storage, goals, routine/reminders, nutrition settings, alerts and About. Initial setup and restore screens, workout summary and history detail also exist.

## Programme rules
96 original workout templates and 120 adapted sessions across three eight-week phases: Full Body, Upper/Lower, Body Part Split. Five adapted sessions per week; repeat sessions are an explicit adaptation, not the original prescription. Missed sessions remain pending unless deliberately skipped. Next pending session automatically selected. Historical data retained across programme cycles. Private source programme and setup file are required for exact exercise prescriptions; do not reconstruct them from guesses.
- Working weights entered initially and prior values reused where compatible. Barbell load = combined plates excluding bar; empty bar = 0. Dumbbell weight per dumbbell. Machine displayed resistance; assisted exercises track assistance; bodyweight tracks added load. Editable warm-up suggestions, set weights/reps, substitutions, custom sets/exercises. Keep load conventions separate.
- Timer tap completes current set and starts rest. During rest, tap adds 30 seconds. Warm-up 60 seconds; working rest midpoint of prescribed range (90/150/210 seconds for 1–2/2–3/3–4 minutes). After final exercise set, prescribed rest precedes separate 30-second transition, then next pending exercise. Pause, undo, exercise selection and partial session summary. Deadline timestamps persisted; foreground sound/vibration/wake lock where supported. Never assume native background alerts.
- Reset only before any set logged; after first logged set, hidden even after undo of new-format sessions. Reset leaves session pending; no history entry. Finish requires a logged set.

## Meal and supplement rules
Meal plans and personal timings are imported privately. Meal circles: B, P, AM, PM, N (breakfast omitted on configured flexible day). Separate confirmation for supplements, not inferred from food. Whey remains part of nutrition. Six supplement circles: Omega-3, Creatine, Vitamin D, Collagen, Multivitamin, Magnesium. Five daily; vitamin D is due only on Sundays within configured prescribed course dates, disabled otherwise. No new dose or course prescribed by app. Creatine/multivitamin follow breakfast or flexible-day dinner; collagen follows morning protein; omega-3/vitamin D dinner; magnesium bedtime. Tap logs actual confirmation time, second tap undoes. Historical meal templates and omission indexes retained; older meal logs do not automatically establish supplement intake. Supplement records included in JSON, CSV and adherence summary.

## Visual design
Volt Performance approved. Deep near-black #0D100E; surface #1C241D; lime #C6F432 for training/primary/navigation; emerald #43E5A0 for completion; blue #70AAFF for recovery/swimming/rest; amber #FFB454 for transition/attention; text #F5F5F5. Athletic typography, subtle gradients, clear spacing, circular progress, bottom-sheet editors, one-handed controls. Six supplement circles wrap on narrower screens. No exercise or stock imagery; private user progress photos retained. Previous monochrome design superseded.

## Release history
- Offline prototype: user confirmed nine offline installation/storage/timer checks on iPhone. Full app followed; do not equate prototype checks with full-app testing.
- V1.2: Monochrome Elite; GitHub/Cloudflare connection; first automated release trigger.
- V1.3: remove start banner, simplify screens, protect workout reset, add swimming; 10 automated code checks passed.
- V2.0: redesigned all main sections, tap-first interactions, focused training, grouped settings; 14 automated code checks passed.
- V2.1: Volt Performance functional palette and chart styling; syntax and manifest checks passed.
- V2.2: independent supplement circles, date-based schedule, progress and exports; 13 automated code checks passed. GitHub publication verified; deployment and full iPhone acceptance not independently verified.

## Next review / open checks
User is satisfied enough to use the app for a few days, then report back. Do not add speculative features in the meantime. Review premium feel, logging friction, gym one-handed use, navigation, motivation, readability and any bugs. Check on actual iPhone: automatic deployment/update without data loss; offline launch and all new log actions; active timer restore, rest extension, transition, reset and undo; historical date changes; supplement course scheduling; photo comparison and full backup/restore including supplements; sound/wake lock where supported. Personal-best celebrations and advanced animations not implemented. Home-screen icon remains earlier monochrome artwork. Manual backup remains intentional; automatic sync not enabled. Exact private setup file and local fitness records are not recoverable from public code alone.

## Maintenance instruction for future sessions
Read this reference and current source before making changes; do not restart development or ask the user to repeat established requirements. Update this document with every meaningful release, including decisions, code version, test evidence, limitations and next steps. Keep user-specific information in the private setup/backup and conversation project, not public documentation. Report Completed / Needs fixing / Requires decision in plain language where helpful. If offering approval choices, allow additional free-text instructions. Never promise unattended future work.

## V2.3.0 — routine simplification
- All new set rest timers default to 60 seconds; extensions and transitions unchanged.
- Simplified four-slot daily meal tracking, with separate supplement tracking and historical meal templates retained. Legacy flexible rotation resolves to a standard meal on new dates.
- Source syntax checked; live deployment and device acceptance not yet verified.

## V2.3.1
- Morning and evening protein servings independently tracked as supplements; optional evening food excluded from required meal adherence. Existing logged meal templates retained; no inferred supplement intake. Source syntax checked; live device testing pending.

## V2.3.2
- Removed manual sleep and wake-up controls from Today, Journal and routine settings, and average sleep from Progress. Existing sleep data retained in backups and exports. Energy, motivation and reflections unchanged. No Apple Health integration added. Source syntax and UI removal checks passed; live device testing pending.

## V2.4.0 — focused tracking
- Today, Train, Nutrition and Progress navigation only. Removed external activity tiles, Journal navigation, table tennis/swimming summary metrics and obsolete routine controls. Existing records remain in storage and exports. No watch integration. Source syntax checked; live deployment/device acceptance pending.
