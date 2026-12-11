(function(L){
'use strict';

const manual = {
  sunsama:'https://help.sunsama.com/docs/usage-guides/',
  aki:'https://product.akiflow.com/en/help/articles/',
  motion:'https://www.usemotion.com/help/time-management/auto-scheduling/',
  reclaim:'https://help.reclaim.ai/en/articles/',
  structured:'https://help.structured.app/en/articles/',
  tick:'https://help.ticktick.com/articles/'
};
const source = {
  inbox:manual.aki+'5284502-your-inbox', plan:'https://help.sunsama.com/docs/getting-started/basics/daily-planning-the-basics/',
  box:manual.sunsama+'timeboxing/', batch:manual.aki+'3089241-time-slots',
  chunks:manual.motion+'reference-auto-scheduling', week:manual.sunsama+'weekly-objectives/weekly-planning/',
  energy:manual.structured+'998530',protect:manual.reclaim+'17125004-focus-time-agent-overview-protect-deep-work',
  replan:manual.motion+'reference-auto-scheduling/how-auto-scheduling-works-behind-the-scenes',
  focus:manual.sunsama+'focus-mode/',timer:manual.structured+'331010',
  close:manual.structured+'4511874',stats:manual.sunsama+'analytics/',timeline:manual.tick+'7055782331050622976'
};

const concepts = [
 [15,'inbox','task-inbox-placement','Task inbox placement','Place an unscheduled study task in a real opening.',[source.inbox,source.box],[
 ['Dock and drop','Task tray and daily schedule','Drag a selected task into an opening, or place it with the time picker.','Spatial placement makes gaps clear. The tray takes room during editing.'],
 ['Opening first','Available interval list','Choose a free interval, then pick a task that fits its length.','Useful when meetings shape the day. The backlog is one step away.'],
 ['Inbox ledger','Source-grouped table','Compare task estimates and select where the highlighted row should land.','Fast for triage across subjects, with less spatial time context.'],
 ['Single task','One-task scheduling folio','Read one task and choose among named openings.','Keeps a small screen calm but hides other tasks until selected.'],
 ['Time ruler','Horizontal day strip','Select a candidate against fixed appointments on a proportional ruler.','Shows fragmentation immediately. Labels need more room on narrow screens.']]],
 [16,'morning','morning-planning','Morning planning ritual','Choose a realistic study plan before the first session.',[source.plan,source.week],[
 ['Guided journal','One decision at a time','Step through intentions, capacity and the resulting plan.','Reduces day-start choices, with more navigation for experienced planners.'],
 ['Working sheet','Checklist and capacity sum','See tasks and their collective cost on one page.','Makes tradeoffs quick. Longer lists require scanning.'],
 ['Day sketch','Chronological plan','Start from the fixed study block and choose nearby study work.','Makes sequence tangible while giving the goal less emphasis.'],
 ['Time budget','Allocation ledger','Build a plan by spending an explicit study allowance.','Useful on a busy day. Estimates matter more than task order.'],
 ['First move','First-session choice','Pick the first study outcome, then review the rest of the day.','Gives a clear starting point but summarizes lower priorities.']]],
 [17,'projection','provisional-timeboxing','Provisional timeboxing','Preview a working session before pinning it to the calendar.',[source.box,source.plan],[
 ['Tracing paper','Overlaid daily agenda','Place a patterned proposal between fixed commitments.','The ghost exposes calendar impact but adds visual layers.'],
 ['Candidate times','Ranked time picker','Choose one feasible placement with its neighboring commitments visible.','Precise keyboard control with less of the whole day in view.'],
 ['Before and after','Change proof','Review the single added session and confirm its calendar destination.','Makes commitment explicit while using more space per change.'],
 ['Rolling playlist','Ordered task queue','See how a task projects from its position in the study sequence.','Helpful when start times remain flexible.'],
 ['Session record','Working-session details','Edit a task reservation in the context of its path and checkpoint.','Shows task identity clearly. Other events are summarized.']]],
 [18,'batch','batch-study-slot','Batch study slot','Fit related study tasks inside one reserved hour.',[source.batch],[
 ['Study tray','Reservation and task group','Add tasks to a single 60-minute work period.','Conveys the outer reservation clearly, with a compact task list.'],
 ['Minute ledger','Running duration account','Inspect each estimate and the time remaining in the reservation.','Precise for overload, less expressive about sequence.'],
 ['Sequence ribbon','Ordered time segments','Read the relative durations of every task in the block.','Easy to compare length, harder to read very short segments.'],
 ['Slot notebook','Two-page study folio','Keep source material and the active batch together.','Suited to one subject with a little more reading.'],
 ['Finish line','Next-action queue','Pick the next small addition by how well it fits the remaining time.','Reduces overfill but requires deliberate task selection.']]],
 [19,'split','split-long-task','Split a long task','Divide a two-hour task across available study sessions.',[source.chunks,source.box],[
 ['Session strips','Editable stacked sessions','Choose two working sessions and inspect the remaining total.','Easy to compare portions, with one date per row.'],
 ['Folded week','Day-by-day calendar','Place the components across a compact week.','Strong date context but compact on small screens.'],
 ['Plan comparison','Two feasible schedules','Compare an even pair with a shorter first session.','Exposes a meaningful choice while using additional space.'],
 ['Task account','Task-first breakdown','Start at total effort and inspect how each reservation covers it.','Emphasizes the shared task identity over openings.'],
 ['Piece by piece','Adjustable session divider','Pick a split strategy and confirm the resulting pair.','Reduces the initial decision to a single control.']]],
 [20,'objectives','weekly-objective-allocation','Weekly objective allocation','Distribute a four-hour study target across the week.',[source.week,source.protect],[
 ['Week canvas','Seven-day allocation columns','Choose a workday and add a 30-minute session.','Makes distribution visible, with reduced day detail.'],
 ['Objective ledger','Target and progress account','Allocate time from a remaining weekly balance.','Exact numbers are easy to scan but visual rhythm is subtler.'],
 ['Milestone book','Goal-first folio','Keep CP4 Compactness and its weekly study blocks side by side.','Keeps the outcome close to time commitments.'],
 ['Day weights','Proportional daily bars','Spot heavy and light days before placing another session.','Good for load balancing, less suited to exact times.'],
 ['Allocation queue','Ranked day candidates','Choose a candidate based on its current study allocation.','Quick for filling a target, with less weekday context.']]],
 [21,'energy','energy-budget','Energy budget','Compare the effort of planned study with a personal daily allowance.',[source.energy,source.plan],[
 ['Effort account','Allowance and task costs','Choose a study task and compare its self-rated effort against today’s balance.','Transparent arithmetic, with limited chronology.'],
 ['Day rhythm','Chronological effort bands','Read task effort alongside time in the day.','Shows when effort clusters but needs explicit units.'],
 ['Choose by effort','Task comparison','Compare a lighter reading session and a harder proof before adding either.','Supports a quick contextual choice.'],
 ['Capacity dial','Allowance instrument','See the effort remaining and the task that changes it.','A strong summary paired with a numeric value and task list.'],
 ['Study and recovery','Effort plan with a protected break','Reserve a recovery period in the day and check optional study against it.','Surfaces restorative gaps without assuming automatic recovery.']]],
 [22,'protect','protect-recurring-focus','Protect recurring focus','Set a weekly target and preview the focus reservations it creates.',[source.protect],[
 ['Weekly footprint','Weekly focus placement','Preview proposed work periods by weekday.','Good for assessing repetition, less detailed about one session.'],
 ['Rule card','Plain-language rule editor','Choose a target and inspect the rule’s effect on next week.','Quick to edit. Exact weekday shape sits below the rule.'],
 ['Protection ledger','Per-occurrence list','Inspect each proposed reservation and its lock status.','A clear audit of individual sessions, with more rows.'],
 ['Target meter','Capacity-first preview','Read scheduled focus against the target before applying the rule.','Makes a shortfall obvious. It summarizes time-of-day detail.'],
 ['Change proof','Rule impact review','Compare the current week with the proposed recurring protection.','Deliberate review for a rule that can move multiple sessions.']]],
 [23,'replan','replan-interruption','Replan after interruption','Recover a study session after a meeting takes part of its time.',[source.replan,source.box],[
 ['Interrupted agenda','In-place revised schedule','Inspect the unavailable portion and choose the replacement window.','Strong context at the precise interruption.'],
 ['Recovery options','Alternative plan comparison','Compare finishing today with carrying the remainder into tomorrow.','Shows the consequence of each choice side by side.'],
 ['Recovery note','Task-focused resumption record','Keep the last completed step and the remaining minutes together.','Good for resuming a proof after a gap.'],
 ['Change ledger','Old and new reservations','Review which session shrinks and where its remainder goes.','Exact changes are easy to audit, with less day overview.'],
 ['Find room','Candidate interval chooser','Start from the remaining duration and select a feasible opening.','Useful for time pressure, assumes the remaining estimate is credible.']]],
 [24,'focus','live-focus-session','Live focus session','Work through one study session and preserve the next action.',[source.focus,source.timer],[
 ['Desk clock','Centered session clock','Start and pause the timer above the current study step.','Keeps clock and next action prominent.'],
 ['Problem sheet','Proof-work checklist','Track the steps of a proof while the timer stays visible.','Best when the work has an explicit sequence.'],
 ['Time strip','Progress across a session','Read elapsed and remaining time on a proportional horizontal strip.','Makes the finish relative to progress easy to judge.'],
 ['Reading stand','Distraction-light study card','Open one study prompt with its clock and source reference.','Favors attention over calendar context.'],
 ['Session record','Live timing ledger','See timer state, steps and scheduled session metadata together.','A complete working record at the cost of higher density.']]],
 [25,'shutdown','shutdown-carryover','Shutdown and carryover','Resolve unfinished study work before closing the day.',[source.close,source.week],[
 ['Evening desk','Single-task decision card','Choose tomorrow, inbox or completed for each open task.','Encourages one deliberate decision at a time.'],
 ['Carryover ledger','Editable disposition table','Review all pending work and route the selected task.','Fast for multiple items but denser on a phone.'],
 ['Tomorrow preview','Next-day landing list','See exactly what tomorrow inherits from today.','Shows future impact while requiring a little more space.'],
 ['Close the loop','Sequential closeout','Settle the current unfinished item before advancing.','Predictable for a short end-of-day ritual.'],
 ['Study log','Completion record','Build the evening record with an explicit disposition for each task.','Retains the reasons for carryover while emphasizing history.']]],
 [26,'review','estimate-actual-review','Estimate vs actual review','Compare study estimates with recorded minutes and identify an adjustment.',[source.stats],[
 ['Paired measures','Paired horizontal bars','Compare plans and recorded study time for each task.','Good for reading differences across a small group.'],
 ['Variance ledger','Sortable timing table','Sort records by absolute time difference or planned duration.','Precise for review while giving up a visual trend.'],
 ['Task spotlight','Single-task comparison','Inspect the estimate, actual time and sample revision for one task.','Gives each discrepancy context, with fewer tasks at once.'],
 ['Calibration plot','Planned versus actual scatterplot','Locate each recorded session against the equal-time line.','Highlights over- and underestimates, with axes to interpret.'],
 ['Review journal','Narrative with evidence','Read one grounded observation and save an estimate adjustment.','Best for reflection when the sample is small.']]],
 [27,'exam','exam-study-cadence','Exam study cadence','Prepare for a Friday checkpoint with distinct study and recall sessions.',[source.timeline,source.week],[
 ['Practice calendar','Dated study sequence','Place study, recall and rehearsal sessions earlier in the exam week.','Makes spacing visible while compressing task detail.'],
 ['Countdown list','Reverse chronological checklist','Work back from the exam to see which session must happen next.','Good for an immovable deadline, less familiar than forward time.'],
 ['Course notebook','Exam and study materials','Keep the real analysis checkpoint close to the session plan.','Supports subject context at the cost of extra reading.'],
 ['Cadence strips','Weekly session marks','Compare a spaced plan with a shorter late-week plan.','Shows distribution without implying a predictive learning score.'],
 ['Rehearsal route','Milestone sequence','Follow setup, recall and rehearsal towards the fixed exam.','Useful for following the sequence, with summarized calendar context.']]]
];

const objects={"tray":"<path d=\"m-59 -19 87 -15 35 20 -87 18Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"m-59 -19 35 23v37l-34 -20Z\" fill=\"#C1A386\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"m-24 4 87 -18 -3 37 -84 18Z\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><path d=\"m-53 -18 78 -13 30 17 -78 15Z\" fill=\"#805E4C\" stroke=\"#805E4C\" stroke-width=\"1.1\" /><path d=\"M-45 -10l-4 -21 21 -4 10 21 -22 5Z\" fill=\"#F2B3C0\" stroke=\"#372F34\" stroke-width=\"1.1\" /><path d=\"M-44 -25l13 -2m-12 7 13 -2\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.9\" /><path d=\"M-18 -15l-4 -21 21 -4 10 21 -22 5Z\" fill=\"#9CC5D5\" stroke=\"#372F34\" stroke-width=\"1.1\" /><path d=\"M-17 -30l13 -2m-12 7 13 -2\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.9\" /><path d=\"M11 -19l-4 -21 21 -4 10 21 -22 5Z\" fill=\"#87B69D\" stroke=\"#372F34\" stroke-width=\"1.1\" /><path d=\"M12 -34l13 -2m-12 7 13 -2\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.9\" /><path d=\"m-31 -23 26 16 -3 21m1 -42 27 17 -2 22\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"3.5\" /><path d=\"m-21 8 77 -16m-77 42 76 -15\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.9\" /><path d=\"m2 12 27 -6 0 11 -27 6Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m7 15 16 -4\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1\" /><circle cx=\"-18\" cy=\"12\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"51\" cy=\"-2\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-18\" cy=\"30\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"49\" cy=\"14\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><line x1=\"-53\" y1=\"-10\" x2=\"-54\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-49.2\" y1=\"-7.6\" x2=\"-50.2\" y2=\"10.4\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-45.4\" y1=\"-5.2\" x2=\"-46.4\" y2=\"12.8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-41.6\" y1=\"-2.8\" x2=\"-42.6\" y2=\"15.2\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-37.8\" y1=\"-0.4\" x2=\"-38.8\" y2=\"17.6\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-34\" y1=\"2\" x2=\"-35\" y2=\"20\" stroke=\"#805E4C\" stroke-width=\"0.65\" />","junction":"<path d=\"m-58 -26 102 -8 13 66 -105 9Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"m-52 -32 99 -6 5 63 -102 9Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.35\" /><path d=\"M-43 -19l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 -9l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 1l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 11l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 21l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-34 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-14 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M6 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M26 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-40 17C-23 18 -17 -13 -4 -13l29 -3 13 -12\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"3.8\" /><path d=\"M-40 17C-17 20 0 8 8 2L36 1\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"3.8\" /><path d=\"M-40 17C-22 16 -19 -11 -5 -13\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.9\" /><circle cx=\"-40\" cy=\"17\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#326C5E\" stroke-width=\"1.4\"/><circle cx=\"-40\" cy=\"17\" r=\"1\" fill=\"#326C5E\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-4\" cy=\"-13\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#326C5E\" stroke-width=\"1.4\"/><circle cx=\"-4\" cy=\"-13\" r=\"1\" fill=\"#326C5E\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"36\" cy=\"1\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#BD5078\" stroke-width=\"1.4\"/><circle cx=\"36\" cy=\"1\" r=\"1\" fill=\"#BD5078\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"38\" cy=\"-28\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#326C5E\" stroke-width=\"1.4\"/><circle cx=\"38\" cy=\"-28\" r=\"1\" fill=\"#326C5E\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-14 3 -1 13\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><circle cx=\"0\" cy=\"14\" r=\"3\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\"/><path d=\"m25 24 27 1 -1 -15Z\" fill=\"#F3E5C9\" stroke=\"#C1A386\" stroke-width=\"1\" />","note":"<path d=\"M-47 -43 40 -39 45 43 -43 41Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M-43 -48 47 -44 42 40 -47 35Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"M-43 -48 47 -44 46 -31 -44 -35Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.25\" /><path d=\"m-34 -25 43 2m-43 3 24 1\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"2\" /><rect x=\"-34\" y=\"-10\" width=\"4.8\" height=\"4.8\" rx=\"1.5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\"/><path d=\"m-33 -8 1.8 2 4 -5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1.35\" /><line x1=\"-21\" y1=\"-7\" x2=\"22.32\" y2=\"-5\" stroke=\"#C1A386\" stroke-width=\"1.4\" /><rect x=\"-34\" y=\"2\" width=\"4.8\" height=\"4.8\" rx=\"1.5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\"/><path d=\"m-33 4 1.8 2 4 -5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1.35\" /><line x1=\"-21\" y1=\"5\" x2=\"13.2\" y2=\"7\" stroke=\"#C1A386\" stroke-width=\"1.4\" /><rect x=\"-34\" y=\"14\" width=\"4.8\" height=\"4.8\" rx=\"1.5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\"/><line x1=\"-21\" y1=\"17\" x2=\"26.12\" y2=\"19\" stroke=\"#C1A386\" stroke-width=\"1.4\" /><path d=\"m18 37 24 3 .6 -20Z\" fill=\"#F3E5C9\" stroke=\"#C1A386\" stroke-width=\"1\" /><path d=\"M-36 -32 -40 30M-33 28l28 1M8 31l12 1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" /><circle cx=\"-35\" cy=\"-41\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"-23\" cy=\"-40.5\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"-11\" cy=\"-40\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"1\" cy=\"-39.5\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"13\" cy=\"-39\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"25\" cy=\"-38.5\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/>","folio":"<path d=\"M-65 -32Q-32 -43 -2 -28Q28 -46 60 -34L70 27Q34 16 0 34Q-30 20 -60 36Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"2\" /><path d=\"M-62 -35Q-30 -44 -1 -29L0 29Q-28 16 -58 29Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"M-1 -29Q27 -47 59 -36L65 23Q32 13 0 29Z\" fill=\"#F3E5C9\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"M-2 -28Q0 1 0 29\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M-51 -24q18 -5 30 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 -18q18 -5 40 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 -11q18 -5 33 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 -4q18 -5 36 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 4q18 -5 25 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 11q18 -5 31 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M9 7Q20 -24 33 -14T54 -6\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"1.8\" /><path d=\"M9 -17V12L55 7\" fill=\"none\" stroke=\"#435C78\" stroke-width=\"1.15\" /><circle cx=\"17\" cy=\"-7\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><circle cx=\"29\" cy=\"-15\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><circle cx=\"40\" cy=\"-7\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><circle cx=\"52\" cy=\"-6\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><path d=\"m39 17 6 1 5 15 -5 -3 -3 4Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M-59 32q30 -12 58 0q33 -13 68 -5M-58 34q25 -10 48 -3\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.78\" /><line x1=\"9\" y1=\"9\" x2=\"9\" y2=\"7\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"15\" y1=\"8.6\" x2=\"15\" y2=\"6.6\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"21\" y1=\"8.2\" x2=\"21\" y2=\"6.2\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"27\" y1=\"7.8\" x2=\"27\" y2=\"5.8\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"33\" y1=\"7.4\" x2=\"33\" y2=\"5.4\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"39\" y1=\"7\" x2=\"39\" y2=\"5\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"45\" y1=\"6.6\" x2=\"45\" y2=\"4.6\" stroke=\"#435C78\" stroke-width=\"0.6\" /><path d=\"M-53 -27 -49 16M15 -26q5 -2 9 -2m4 -1 6 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.7\" />","pen":"<path d=\"M-46 7 -34 -1 47 -10 58 -5 49 1 -32 10Z\" fill=\"#326C5E\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"m-46 7 12 -8 2 11Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m-46 7 4 -3 1 3Z\" fill=\"#372F34\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-31 3 45 -5 M-29 7 39 0\" fill=\"none\" stroke=\"#87B69D\" stroke-width=\"1.1\" /><path d=\"m29 -8 18 -2 11 5 -9 6 -18 1Z\" fill=\"#435C78\" stroke=\"#372F34\" stroke-width=\"1.7\" /><line x1=\"34\" y1=\"-5\" x2=\"48\" y2=\"-7\" stroke=\"#E6AF43\" stroke-width=\"1.6\" />","dial":"<path d=\"M-3 -48Q-17 -48 -12 -58Q-7 -65 0 -61Q11 -60 8 -53Q5 -50 2 -49\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"3.7\" /><rect x=\"-6\" y=\"-50\" width=\"13\" height=\"10\" rx=\"1\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.4\"/><circle cx=\"0\" cy=\"1\" r=\"45\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.9\"/><circle cx=\"0\" cy=\"0\" r=\"41\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.65\"/><circle cx=\"0\" cy=\"0\" r=\"37\" fill=\"#FFF9EB\" stroke=\"#805E4C\" stroke-width=\"1.1\"/><line x1=\"0\" y1=\"-34\" x2=\"0\" y2=\"-28.6\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"3.55\" y1=\"-33.81\" x2=\"3.26\" y2=\"-31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"7.07\" y1=\"-33.26\" x2=\"6.49\" y2=\"-30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"10.51\" y1=\"-32.34\" x2=\"9.64\" y2=\"-29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"13.83\" y1=\"-31.06\" x2=\"12.69\" y2=\"-28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"17\" y1=\"-29.44\" x2=\"14.3\" y2=\"-24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"19.98\" y1=\"-27.51\" x2=\"18.34\" y2=\"-25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"22.75\" y1=\"-25.27\" x2=\"20.88\" y2=\"-23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"25.27\" y1=\"-22.75\" x2=\"23.19\" y2=\"-20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"27.51\" y1=\"-19.98\" x2=\"25.24\" y2=\"-18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"29.44\" y1=\"-17\" x2=\"24.77\" y2=\"-14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"31.06\" y1=\"-13.83\" x2=\"28.5\" y2=\"-12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"32.34\" y1=\"-10.51\" x2=\"29.67\" y2=\"-9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"33.26\" y1=\"-7.07\" x2=\"30.52\" y2=\"-6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"33.81\" y1=\"-3.55\" x2=\"31.03\" y2=\"-3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"34\" y1=\"0\" x2=\"28.6\" y2=\"0\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"33.81\" y1=\"3.55\" x2=\"31.03\" y2=\"3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"33.26\" y1=\"7.07\" x2=\"30.52\" y2=\"6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"32.34\" y1=\"10.51\" x2=\"29.67\" y2=\"9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"31.06\" y1=\"13.83\" x2=\"28.5\" y2=\"12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"29.44\" y1=\"17\" x2=\"24.77\" y2=\"14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"27.51\" y1=\"19.98\" x2=\"25.24\" y2=\"18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"25.27\" y1=\"22.75\" x2=\"23.19\" y2=\"20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"22.75\" y1=\"25.27\" x2=\"20.88\" y2=\"23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"19.98\" y1=\"27.51\" x2=\"18.34\" y2=\"25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"17\" y1=\"29.44\" x2=\"14.3\" y2=\"24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"13.83\" y1=\"31.06\" x2=\"12.69\" y2=\"28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"10.51\" y1=\"32.34\" x2=\"9.64\" y2=\"29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"7.07\" y1=\"33.26\" x2=\"6.49\" y2=\"30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"3.55\" y1=\"33.81\" x2=\"3.26\" y2=\"31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"0\" y1=\"34\" x2=\"0\" y2=\"28.6\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-3.55\" y1=\"33.81\" x2=\"-3.26\" y2=\"31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-7.07\" y1=\"33.26\" x2=\"-6.49\" y2=\"30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-10.51\" y1=\"32.34\" x2=\"-9.64\" y2=\"29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-13.83\" y1=\"31.06\" x2=\"-12.69\" y2=\"28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-17\" y1=\"29.44\" x2=\"-14.3\" y2=\"24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-19.98\" y1=\"27.51\" x2=\"-18.34\" y2=\"25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-22.75\" y1=\"25.27\" x2=\"-20.88\" y2=\"23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-25.27\" y1=\"22.75\" x2=\"-23.19\" y2=\"20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-27.51\" y1=\"19.98\" x2=\"-25.24\" y2=\"18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-29.44\" y1=\"17\" x2=\"-24.77\" y2=\"14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-31.06\" y1=\"13.83\" x2=\"-28.5\" y2=\"12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-32.34\" y1=\"10.51\" x2=\"-29.67\" y2=\"9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-33.26\" y1=\"7.07\" x2=\"-30.52\" y2=\"6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-33.81\" y1=\"3.55\" x2=\"-31.03\" y2=\"3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-34\" y1=\"0\" x2=\"-28.6\" y2=\"0\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-33.81\" y1=\"-3.55\" x2=\"-31.03\" y2=\"-3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-33.26\" y1=\"-7.07\" x2=\"-30.52\" y2=\"-6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-32.34\" y1=\"-10.51\" x2=\"-29.67\" y2=\"-9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-31.06\" y1=\"-13.83\" x2=\"-28.5\" y2=\"-12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-29.44\" y1=\"-17\" x2=\"-24.77\" y2=\"-14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-27.51\" y1=\"-19.98\" x2=\"-25.24\" y2=\"-18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-25.27\" y1=\"-22.75\" x2=\"-23.19\" y2=\"-20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-22.75\" y1=\"-25.27\" x2=\"-20.88\" y2=\"-23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-19.98\" y1=\"-27.51\" x2=\"-18.34\" y2=\"-25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-17\" y1=\"-29.44\" x2=\"-14.3\" y2=\"-24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-13.83\" y1=\"-31.06\" x2=\"-12.69\" y2=\"-28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-10.51\" y1=\"-32.34\" x2=\"-9.64\" y2=\"-29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-7.07\" y1=\"-33.26\" x2=\"-6.49\" y2=\"-30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-3.55\" y1=\"-33.81\" x2=\"-3.26\" y2=\"-31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-0\" y1=\"-34\" x2=\"-0\" y2=\"-28.6\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\"/><path d=\"M0 0 -14 -17 M0 0 19 -12\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"2.7\" /><path d=\"M4 4 -18 -27\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\" /><circle cx=\"0\" cy=\"0\" r=\"3.2\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"0.9\"/><path d=\"M-23 23Q0 33 25 18\" fill=\"none\" stroke=\"#C4913A\" stroke-width=\"0.85\" /><circle cx=\"31.54\" cy=\"22.08\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"24.75\" cy=\"29.49\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"16.27\" cy=\"34.89\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-26.26\" cy=\"28.16\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-33.34\" cy=\"19.25\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-26 -27Q-19 -34 -10 -36M-36 -5Q-37 2 -35 10\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"1.6\" /><path d=\"M-4 -47v5m3 -5v5m3 -5v5\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><circle cx=\"0\" cy=\"18\" r=\"5.2\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.7\"/><line x1=\"0\" y1=\"18\" x2=\"-2.5\" y2=\"15\" stroke=\"#78354D\" stroke-width=\"1\" />","glass":"<path d=\"M-34 -38Q-37 -13 -5 -1Q2 0 -4 3Q-36 23 -33 40H32Q37 14 5 2Q0 0 6 -3Q33 -16 32 -38Z\" fill=\"#9CC5D5\" stroke=\"#435C78\" stroke-width=\"1.9\" /><path d=\"M-27 -31Q-24 -14 -3 -6Q4 -3 3 -1Q21 -11 25 -22C12 -22 8 -29 -4 -25Q-17 -21 -27 -26Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M-26 35Q-16 28 -2 19Q0 17 3 21Q14 29 26 34Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M1 0 0 16\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"1.4\" stroke-dasharray=\"2 2\"/><path d=\"M-28 -32Q-20 -17 -8 -12M-27 29Q-26 18 -12 8M25 28Q25 22 20 18\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"2\" /><rect x=\"-39\" y=\"-44\" width=\"78\" height=\"8\" rx=\"2\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.5\"/><rect x=\"-39\" y=\"38\" width=\"78\" height=\"8\" rx=\"2\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.5\"/><line x1=\"-32\" y1=\"-42\" x2=\"-33\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-32\" y1=\"40\" x2=\"-33\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"-42\" x2=\"-26\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"40\" x2=\"-26\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-18\" y1=\"-42\" x2=\"-19\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-18\" y1=\"40\" x2=\"-19\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"-42\" x2=\"-12\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"40\" x2=\"-12\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-4\" y1=\"-42\" x2=\"-5\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-4\" y1=\"40\" x2=\"-5\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"-42\" x2=\"2\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"40\" x2=\"2\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"10\" y1=\"-42\" x2=\"9\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"10\" y1=\"40\" x2=\"9\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"-42\" x2=\"16\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"40\" x2=\"16\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"24\" y1=\"-42\" x2=\"23\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"24\" y1=\"40\" x2=\"23\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"-42\" x2=\"30\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"40\" x2=\"30\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><circle cx=\"-20\" cy=\"33\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-13\" cy=\"30\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-6\" cy=\"27\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"1\" cy=\"31\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"8\" cy=\"28\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"15\" cy=\"32\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-16\" cy=\"29\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-9\" cy=\"33\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-2\" cy=\"30\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"5\" cy=\"27\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"12\" cy=\"31\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-12\" cy=\"32\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-5\" cy=\"29\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"2\" cy=\"33\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"9\" cy=\"30\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-15\" cy=\"31\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-25 -22q11 4 21 0M-24 36h47\" fill=\"none\" stroke=\"#F3E5C9\" stroke-width=\"0.8\" />","ruler":"<rect x=\"-52\" y=\"-13\" width=\"104\" height=\"26\" rx=\"2\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.7\"/><rect x=\"-48\" y=\"-10\" width=\"96\" height=\"20\" rx=\"1\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.75\"/><line x1=\"-45\" y1=\"-10\" x2=\"-45\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-42.65\" y1=\"-10\" x2=\"-42.65\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-40.3\" y1=\"-10\" x2=\"-40.3\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-37.95\" y1=\"-10\" x2=\"-37.95\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-35.6\" y1=\"-10\" x2=\"-35.6\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-33.25\" y1=\"-10\" x2=\"-33.25\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-30.9\" y1=\"-10\" x2=\"-30.9\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-28.55\" y1=\"-10\" x2=\"-28.55\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-26.2\" y1=\"-10\" x2=\"-26.2\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-23.85\" y1=\"-10\" x2=\"-23.85\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-21.5\" y1=\"-10\" x2=\"-21.5\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-19.15\" y1=\"-10\" x2=\"-19.15\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-16.8\" y1=\"-10\" x2=\"-16.8\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-14.45\" y1=\"-10\" x2=\"-14.45\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-12.1\" y1=\"-10\" x2=\"-12.1\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-9.75\" y1=\"-10\" x2=\"-9.75\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-7.4\" y1=\"-10\" x2=\"-7.4\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-5.05\" y1=\"-10\" x2=\"-5.05\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-2.7\" y1=\"-10\" x2=\"-2.7\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-0.35\" y1=\"-10\" x2=\"-0.35\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"2\" y1=\"-10\" x2=\"2\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"4.35\" y1=\"-10\" x2=\"4.35\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"6.7\" y1=\"-10\" x2=\"6.7\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"9.05\" y1=\"-10\" x2=\"9.05\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"11.4\" y1=\"-10\" x2=\"11.4\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"13.75\" y1=\"-10\" x2=\"13.75\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"16.1\" y1=\"-10\" x2=\"16.1\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"18.45\" y1=\"-10\" x2=\"18.45\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"20.8\" y1=\"-10\" x2=\"20.8\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"23.15\" y1=\"-10\" x2=\"23.15\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"25.5\" y1=\"-10\" x2=\"25.5\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"27.85\" y1=\"-10\" x2=\"27.85\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"30.2\" y1=\"-10\" x2=\"30.2\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"32.55\" y1=\"-10\" x2=\"32.55\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"34.9\" y1=\"-10\" x2=\"34.9\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"37.25\" y1=\"-10\" x2=\"37.25\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"39.6\" y1=\"-10\" x2=\"39.6\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"41.95\" y1=\"-10\" x2=\"41.95\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"44.3\" y1=\"-10\" x2=\"44.3\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><circle cx=\"-37\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-10\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"16\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"39\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/>","protractor":"<path d=\"M-57 26A58 58 0 0 1 57 26L-57 26Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.6\" /><path d=\"M-39 17A41 41 0 0 1 39 17Z\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-51.97\" y1=\"23.19\" x2=\"-46.57\" y2=\"23.37\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-51.74\" y1=\"19.8\" x2=\"-48.95\" y2=\"20.08\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-51.29\" y1=\"16.43\" x2=\"-48.53\" y2=\"16.89\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-50.62\" y1=\"13.1\" x2=\"-47.89\" y2=\"13.74\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-49.73\" y1=\"9.82\" x2=\"-47.06\" y2=\"10.63\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-48.64\" y1=\"6.6\" x2=\"-43.58\" y2=\"8.51\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-47.33\" y1=\"3.46\" x2=\"-44.78\" y2=\"4.62\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-45.82\" y1=\"0.42\" x2=\"-43.35\" y2=\"1.74\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-44.12\" y1=\"-2.52\" x2=\"-41.74\" y2=\"-1.04\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-42.23\" y1=\"-5.35\" x2=\"-39.95\" y2=\"-3.71\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-40.16\" y1=\"-8.04\" x2=\"-35.99\" y2=\"-4.61\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-37.91\" y1=\"-10.59\" x2=\"-35.87\" y2=\"-8.67\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-35.51\" y1=\"-12.99\" x2=\"-33.59\" y2=\"-10.95\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-32.95\" y1=\"-15.23\" x2=\"-31.18\" y2=\"-13.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-30.25\" y1=\"-17.29\" x2=\"-28.62\" y2=\"-15.02\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-27.42\" y1=\"-19.18\" x2=\"-24.58\" y2=\"-14.59\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-24.48\" y1=\"-20.88\" x2=\"-23.16\" y2=\"-18.41\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-21.43\" y1=\"-22.38\" x2=\"-20.28\" y2=\"-19.83\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-18.29\" y1=\"-23.68\" x2=\"-17.31\" y2=\"-21.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-15.07\" y1=\"-24.77\" x2=\"-14.26\" y2=\"-22.09\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-11.79\" y1=\"-25.65\" x2=\"-10.57\" y2=\"-20.39\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-8.46\" y1=\"-26.31\" x2=\"-8\" y2=\"-23.54\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-5.09\" y1=\"-26.75\" x2=\"-4.82\" y2=\"-23.96\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-1.7\" y1=\"-26.97\" x2=\"-1.61\" y2=\"-24.17\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"1.7\" y1=\"-26.97\" x2=\"1.61\" y2=\"-24.17\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"5.09\" y1=\"-26.75\" x2=\"4.56\" y2=\"-21.38\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"8.46\" y1=\"-26.31\" x2=\"8\" y2=\"-23.54\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"11.79\" y1=\"-25.65\" x2=\"11.16\" y2=\"-22.92\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"15.07\" y1=\"-24.77\" x2=\"14.26\" y2=\"-22.09\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"18.29\" y1=\"-23.68\" x2=\"17.31\" y2=\"-21.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"21.43\" y1=\"-22.38\" x2=\"19.21\" y2=\"-17.46\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"24.48\" y1=\"-20.88\" x2=\"23.16\" y2=\"-18.41\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"27.42\" y1=\"-19.18\" x2=\"25.95\" y2=\"-16.8\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"30.25\" y1=\"-17.29\" x2=\"28.62\" y2=\"-15.02\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"32.95\" y1=\"-15.23\" x2=\"31.18\" y2=\"-13.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"35.51\" y1=\"-12.99\" x2=\"31.82\" y2=\"-9.05\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"37.91\" y1=\"-10.59\" x2=\"35.87\" y2=\"-8.67\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"40.16\" y1=\"-8.04\" x2=\"37.99\" y2=\"-6.26\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"42.23\" y1=\"-5.35\" x2=\"39.95\" y2=\"-3.71\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"44.12\" y1=\"-2.52\" x2=\"41.74\" y2=\"-1.04\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"45.82\" y1=\"0.42\" x2=\"41.06\" y2=\"2.97\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"47.33\" y1=\"3.46\" x2=\"44.78\" y2=\"4.62\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"48.64\" y1=\"6.6\" x2=\"46.02\" y2=\"7.59\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"49.73\" y1=\"9.82\" x2=\"47.06\" y2=\"10.63\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"50.62\" y1=\"13.1\" x2=\"47.89\" y2=\"13.74\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"51.29\" y1=\"16.43\" x2=\"45.96\" y2=\"17.32\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"51.74\" y1=\"19.8\" x2=\"48.95\" y2=\"20.08\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"51.97\" y1=\"23.19\" x2=\"49.17\" y2=\"23.28\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M-49 21H49M0 18v11\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"1\" />","compass":"<path d=\"M-2 -38 -42 40 -36 38 4 -26Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M1 -37 38 36 37 44 31 38 -5 -28Z\" fill=\"#6991A5\" stroke=\"#435C78\" stroke-width=\"1.7\" /><path d=\"M-39 36 -44 46 -37 40Z\" fill=\"#372F34\" stroke=\"#372F34\" stroke-width=\"1\" /><path d=\"M-21 0Q0 15 23 0\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><path d=\"M-5 -46H5V-32H-5Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.4\" /><circle cx=\"0\" cy=\"-31\" r=\"7\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-31\" r=\"2.1\" fill=\"#372F34\" stroke=\"#805E4C\" stroke-width=\"0.7\"/><path d=\"M-7 -20 -30 24M8 -18 28 23\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"1.2\" />","folded":"<path d=\"m-63 -25 39 -11 37 12 41 -15 9 64 -38 14 -41 -11 -38 12Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"m-24 -36 37 12 12 63 -41 -11Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m13 -24 41 -15 9 64 -38 14Z\" fill=\"#DBE7D7\" stroke=\"#326C5E\" stroke-width=\"1\" /><path d=\"M-58 -13q19 -9 36 -13q14 3 30 10t38 -8\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" /><path d=\"M-58 -3q19 -9 36 -13q14 3 30 10t38 -8\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" /><path d=\"M-58 7q19 -9 36 -13q14 3 30 10t38 -8\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" /><path d=\"M-52 18C-41 -1 -31 7 -21 -8S-2 -11 6 1S29 19 46 -8\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"2.4\" stroke-dasharray=\"5 3\"/><circle cx=\"-52\" cy=\"18\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><circle cx=\"-21\" cy=\"-8\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><circle cx=\"6\" cy=\"1\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><circle cx=\"46\" cy=\"-8\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><path d=\"m31 -14 6 -8 8 6m-55 23 6 -9 8 7M-51 -13l7 2 4 -4\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.9\" /><circle cx=\"-45\" cy=\"-4\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-34\" cy=\"-7\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"36\" cy=\"8\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"41\" cy=\"5\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/>","box":"<path d=\"m-56 -19 87 -12 23 14 -82 18Z\" fill=\"#C1A386\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M-46 -26l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#87B69D\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-38\" y1=\"-22\" x2=\"10\" y2=\"-29\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-39 -22l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#E6AF43\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-31\" y1=\"-18\" x2=\"17\" y2=\"-25\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-48 -11l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#9CC5D5\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-40\" y1=\"-7\" x2=\"8\" y2=\"-14\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-43 -4l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#F2B3C0\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-35\" y1=\"0\" x2=\"13\" y2=\"-7\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"m-56 -1 80 -13 27 9 -2 44 -83 14 -21 -13Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.7\" /><path d=\"m-56 -1 23 12 82 -15M-33 11l1 42\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"1.5\" /><path d=\"m-10 15 34 -6v12l-34 6Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m-5 17 23 -4\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m-51 5 14 7m-15 1 16 8m-15 -1 16 8m-13 0 13 7\" fill=\"none\" stroke=\"#F2B3C0\" stroke-width=\"0.75\" /><circle cx=\"-27\" cy=\"16\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><circle cx=\"40\" cy=\"3\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><circle cx=\"-26\" cy=\"43\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><circle cx=\"40\" cy=\"31\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/>","plant":"<path d=\"M-15 47C-7 27 -5 -7 8 -36M-7 22 19 -8M-7 12 -24 -8M0 -10 -14 -29\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"2.1\" /><path d=\"M-16 4Q-38 -13 -25 -18Q-16 -13 -16 4Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M-2 -7Q15 -31 21 -26Q16 -10 -2 -7Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M4 -26Q9 -50 18 -48Q15 -32 4 -26Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M5 7Q32 -6 31 4Q20 14 5 7Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M-8 23Q-38 12 -39 2Q-21 7 -8 23Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" />","window":"<path d=\"M-47 39V-34Q0 -65 47 -36V40Z\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M-42 33V-31Q0 -56 42 -32V33Z\" fill=\"#9CC5D5\" stroke=\"#435C78\" stroke-width=\"1.1\" /><circle cx=\"20\" cy=\"-19\" r=\"9\" fill=\"#E6AF43\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-42 14Q-24 0 -5 8T42 0V34H-42Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1\" /><path d=\"M-42 23Q-17 8 5 21T42 14V34H-42Z\" fill=\"#326C5E\" stroke=\"#326C5E\" stroke-width=\"1\" /><path d=\"M-42 -3H42M0 -44V33\" fill=\"none\" stroke=\"#C4913A\" stroke-width=\"4\" /><rect x=\"-52\" y=\"36\" width=\"105\" height=\"6\" rx=\"1\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1\"/><path d=\"M-36 -17q5 -6 10 -2q6 -6 11 -1M9 -23q4 -3 7 -1\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"1.5\" /><path d=\"M-36 27q9 -8 18 -7m25 8q8 -4 16 -4\" fill=\"none\" stroke=\"#87B69D\" stroke-width=\"1.2\" /><path d=\"M-45 -29v62M44 -30v63\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.7\" />","balance":"<path d=\"M-33 44Q-21 39 -5 38L-3 -31H3L6 38Q22 39 33 44Z\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"M-50 -13Q-30 -11 0 -24Q29 -31 47 -32\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"3\" /><path d=\"M-43 -12l-16 30h32Z\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.2\" /><path d=\"M-61 17q18 23 36 0Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.4\" /><path d=\"M42 -31l-16 30h32Z\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.2\" /><path d=\"M24 -2q18 23 36 0Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.4\" /><circle cx=\"0\" cy=\"-25\" r=\"5.3\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.4\"/><circle cx=\"0\" cy=\"-25\" r=\"1.7\" fill=\"#372F34\" stroke=\"none\" stroke-width=\"1.2\"/><rect x=\"-31\" y=\"41\" width=\"64\" height=\"5\" rx=\"1\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.2\"/><path d=\"M-56 19q13 11 26 0\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.8\" /><circle cx=\"-43\" cy=\"-12\" r=\"1.9\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><path d=\"M29 0q13 11 26 0\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.8\" /><circle cx=\"42\" cy=\"-31\" r=\"1.9\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><line x1=\"-2\" y1=\"13\" x2=\"4\" y2=\"13\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"17\" x2=\"4\" y2=\"17\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"21\" x2=\"4\" y2=\"21\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"25\" x2=\"4\" y2=\"25\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"29\" x2=\"4\" y2=\"29\" stroke=\"#805E4C\" stroke-width=\"0.6\" />","lamp":"<path d=\"M-23 39Q-11 34 1 33V-4H5V33Q20 34 28 39Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"M-31 -1 -15 -38Q2 -44 18 -36L35 -1Q1 7 -31 -1Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.9\" /><path d=\"M-20 0 -10 -35M-2 3V-38M18 1 10 -36\" fill=\"none\" stroke=\"#F2B3C0\" stroke-width=\"1.1\" /><path d=\"M21 1V18\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1\" /><circle cx=\"21\" cy=\"20\" r=\"2.3\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\"/><path d=\"M-25 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M-13 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M-1 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M11 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M23 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M-17 38q15 -4 33 0\" fill=\"none\" stroke=\"#F3E5C9\" stroke-width=\"0.85\" />","envelope":"<path d=\"m-53 -24 103 -5 3 59 -105 7Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><path d=\"m-53 -24 54 34 49 -39M-52 37l38 -32m67 25L15 3\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><circle cx=\"0\" cy=\"9\" r=\"8.4\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.5\"/><path d=\"m-3 12 3 -9 4 8m-6 -1 4 0\" fill=\"none\" stroke=\"#F2B3C0\" stroke-width=\"1.1\" /><path d=\"m18 -21 18 -1 1 13 -18 1Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.7\" /><path d=\"M21 -17q5 -3 12 -1\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.55\" /><path d=\"M21 -14q5 -3 12 -1\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.55\" /><path d=\"M21 -11q5 -3 12 -1\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.55\" /><path d=\"M-44 -14l11 7m-11 -2 6 4\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" />","metronome":"<path d=\"m-34 40 20 -81 25 -2 25 83Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.8\" /><path d=\"m-22 28 14 -60 12 -1 18 61Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.1\" /><path d=\"M-14 23 19 -30\" fill=\"none\" stroke=\"#372F34\" stroke-width=\"2\" /><g transform=\"translate(8 -14) rotate(-58) scale(1)\"><rect x=\"-4\" y=\"-3\" width=\"9\" height=\"6\" rx=\"1.5\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\"/></g><rect x=\"-37\" y=\"38\" width=\"76\" height=\"7\" rx=\"2\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1\"/><line x1=\"-5\" y1=\"-24\" x2=\"3\" y2=\"-24\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"-18\" x2=\"3\" y2=\"-18\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"-12\" x2=\"3\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"-6\" x2=\"3\" y2=\"-6\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"0\" x2=\"3\" y2=\"0\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"6\" x2=\"3\" y2=\"6\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"12\" x2=\"3\" y2=\"12\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"18\" x2=\"3\" y2=\"18\" stroke=\"#805E4C\" stroke-width=\"0.75\" />","slider":"<rect x=\"-56\" y=\"-17\" width=\"111\" height=\"34\" rx=\"2\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.6\"/><rect x=\"-53\" y=\"-5\" width=\"106\" height=\"10\" rx=\"0\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.8\"/><line x1=\"-51\" y1=\"-14\" x2=\"-51\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-51\" y1=\"13\" x2=\"-51\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-49\" y1=\"-14\" x2=\"-49\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-49\" y1=\"13\" x2=\"-49\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-47\" y1=\"-14\" x2=\"-47\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-47\" y1=\"13\" x2=\"-47\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-45\" y1=\"-14\" x2=\"-45\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-45\" y1=\"13\" x2=\"-45\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-43\" y1=\"-14\" x2=\"-43\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-43\" y1=\"13\" x2=\"-43\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-41\" y1=\"-14\" x2=\"-41\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-41\" y1=\"13\" x2=\"-41\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-39\" y1=\"-14\" x2=\"-39\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-39\" y1=\"13\" x2=\"-39\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-37\" y1=\"-14\" x2=\"-37\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-37\" y1=\"13\" x2=\"-37\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-35\" y1=\"-14\" x2=\"-35\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-35\" y1=\"13\" x2=\"-35\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-33\" y1=\"-14\" x2=\"-33\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-33\" y1=\"13\" x2=\"-33\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-31\" y1=\"-14\" x2=\"-31\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-31\" y1=\"13\" x2=\"-31\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-29\" y1=\"-14\" x2=\"-29\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-29\" y1=\"13\" x2=\"-29\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-27\" y1=\"-14\" x2=\"-27\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-27\" y1=\"13\" x2=\"-27\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"-14\" x2=\"-25\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"13\" x2=\"-25\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-23\" y1=\"-14\" x2=\"-23\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-23\" y1=\"13\" x2=\"-23\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-21\" y1=\"-14\" x2=\"-21\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-21\" y1=\"13\" x2=\"-21\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-19\" y1=\"-14\" x2=\"-19\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-19\" y1=\"13\" x2=\"-19\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-17\" y1=\"-14\" x2=\"-17\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-17\" y1=\"13\" x2=\"-17\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-15\" y1=\"-14\" x2=\"-15\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-15\" y1=\"13\" x2=\"-15\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-13\" y1=\"-14\" x2=\"-13\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-13\" y1=\"13\" x2=\"-13\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"-14\" x2=\"-11\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"13\" x2=\"-11\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-9\" y1=\"-14\" x2=\"-9\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-9\" y1=\"13\" x2=\"-9\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-7\" y1=\"-14\" x2=\"-7\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-7\" y1=\"13\" x2=\"-7\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-5\" y1=\"-14\" x2=\"-5\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-5\" y1=\"13\" x2=\"-5\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-3\" y1=\"-14\" x2=\"-3\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-3\" y1=\"13\" x2=\"-3\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-1\" y1=\"-14\" x2=\"-1\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-1\" y1=\"13\" x2=\"-1\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"1\" y1=\"-14\" x2=\"1\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"1\" y1=\"13\" x2=\"1\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"-14\" x2=\"3\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"13\" x2=\"3\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"5\" y1=\"-14\" x2=\"5\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"5\" y1=\"13\" x2=\"5\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"7\" y1=\"-14\" x2=\"7\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"7\" y1=\"13\" x2=\"7\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"9\" y1=\"-14\" x2=\"9\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"9\" y1=\"13\" x2=\"9\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"11\" y1=\"-14\" x2=\"11\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"11\" y1=\"13\" x2=\"11\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"13\" y1=\"-14\" x2=\"13\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"15\" y1=\"-14\" x2=\"15\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"15\" y1=\"13\" x2=\"15\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"-14\" x2=\"17\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"13\" x2=\"17\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"19\" y1=\"-14\" x2=\"19\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"19\" y1=\"13\" x2=\"19\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"21\" y1=\"-14\" x2=\"21\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"21\" y1=\"13\" x2=\"21\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"23\" y1=\"-14\" x2=\"23\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"23\" y1=\"13\" x2=\"23\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"25\" y1=\"-14\" x2=\"25\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"25\" y1=\"13\" x2=\"25\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"27\" y1=\"-14\" x2=\"27\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"27\" y1=\"13\" x2=\"27\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"29\" y1=\"-14\" x2=\"29\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"29\" y1=\"13\" x2=\"29\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"-14\" x2=\"31\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"13\" x2=\"31\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"33\" y1=\"-14\" x2=\"33\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"33\" y1=\"13\" x2=\"33\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"35\" y1=\"-14\" x2=\"35\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"35\" y1=\"13\" x2=\"35\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"37\" y1=\"-14\" x2=\"37\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"37\" y1=\"13\" x2=\"37\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"39\" y1=\"-14\" x2=\"39\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"39\" y1=\"13\" x2=\"39\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"41\" y1=\"-14\" x2=\"41\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"41\" y1=\"13\" x2=\"41\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"43\" y1=\"-14\" x2=\"43\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"43\" y1=\"13\" x2=\"43\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"45\" y1=\"-14\" x2=\"45\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"45\" y1=\"13\" x2=\"45\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"47\" y1=\"-14\" x2=\"47\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"47\" y1=\"13\" x2=\"47\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"49\" y1=\"-14\" x2=\"49\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"49\" y1=\"13\" x2=\"49\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><rect x=\"-2\" y=\"-22\" width=\"19\" height=\"43\" rx=\"1\" fill=\"#9CC5D5\" stroke=\"#435C78\" stroke-width=\"1\"/><line x1=\"8\" y1=\"-19\" x2=\"8\" y2=\"19\" stroke=\"#78354D\" stroke-width=\"1.25\" />","lens":"<path d=\"m20 17 29 31q4 6 -1 10q-4 3 -9 -2L12 24Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><circle cx=\"-5\" cy=\"-5\" r=\"35\" fill=\"#435C78\" stroke=\"#372F34\" stroke-width=\"1.6\"/><circle cx=\"-5\" cy=\"-5\" r=\"31\" fill=\"#9CC5D5\" stroke=\"#E6AF43\" stroke-width=\"1.6\"/><path d=\"M-29 -10Q-26 -28 -13 -29M-25 -2q1 -7 2 -8\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"2.7\" /><path d=\"M-22 10Q-10 -16 -1 -4T19 -10\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"2.1\" /><line x1=\"-23\" y1=\"16\" x2=\"16\" y2=\"12\" stroke=\"#435C78\" stroke-width=\"0.9\" /><circle cx=\"0\" cy=\"-3\" r=\"2.3\" fill=\"#E6AF43\" stroke=\"#78354D\" stroke-width=\"0.9\"/><path d=\"M-30 2q4 11 10 14m-3 -36 6 -3\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.8\" /><line x1=\"32\" y1=\"38\" x2=\"35\" y2=\"36\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"34.5\" y1=\"40.8\" x2=\"37.5\" y2=\"38.8\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"37\" y1=\"43.6\" x2=\"40\" y2=\"41.6\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"39.5\" y1=\"46.4\" x2=\"42.5\" y2=\"44.4\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"42\" y1=\"49.2\" x2=\"45\" y2=\"47.2\" stroke=\"#805E4C\" stroke-width=\"0.7\" />","chart":"<path d=\"M-51 -35 48 -32 51 35 -48 37Z\" fill=\"#FFF9EB\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"M-40 -22v45l78 -2\" fill=\"none\" stroke=\"#435C78\" stroke-width=\"1\" /><path d=\"M-39 -13l78 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" stroke-dasharray=\"2 3\"/><path d=\"M-39 0l78 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" stroke-dasharray=\"2 3\"/><path d=\"M-39 12l78 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" stroke-dasharray=\"2 3\"/><rect x=\"-33\" y=\"1\" width=\"4\" height=\"19\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"-28\" y=\"6\" width=\"4\" height=\"14\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"-19\" y=\"-11\" width=\"4\" height=\"31\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"-14\" y=\"-6\" width=\"4\" height=\"26\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"-5\" y=\"6\" width=\"4\" height=\"14\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"0\" y=\"-2\" width=\"4\" height=\"22\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"9\" y=\"-9\" width=\"4\" height=\"29\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"14\" y=\"-17\" width=\"4\" height=\"37\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"23\" y=\"-4\" width=\"4\" height=\"24\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"28\" y=\"2\" width=\"4\" height=\"18\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><path d=\"M-38 -29l20 -1m5 1 9 -1\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"1.05\" /><line x1=\"-26\" y1=\"24\" x2=\"-26\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"-12\" y1=\"24\" x2=\"-12\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"2\" y1=\"24\" x2=\"2\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"16\" y1=\"24\" x2=\"16\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"30\" y1=\"24\" x2=\"30\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" />","calendar":"<path d=\"M-40 -31 44 -33 52 38 -37 41Z\" fill=\"#805E4C\" stroke=\"#372F34\" stroke-width=\"1.6\" /><path d=\"M-45 -33 40 -35 47 33 -40 37Z\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.6\" /><path d=\"M-45 -33 40 -35 42 -19 -43 -16Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.2\" /><path d=\"M-29 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M-11 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M8 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M25 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><rect x=\"-27\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-14\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-1\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"12\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.5\"/><rect x=\"25\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-27\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-14\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-1\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"12\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.5\"/><rect x=\"25\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-27\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-14\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-1\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"12\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.5\"/><rect x=\"25\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><path d=\"m23 31 22 -1 -1 -15Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><circle cx=\"15\" cy=\"5\" r=\"5.6\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"0.85\"/><path d=\"m-39 29 47 -2m-45 6 56 -3\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.7\" />"};
const subjects={"inbox":["box","note","pen"],"morning":["window","folio","plant"],"projection":["protractor","note","pen"],"batch":["tray","ruler","note"],"split":["folded","compass","ruler"],"objectives":["folio","calendar","pen"],"energy":["balance","plant","glass"],"protect":["dial","compass","plant"],"replan":["junction","dial","pen"],"focus":["glass","folio","lens"],"shutdown":["envelope","lamp","plant"],"review":["chart","slider","lens"],"exam":["calendar","metronome","folio"]};

const dayNames=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const dayLong=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const studies=[
 {name:'Prove continuity',path:'Real Analysis',mins:25},
 {name:'Read topology notes',path:'Topology',mins:25},
 {name:'Sketch a proof',path:'Topology',mins:50}
];
const studyWeek=[
 ["warmup",0,530,555,"Review continuity proofs","Real Analysis"],
 ["seminar",0,600,660,"Topology seminar","Topology"],
 ["lunch",0,720,765,"Lunch break","Personal"],
 ["analysis",0,900,950,"Solve analysis problems","Real Analysis"],
 ["recall",0,1020,1045,"Recall key definitions","Topology"],
 ["matrix",1,575,625,"Matrix factorization","Linear Algebra"],
 ["notes",1,690,730,"Read topology notes","Topology"],
 ["other",1,900,960,"Other commitment","Personal"],
 ["meeting",1,915,960,"Project meeting","Personal"],
 ["library",2,555,605,"Library study group","Real Analysis"],
 ["eigen",2,780,830,"Work on eigenvectors","Linear Algebra"],
 ["walk",2,960,990,"Walk with Mira","Personal"],
 ["problem",3,570,620,"Prove continuity","Real Analysis"],
 ["office",3,850,895,"Office hours","Topology"],
 ["draft",3,1020,1050,"Draft proof outline","Real Analysis"],
 ["map",4,585,635,"Sketch a proof","Topology"],
 ["set",4,810,860,"Problem set review","Linear Algebra"],
 ["coffee",5,660,700,"Coffee with Nia","Personal"],
 ["review",6,960,985,"Weekly recall","Real Analysis"]
].map(([id,day,from,to,name,path])=>({id,day,from,to,name,path,kind:path}));
const fixed=studyWeek.filter(e=>e.day===0);
const openings=[
 {name:'Early study',from:480,to:530,day:0},
 {name:'Before lunch',from:670,to:695,day:0},
 {name:'After analysis',from:970,to:1020,day:0}
];
const batchTasks=[['Read the definition',15],['Prove the first implication',25],['Check the boundary case',20],['Draft an alternative proof',30]];
const splitPlans=[
 {name:'Even pair',detail:'Two one-hour sessions',parts:[[1,780,60],[3,660,60]]},
 {name:'Short start',detail:'Set up Tuesday, finish Wednesday',parts:[[1,780,45],[2,615,75]]},
 {name:'Long first session',detail:'Do the longer proof first',parts:[[1,780,75],[3,660,45]]}
];
const focusDays=[0,2,3,4];
const energyTasks=[['Review theorem cards','Real Analysis',25,2],['Prove compactness','Topology',50,3],['File reading notes','Study admin',15,1]];
const reslots=[{name:'Finish today',day:0,from:970,to:1000},{name:'Resume tomorrow',day:1,from:750,to:780}];
const finishSteps=['State the hypothesis','Choose an ε–δ bound','Complete the proof'];
const outcomes=['Tomorrow','Inbox','Completed'];
const reviewRows=[['Prove continuity','Real Analysis',25,35],['Solve analysis problems','Real Analysis',50,45],['Read topology notes','Topology',25,25],['Sketch a proof','Topology',50,null]];
const examPlans=[
 {name:'Spaced practice',events:[['Set up the definitions',0,790,25],['Recall without notes',2,995,25],['Timed rehearsal',3,660,50]]},
 {name:'Late-week practice',events:[['Set up the definitions',3,540,25],['Recall without notes',3,735,25],['Timed rehearsal',4,510,50]]}
];

const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const span=(a,b)=>clock(a)+'–'+clock(b);
const minutes=m=>m<60?m+' min':(Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''));
const date=(d,full=false)=>(full?dayLong:dayNames)[d]+' '+(9+d)+' Nov';
const sum=arr=>arr.reduce((a,b)=>a+b,0);
const counted=(n,word)=>n+' '+word+(n===1?'':'s');
const mark=(text,tone='muted')=>'<span class="p10-mark p10-'+tone+'">'+esc(text)+'</span>';
const note=(text,tone='')=>'<p class="p10-note '+(tone?'p10-'+tone:'')+'">'+esc(text)+'</p>';
const eyebrow=text=>'<div class="p10-label">'+esc(text)+'</div>';
const h=(text,n=3)=>'<h'+n+' class="p10-title">'+esc(text)+'</h'+n+'>';
const small=t=>'<span class="p10-meta">'+esc(t)+'</span>';
const row=(lead,text,aside='',tone='')=>'<div class="p10-row '+tone+'"><div class="p10-lead">'+lead+'</div><div class="p10-grow">'+text+'</div><div class="p10-aside">'+aside+'</div></div>';
const label=(title,sub='')=>'<strong>'+esc(title)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'');
const stack=(...items)=>{const content=items.filter(Boolean);return content.length>1?'<div class="p10-stack">'+content.join('')+'</div>':content[0]||'';};
const actions=(...items)=>'<div class="p10-actions">'+items.filter(Boolean).join('')+'</div>';
const pair=(a,b)=>'<div class="p10-compare">'+a+b+'</div>';
const indicator=(val,max,tone='berry')=>'<div class="p10-meter p10-'+tone+'" aria-hidden="true"><i style="width:'+Math.max(0,Math.min(100,val/max*100)).toFixed(2)+'%"></i></div>';
const keyValue=(key,value)=>'<div class="p10-kv"><span>'+esc(key)+'</span><b>'+esc(value)+'</b></div>';
const stat=(value,title,sub='')=>'<div class="p10-stat"><strong>'+esc(value)+'</strong><span>'+esc(title)+'</span>'+(sub?small(sub):'')+'</div>';
function button(text,act,val='',kind='secondary',enabled=true,opts=''){
 return '<button class="lc-button is-'+kind+' p10-btn" type="button" data-p-action="'+act+'" data-p-value="'+esc(val)+'" '+(enabled?'':'disabled ') +opts+'>'+esc(text)+'</button>';
}
function table(headers,rows){
 return '<div class="p10-table-scroll"><table class="p10-table"><thead><tr>'+headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,j)=>(j===0?'<th scope="row">':'<td>')+c+(j===0?'</th>':'</td>')).join('')+'</tr>').join('')+'</tbody></table></div>';
}
function agenda(rows){
 return '<div class="p10-agenda">'+rows.map(r=>'<div class="p10-time-row p10-'+(r.tone||'fixed')+'"><span class="p10-time">'+esc(r.at)+'</span><span class="p10-spine"><i></i></span><div>'+label(r.title,r.detail||'')+(r.action?actions(r.action):'')+'</div></div>').join('')+'</div>';
}
function bands(parts,caption=''){
 const total=sum(parts.map(p=>p[1]))||1;
 return '<div class="p10-band" aria-hidden="true">'+parts.map((p,i)=>'<i class="p10-band-'+(i%5)+'" style="width:'+fnum(p[1]/total*100)+'%"></i>').join('')+'</div><div class="p10-legend">'+parts.map((p,i)=>'<span><i class="p10-band-'+i%5+'"></i>'+esc(p[0])+' · '+esc(minutes(p[1]))+'</span>').join('')+'</div>'+(caption?note(caption):'');
}
function fnum(n){return Number.isFinite(n)?n.toFixed(2):'0';}
function calendarLine(items,start=480,end=1050,foldLegend=false){
 const ticks=[start];
 for(let t=Math.ceil((start+1)/120)*120;t<end;t+=120)if(end-t>42)ticks.push(t);
 ticks.push(end);
 const position=t=>fnum((t-start)/(end-start)*100)+'%';
 const scale='<div class="p10-axis">'+ticks.map(t=>'<span style="left:'+position(t)+'">'+clock(t)+'</span>').join('')+'</div>';
 const track='<div class="p10-track">'+ticks.slice(1,-1).map(t=>'<i class="p10-axis-tick" style="left:'+position(t)+'" aria-hidden="true"></i>').join('')+items.map(e=>'<span class="p10-block p10-'+(e.tone||'fixed')+'" style="left:'+position(e.from)+';width:'+fnum((e.to-e.from)/(end-start)*100)+'%" title="'+esc(e.name+' · '+span(e.from,e.to))+'"></span>').join('')+'</div>';
 const legend='<div class="p10-legend">'+items.map(e=>'<span><i class="p10-dot p10-'+(e.tone||'fixed')+'"></i>'+esc(e.name)+' · '+esc(span(e.from,e.to))+'</span>').join('')+'</div>';
 return '<div class="p10-ruler">'+scale+track+(foldLegend?'<details class="p10-ruler-key"><summary>Intervals on the ruler <b>'+items.length+'</b></summary>'+legend+'</details>':legend)+'</div>';
}
function weekGrid(days,act,selected=-1){
 return '<div class="p10-week" role="group" aria-label="Week of 9 to 15 November" tabindex="0">'+days.map((d,i)=>{
  const tag=act?'button':'div';const attrs=act?' type="button" data-p-action="'+act+'" data-p-value="'+i+'" aria-pressed="'+(selected===i)+'"':'';
  return '<'+tag+attrs+' class="p10-day'+(selected===i?' is-picked':'')+(i>=5?' is-weekend':'')+'"><span>'+dayNames[i]+'</span><b>'+(9+i)+'</b><div>'+d+'</div></'+tag+'>';
 }).join('')+'</div>';
}
function steps(names,current){
 return '<ol class="p10-stage">'+names.map((n,i)=>'<li class="'+(i===current?'is-now':i<current?'is-done':'')+'"><span>'+(i<current?'✓':i+1)+'</span>'+esc(n)+'</li>').join('')+'</ol>';
}
function sessionPrompt(text,detail,top=''){
 return '<div class="p10-prompt">'+(top?eyebrow(top):'')+h(text,2)+note(detail)+'</div>';
}
function initial(id){
 return ({15:{task:0,opening:0,allocated:{}},16:{chosen:[0,1],step:0,first:0,saved:false},17:{slot:0,pinned:-1},18:{included:[0,1],reserved:false},19:{plan:0,saved:-1},20:{days:[30,60,0,30,30,0,0],day:2},21:{included:[],budget:8},22:{target:180,saved:0,locked:[]},23:{slot:0,saved:-1},24:{duration:25,left:1500,started:0,complete:false,checks:[]},25:{item:0,results:{},closed:false},26:{row:0,sort:'task',saved:{}},27:{plan:0,saved:-1}})[id];
}
function ensure(ctx,id){
 if(!ctx.state.p10)ctx.state.p10=initial(id);
 return ctx.state.p10;
}
function snapshot(a){return JSON.parse(JSON.stringify(a));}
function change(ctx,fn,text,undo=true){
 const state=ctx.state.p10,prev=snapshot(state);fn(state);ctx.redraw();
 if(text)ctx.notify(text,undo?()=>{ctx.state.p10=prev;ctx.redraw();}:undefined);
}
function toggle(items,k){return items.includes(k)?items.filter(n=>n!==k):items.concat(k);}
function art(k,v){
 const names=subjects[k], a=objects[names[0]],b=objects[names[1]],c=objects[names[2]];
 const g=(frag,x,y,s,rot)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+frag+'</g>';
 const shadow='<ellipse cx="163" cy="130" rx="97" ry="6" fill="#D9C4AD"/>';
 const disc='<circle cx="171" cy="62" r="45" fill="#F2DFC3"/>';
 const map=[
  ()=>shadow+disc+g(b,206,89,.82,9)+g(a,123,81,1.08,-9)+g(c,230,110,.57,-13),
  ()=>'<circle cx="124" cy="69" r="53" fill="#E7DCDB"/>'+shadow+g(c,91,96,.68,-23)+g(a,155,76,1.12,4)+g(b,228,101,.72,-5),
  ()=>'<rect x="76" y="19" width="167" height="111" fill="#F1E6D5" stroke="#C1A386"/><rect x="82" y="25" width="155" height="99" fill="none" stroke="#C1A386" stroke-width=".6"/>'+g(b,113,99,.71,-12)+g(c,217,55,.66,17)+g(a,163,75,.95,-4),
  ()=>shadow+'<path d="M55 116Q85 48 152 47T248 20" fill="none" stroke="#C4913A" stroke-dasharray="2 5"/>'+g(b,211,76,.88,7)+g(c,86,106,.56,15)+g(a,142,80,1.03,-12),
  ()=>'<circle cx="153" cy="75" r="61" fill="#F3E9D4" stroke="#C1A386"/><circle cx="153" cy="75" r="55" fill="none" stroke="#C1A386" stroke-width=".7"/>'+g(b,211,101,.64,-11)+g(a,151,76,1.01,0)+g(c,86,110,.51,12)
 ];
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="34 0 250 152" width="250" height="152" focusable="false" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+map[v]()+'</svg>';
}

function remainingNow(s){if(s.complete)return 0;if(!s.started)return s.left;return Math.max(0,s.left-Math.floor((Date.now()-s.started)/1000));}

function timeText(seconds){return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}

function scatter(s){
 const X=m=>28+m*3.15,Y=m=>200-m*2.93;
 const dots=reviewRows.map(([name,subject,planned,actual],i)=>{
  if(actual===null)return '';
  const value=esc(name+' · '+planned+' planned minutes, '+actual+' recorded minutes'),chosen=s.row===i;
  return '<g class="p10-plot-point" role="button" tabindex="0" data-p-action="review-row" data-p-value="'+i+'" aria-pressed="'+chosen+'" aria-label="'+value+'" transform="translate('+X(planned)+' '+Y(actual)+')"><title>'+value+'</title><circle r="12" fill="transparent"/><circle class="p10-visible-point" r="'+(chosen?7:5)+'" fill="'+(chosen?'var(--lc-accent)':'var(--lc-sage)')+'" stroke="var(--lc-surface)" stroke-width="2"/></g>';
 }).join('');
 return '<figure class="p10-scatter"><svg role="group" aria-label="Select a plotted task to compare its recorded and planned minutes" viewBox="0 0 246 220"><path d="M28 24V200H221" fill="none" stroke="var(--lc-muted)"/>'+[0,15,30,45,60].map(t=>'<g><path d="M28 '+Y(t)+'H217" fill="none" stroke="var(--lc-line)" stroke-dasharray="2 4"/><text x="20" y="'+(Y(t)+3)+'" text-anchor="end">'+t+'</text><text x="'+X(t)+'" y="215" text-anchor="middle">'+t+'</text></g>').join('')+'<path d="M28 200 217 24.2" fill="none" stroke="var(--lc-accent-ink)" stroke-dasharray="4 4"/>'+dots+'</svg><figcaption>Horizontal · planned minutes<br>Vertical · recorded minutes</figcaption></figure>';
}

/* Product-level headings, shared evidence marks, and task-specific calendar work surfaces. */
const productTitles={
 15:['Study inbox','Find a study opening','Inbox by subject','Plan a study task','Monday’s open time'],
 16:['Plan Monday','Monday planning sheet','Sketch the day','Monday study budget','Choose a first move'],
 17:['Preview a working session','Find a place for the proof','Review a calendar change','Today’s study playlist','Working-session record'],
 18:['Compactness workshop','Account for the hour','Build a study sequence','Workshop notebook','Fill the study hour'],
 19:['Divide the problem set','Place sessions across the week','Compare two study plans','Eigenvectors problem set','Choose a session pair'],
 20:['Allocate the study week','Weekly study account','Understand compactness','Balance study by day','Find the next study day'],
 21:['Monday effort budget','Energy through the day','Choose work by effort','Personal effort allowance','Study and recovery'],
 22:['Protect study time','Weekly focus rule','Focus reservations','Weekly focus target','Review the focus rule'],
 23:['Repair Monday’s plan','Choose a recovery window','Return to the proof','Review the recovery plan','Find 30 minutes'],
 24:['Focus on Real Analysis','Continuity problem sheet','Time left in this interval','At the reading stand','Study session record'],
 25:['Close Monday','Evening task ledger','Prepare Tuesday','Finish the day','Monday study log'],
 26:['Estimate and record','Study timing ledger','Review a study estimate','Calibrate study estimates','Weekly study review'],
 27:['Plan the practice week','Count back from Friday','Real Analysis exam','Compare study cadences','Route to the exam']
};
const productDescriptions={
 15:'Schedule work from Real Analysis and Topology around Monday’s commitments.',
 16:'Set a two-hour study allowance around the fixed 15:00 analysis session.',
 17:'Preview a 25-minute proof session, then pin it to the study calendar.',
 18:'Tue 10 Nov · 10:25–11:25 · Real Analysis · CP4 Compactness',
 19:'Reserve two hours for the Linear Algebra problem set before Thursday evening.',
 20:'Real Analysis · CP4 Compactness · 4 h weekly objective',
 21:'Compare self-rated effort with the available time in Monday’s plan.',
 22:'Reserve uninterrupted study sessions within the week of 9 November.',
 23:'A 15:20 check-in interrupted a 50-minute working session.',
 24:'Solve analysis problems · Real Analysis · 15:00–15:50 working session',
 25:'Give each unfinished study task a place before closing Monday.',
 26:'Week of 2–8 November · Real Analysis and Topology',
 27:'Real Analysis exam · Friday 13 November · 14:30–16:00'
};
function mastRender(id,k,v,dateLabel){
 const title=productTitles[id][v], sub=productDescriptions[id];
 return '<header class="p10-mast"><div class="p10-mast-copy">'+eyebrow(dateLabel)+'<h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div><div class="p10-mast-art" aria-hidden="true">'+art(k,v)+'</div></header>';
}
function bench(title,stamp,body,extra=''){
 return '<section class="p10-bench"><header class="p10-bench-head"><div>'+h(title)+'</div>'+ (stamp?'<span>'+esc(stamp)+'</span>':'')+'</header><div class="p10-bench-inner">'+body+'</div>'+extra+'</section>';
}
function moduleFoot(a,b=''){
 return '<footer class="p10-module-foot"><div>'+a+'</div>'+(b?'<div>'+b+'</div>':'')+'</footer>';
}
function plateSummary(key,value,detail=''){
 return '<div class="p10-summary-cell">'+eyebrow(key)+'<b>'+esc(value)+'</b>'+(detail?small(detail):'')+'</div>';
}
function summaryRow(items){return '<div class="p10-summary-row">'+items.map(x=>plateSummary(...x)).join('')+'</div>';}
function choiceTiles(items,act,active){
 return '<div class="p10-tiles">'+items.map((o,i)=>'<button type="button" class="p10-tile '+((o.value??i)===active?'is-picked':'')+'" data-p-action="'+act+'" data-p-value="'+(o.value??i)+'" aria-pressed="'+((o.value??i)===active)+'" '+(o.disabled?'disabled':'')+'>'+eyebrow(o.label)+'<b>'+esc(o.title)+'</b>'+small(o.detail)+(o.tail?'<span>'+esc(o.tail)+'</span>':'')+'</button>').join('')+'</div>';
}
function tagButtons(items,act,active){
 return '<div class="p10-pills">'+items.map((q,i)=>button(q,act,i,i===active?'primary':'secondary',true,'aria-pressed="'+(i===active)+'"')).join('')+'</div>';
}
function dateCard(d,t,m,type='Study'){
 return '<div class="p10-date-card"><div><span>'+dayNames[d]+'</span><b>'+(9+d)+'</b></div><section>'+eyebrow(type)+label(span(t,t+m),minutes(m)+' · November 2026')+'</section></div>';
}
function sourceInk(k){return '<span class="p10-stamp p10-stamp-'+k.toLowerCase().replace(/[^a-z]+/g,'-')+'" aria-hidden="true">'+({'Real Analysis':'ε','Topology':'τ','Linear Algebra':'λ','Study admin':'✧'}[k]||'∴')+'</span>';}
function inboxPairs(s){return studies.map((q,i)=>({q,i})).filter(o=>s.allocated[o.i]===undefined);}
function placements(s){
 return Object.entries(s.allocated).map(([task,record])=>{
  const i=Number(task),base=typeof record==='number'?record:record.base;
  const from=typeof record==='number'?openings[base].from:record.from;
  return {i,base,from,to:from+studies[i].mins,name:studies[i].name,tone:'study'};
 }).sort((a,b)=>a.from-b.from);
}
function availableGaps(s){
 const booked=placements(s),gaps=[];
 openings.forEach((base,baseIndex)=>{
  let cursor=base.from;
  function add(to){
   if(cursor>=to)return;
   gaps.push({base:baseIndex,key:baseIndex+openings.length*(cursor-base.from),name:base.name,from:cursor,to,tone:'ghost'});
  }
  for(const event of booked.filter(q=>q.base===baseIndex)){
   add(event.from);cursor=Math.max(cursor,event.to);
  }
  add(base.to);
 });
 return gaps;
}
function selectedGap(s){return availableGaps(s).find(g=>g.key===s.opening);}
function fitsTask(g,i){return !!g&&g.to-g.from>=studies[i].mins;}
function selectNextGap(s,i){
 const gaps=availableGaps(s),retained=gaps.find(g=>g.key===s.opening&&fitsTask(g,i));
 s.opening=(retained||gaps.find(g=>fitsTask(g,i))||gaps[0])?.key??-1;
}
function inboxFoot(s){
 const g=selectedGap(s),possible=fitsTask(g,s.task)&&s.allocated[s.task]===undefined;
 return moduleFoot(label(possible?span(g.from,g.from+studies[s.task].mins):'No suitable opening selected',possible?studies[s.task].name+' · Study calendar':'Choose a longer interval or release a placement.'),button('Place task','place','','primary',possible));
}
function placedTray(s){
 const list=placements(s);
 if(!list.length)return '';
 return '<details class="p10-disclosure"><summary>Scheduled from inbox <b>'+list.length+'</b></summary><div>'+list.map(p=>row(mark(clock(p.from),'berry'),label(p.name,span(p.from,p.to)+' · '+studies[p.i].path),button('Release','release-task',p.i,'quiet'))).join('')+'</div></details>';
}
function selectInboxTasks(s){
 return '<div class="p10-task-strip">'+inboxPairs(s).map(({q,i})=>'<button type="button" draggable="true" data-p-drag="'+i+'" data-p-action="task" data-p-value="'+i+'" class="p10-task-token '+(s.task===i?'is-picked':'')+'" aria-pressed="'+(s.task===i)+'">'+sourceInk(q.path)+'<span>'+label(q.name,q.path)+'</span><b data-p-grab title="Drag into an opening">'+q.mins+'m</b></button>').join('')+'</div>';
}
function fullDay(s){
 const ordered=fixed.map(o=>({...o,type:'fixed'})).concat(availableGaps(s).map(o=>({...o,type:'open'})),placements(s).map(o=>({...o,type:'study'}))).sort((a,b)=>a.from-b.from);
 return '<div class="p10-day-register">'+ordered.map(o=>{
  if(o.type==='fixed')return '<div class="p10-day-entry p10-entry-fixed"><time>'+clock(o.from)+'</time><i></i><div>'+label(o.name,o.kind+' · '+span(o.from,o.to))+'</div>'+mark('Fixed')+'</div>';
  if(o.type==='study')return '<div class="p10-day-entry p10-entry-study"><time>'+clock(o.from)+'</time><i></i><div>'+label(o.name,span(o.from,o.to)+' · '+studies[o.i].path)+'</div>'+button('Release','release-task',o.i,'quiet')+'</div>';
  if(s.allocated[s.task]!==undefined)return '<div class="p10-day-entry p10-entry-open"><time>'+clock(o.from)+'</time><i></i><span>'+label('Still available',span(o.from,o.to))+'</span><b>'+minutes(o.to-o.from)+'</b></div>';
  const fit=fitsTask(o,s.task);
  return '<button type="button" data-p-drop="'+o.key+'" data-p-action="opening" data-p-value="'+o.key+'" class="p10-day-entry p10-entry-open '+(s.opening===o.key?'is-picked':'')+(fit?'':' p10-short-opening')+'" aria-pressed="'+(s.opening===o.key)+'"><time>'+clock(o.from)+'</time><i></i><span>'+label(o.name,span(o.from,o.to))+'</span><b>'+minutes(o.to-o.from)+'</b></button>';
 }).join('')+'</div>';
}
function refInbox(ctx,s){
 const v=ctx.v,task=studies[s.task],gaps=availableGaps(s),o=selectedGap(s)||gaps[0],pending=inboxPairs(s),booked=placements(s);
 if(!pending.length)return bench('All three tasks placed','Monday 9 Nov',fullDay(s));
 if(v===0){
  const linked=task.path==='Topology'?'compact':'continuity',material=resourceNotes[linked];
  return '<section class="p10-dock"><aside class="p10-dock-tray"><header>'+eyebrow('Study inbox')+h(pending.length+' unscheduled')+'</header>'+selectInboxTasks(s)+'<div class="p10-dock-source">'+eyebrow('Selected source')+'<figure>'+mathPlate(linked)+'</figure>'+label(material.title,task.path)+actions(button(material.action,'resource',linked,'secondary'))+'</div></aside><div class="p10-dock-canvas"><header>'+h('Monday schedule')+small('08:00–17:30 · Asia/Kolkata')+'</header>'+inboxFoot(s)+fullDay(s)+'</div></section>'+placedTray(s);
 }
 if(v===1){
  const fit=pending.filter(({i})=>fitsTask(o,i));
  const opts=gaps.map(g=>({value:g.key,label:date(0),title:clock(g.from),detail:g.name,tail:minutes(g.to-g.from)+' open'}));
  return stack(bench('Choose an opening','Monday availability',choiceTiles(opts,'opening-first',o?.key)),bench('Tasks that fit',fit.length+' available',fit.map(({q,i})=>'<div class="p10-fit-row">'+sourceInk(q.path)+'<div>'+label(q.name,q.path)+'</div><b>'+minutes(q.mins)+'</b>'+button('Place at '+clock(o.from),'place-pair',i+','+o.key,'primary')+'</div>').join('')||note('All remaining tasks exceed this interval. Choose a longer opening.')),placedTray(s));
 }
 if(v===2){
  const group=path=>{
   const rows=studies.map((q,i)=>({q,i})).filter(x=>x.q.path===path).map(({q,i})=>{const placement=booked.find(b=>b.i===i);return [label(q.name),esc(minutes(q.mins)),placement?mark(span(placement.from,placement.to),'sage'):mark('Inbox'),placement?button('Release','release-task',i,'quiet'):button('Choose time','pick-slot',i,'secondary')];});
   return '<div class="p10-source-group"><header>'+sourceInk(path)+h(path)+'<span>'+rows.length+' '+(rows.length===1?'task':'tasks')+'</span></header>'+table(['Study task','Estimate','Placement','Action'],rows)+'</div>';
  };
  return stack(bench('Task register','2 study paths',group('Real Analysis')+group('Topology')),bench('Fixed commitments','Monday, 9 November',calendarLine(fixed)),placedTray(s));
 }
 if(v===3){
  const next=pending[(pending.findIndex(x=>x.i===s.task)+1)%pending.length];
  const opts=gaps.map(g=>'<div class="p10-fit-row"><time>'+clock(g.from)+'</time><div>'+label(g.name,span(g.from,g.to))+'</div>'+button('Place here','place-pair',s.task+','+g.key,g.key===s.opening?'primary':'secondary',fitsTask(g,s.task))+'</div>').join('');
  return stack(bench(task.name,counted(pending.length,'task')+' in inbox',summaryRow([['Study path',task.path],['Working estimate',minutes(task.mins)],['Destination','Study calendar']])+opts,moduleFoot(small('Choose a working session for this task.'),button('Next task','task',next.i,'quiet',pending.length>1))),placedTray(s));
 }
 const blocks=fixed.concat(gaps,booked).sort((a,b)=>a.from-b.from);
 return stack(bench('Time available today','Monday · 08:00–17:30',calendarLine(blocks,480,1050,ctx.device==='phone')+selectInboxTasks(s)+choiceTiles(gaps.map(g=>({value:g.key,label:g.name,title:span(g.from,g.to),detail:minutes(g.to-g.from)+' opening',disabled:!fitsTask(g,s.task)})),'opening',s.opening),inboxFoot(s)),placedTray(s));
}
function pickRow(q,selected,act,value,meta='',tag=''){
 return '<button type="button" class="p10-pick-row '+(selected?'is-picked':'')+'" data-p-action="'+act+'" data-p-value="'+value+'" aria-pressed="'+selected+'"><span class="p10-choice">'+(selected?'✓':'')+'</span><span>'+label(q.name,meta||q.path)+'</span><b>'+esc(tag||minutes(q.mins))+'</b></button>';
}
function dayStudy(s){
 const candidates=s.chosen.map((i,j)=>({name:studies[i].name,path:studies[i].path,from:[480,660,960][j],mins:studies[i].mins,tone:'ghost'}));
 return candidates.concat([{name:'Solve analysis problems',path:'Real Analysis',from:900,mins:50,tone:'study'}]).sort((a,b)=>a.from-b.from);
}
function refMorning(ctx,s){
 const v=ctx.v,total=50+sum(s.chosen.map(i=>studies[i].mins)),left=120-total;
 const opts=()=>studies.map((q,i)=>pickRow(q,s.chosen.includes(i),'morning-toggle',i,q.path)).join('');
 const balance=()=>summaryRow([['Allowance','2 h'],['Study planned',minutes(total)],['Remaining',left<0?minutes(-left)+' over':minutes(left)]]);
 const save=()=>button(s.saved?'Plan saved':'Save daily plan','save-morning','','primary',!s.saved&&left>=0);
 const allowance=()=>'<div class="p10-budget-strip"><div class="p10-budget-rule"><b style="flex:50" class="p10-band-0"></b>'+s.chosen.map((i,j)=>'<b style="flex:'+studies[i].mins+'" class="p10-band-'+(j+1)+'"></b>').join('')+(left>0?'<b style="flex:'+left+'" class="p10-open-band"></b>':'')+'</div><div class="p10-scale"><span>0 min</span><span>'+Math.max(120,total)+' min</span></div></div>';
 const timeline=()=>agenda(dayStudy(s).map(q=>({at:clock(q.from),title:q.name,detail:span(q.from,q.from+q.mins)+' · '+q.path,tone:q.tone})));
 if(v===0){
  const stages=['Choose study','Check capacity','Review plan'];
  let stage;
  if(s.step===0)stage=bench('Which tasks belong in today’s plan?',s.chosen.length+' selected',opts(),moduleFoot(label(minutes(total)+' planned','Includes the fixed 15:00 session.'),button('Check capacity','morning-step',1,'primary')));
  if(s.step===1)stage=bench('Does the work fit?',left<0?'Over allowance':'Within allowance',balance()+allowance()+note(left<0?'Remove at least '+minutes(-left)+' to stay inside the allowance.':'The remaining time can stay open.'),moduleFoot(button('Back to tasks','morning-step',0,'quiet'),button('Review plan','morning-step',2,'primary',left>=0)));
  if(s.step===2)stage=bench('Working sequence','Mon 9 Nov',timeline(),moduleFoot(button('Review capacity','morning-step',1,'quiet'),save()));
  return stack(steps(stages,s.step),stage);
 }
 if(v===1)return '<section class="p10-worksheet"><div>'+eyebrow('Task selection')+h('Study work')+opts()+(ctx.device==='phone'?moduleFoot(label(minutes(total)+' planned',left<0?minutes(-left)+' over allowance':minutes(left)+' still open'),save()):'')+'</div><aside>'+eyebrow('Daily allowance')+stat(minutes(Math.abs(left)),left<0?'over budget':'still open')+allowance()+keyValue('Fixed study','50 min')+keyValue('Chosen work',minutes(total-50))+(ctx.device==='phone'?'':actions(save()))+'</aside></section>';
 if(v===2){
  const commit=moduleFoot(label(minutes(total)+' planned','Fixed session included.'),save());
  const ruler=calendarLine(dayStudy(s).map(q=>({...q,to:q.from+q.mins})),480,1050);
  if(ctx.device==='phone')return stack(bench('Study timeline','Monday working hours',commit+timeline()),bench('Include in the sequence','2 h limit',opts()));
  return stack(bench('Study timeline','Monday working hours',ruler+timeline()),bench('Include in the sequence','2 h limit',opts(),commit));
 }
 if(v===3)return bench('Study time account','Monday, 9 November',balance()+allowance()+(ctx.device==='phone'?actions(save()):'')+table(['Entry','Cost','Include'],[[label('Solve analysis problems','15:00–15:50 · fixed'),esc('50 min'),mark('Committed','sage')],...studies.map((q,i)=>[label(q.name,q.path),esc(minutes(q.mins)),button(s.chosen.includes(i)?'Remove':'Add','morning-toggle',i,s.chosen.includes(i)?'secondary':'quiet')])]),moduleFoot(label(left<0?minutes(-left)+' over allowance':minutes(left)+' unassigned','2 h total available.'),ctx.device==='phone'?'':save()));
 const first=studies[s.first];
 return stack(bench('First study outcome',first.path,choiceTiles(studies.map(q=>({label:q.path,title:q.name,detail:minutes(q.mins)+' session'})),'first',s.first),moduleFoot(label('Start with '+first.name,minutes(first.mins)+' before the next task.'),save())),bench('Included in Monday’s plan','First task and supporting work',studies.map((q,i)=>i===s.first?row(mark('First','berry'),label(q.name,q.path),esc(minutes(q.mins))):pickRow(q,s.chosen.includes(i),'morning-toggle',i,q.path)).join('')+balance()));
}
function refProjection(ctx,s){
 const v=ctx.v,o=openings[s.slot],placed=s.pinned>=0,committed=s.pinned===s.slot;
 const pin=()=>button(committed?'Unpin session':placed?'Move pinned session':'Pin 25-minute session','pin','','primary');
 const selected=()=>date(0)+' · '+span(o.from,o.from+25);
 const opts=()=>choiceTiles(openings.map(g=>({label:g.name,title:clock(g.from),detail:span(g.from,g.from+25),tail:minutes(g.to-g.from-25)+' left in opening'})),'project-slot',s.slot);
 const existing=placed?fixed.concat([{name:'Pinned · Prove continuity',from:openings[s.pinned].from,to:openings[s.pinned].from+25,tone:'study'}]).sort((a,b)=>a.from-b.from):fixed;
 const lanes=()=>'<div class="p10-lane-stack"><div>'+eyebrow(placed?'Calendar with pinned work':'Fixed calendar')+calendarLine(existing,480,1050)+'</div><div>'+eyebrow(committed?'Pinned work':'Proposed work')+calendarLine([{name:'Prove continuity',from:o.from,to:o.from+25,tone:committed?'study':'ghost'}],480,1050)+'</div></div>';
 if(v===0)return stack(bench('Monday time layers','08:00–17:30',lanes(),moduleFoot(label(selected(),committed?'Pinned on Study':'Provisional · visible only here'),pin())),bench('Move the projection','Working session options',opts()));
 if(v===1)return bench('Candidate working sessions','25 min · Prove continuity',openings.map((g,i)=>'<div class="p10-placement-row"><div>'+dateCard(0,g.from,25,g.name)+'</div><span>'+small(['Ends before the 08:50 review','Ends before lunch','Starts after the 15:50 study finish'][i])+'</span>'+button(i===s.slot?'Selected':'Preview','project-slot',i,i===s.slot?'primary':'secondary')+'</div>').join(''),moduleFoot(label('Prove continuity',selected()),pin()));
 if(v===2)return stack(bench('Change to the study calendar','One working session',pair('<div class="p10-proof-pane">'+eyebrow('Current calendar')+h(placed?span(openings[s.pinned].from,openings[s.pinned].from+25):'No reservation')+note(placed?'Pinned study session':'The task is still in the study list.')+'</div>','<div class="p10-proof-pane p10-proof-new">'+eyebrow('Proposed calendar')+h(span(o.from,o.from+25))+note('Prove continuity · Real Analysis')+'</div>'),moduleFoot(label(committed?'Current and proposed match':'Ready to pin',selected()),pin())),bench('Preview a different time','Monday openings',opts()));
 if(v===3){
  const position=s.playlistOrder||0,first=position?'Read topology notes':'Prove continuity',second=position?'Prove continuity':'Read topology notes',start=position?505:480,isPinned=s.playlistPin===start;
  return bench('Morning study queue','08:00–08:50',agenda([{at:'08:00',title:first,detail:'08:00–08:25 · 25 min',tone:first==='Prove continuity'?'ghost':'study'},{at:'08:25',title:second,detail:'08:25–08:50 · 25 min',tone:second==='Prove continuity'?'ghost':'study'},{at:'08:50',title:'Review continuity proofs',detail:'08:50–09:15 · Real Analysis'}])+actions(button(position?'Move proof earlier':'Move proof later','playlist-order','','secondary')),moduleFoot(label('Prove continuity',span(start,start+25)+' · '+(isPinned?'Pinned working session':'Projected from queue order')),button(isPinned?'Unpin proof':'Pin this projection','playlist-pin',start,'primary')));
 }
 const select='<label class="p10-select"><span>Working time</span><select data-p-field="project-slot">'+openings.map((g,i)=>'<option value="'+i+'" '+(i===s.slot?'selected':'')+'>'+g.name+' · '+span(g.from,g.from+25)+'</option>').join('')+'</select></label>';
 const neighbors=[{before:'08:00 · study day opens',after:'08:50 · Review continuity proofs'},{before:'11:00 · Topology seminar ends',after:'12:00 · Lunch break'},{before:'15:50 · Analysis session ends',after:'17:00 · Recall key definitions'}][s.slot];
 const taskRecord='<div>'+eyebrow('Task record')+h('Real Analysis',2)+note('CP4 Compactness · 25-minute working estimate')+select+'</div>';
 const context='<div>'+eyebrow('Calendar context')+keyValue('Before',neighbors.before)+keyValue('After',neighbors.after)+keyValue('Destination','Study calendar')+keyValue('Visibility',committed?'Pinned reservation':'Preview only')+'</div>';
 const action=moduleFoot(label(selected(),'Prove continuity'),pin());
 return bench('Prove continuity','Working-session details','<div class="p10-record-card">'+taskRecord+(ctx.device==='phone'?action:'')+context+'</div>',ctx.device==='phone'?'':action);
}
function refBatch(ctx,s){
 const v=ctx.v,spent=sum(s.included.map(i=>batchTasks[i][1])),left=60-spent;
 const reserve=()=>button(s.reserved?'Hour reserved':s.savedBatch?'Update reservation':'Reserve hour','batch-save','','primary',!s.reserved&&left>=0&&s.included.length>0);
 const stateLabel=left<0?minutes(-left)+' over':minutes(left)+' free';
 const tasks=()=>batchTasks.map(([name,m],i)=>pickRow({name,mins:m},s.included.includes(i),'batch-item',i,'CP4 Compactness')).join('');
 const parts=s.included.map(i=>batchTasks[i]).concat(left>0?[['Unallocated',left]]:[]);
 function sequence(){
  let t=625;return s.included.map((ix,pos)=>{const [name,m]=batchTasks[ix],start=t;t+=m;return '<div class="p10-placement-row"><time>'+clock(start)+'</time><div>'+label(name,span(start,t)+' · '+minutes(m))+'</div>'+actions(button('Earlier','batch-earlier',ix,'quiet',pos>0),button('Later','batch-later',ix,'quiet',pos<s.included.length-1))+'</div>';}).join('');
 }
 if(v===0)return '<section class="p10-workshop">'+eyebrow('Tue 10 Nov · 10:25–11:25')+'<div class="p10-workshop-caption">'+h('Tasks inside the hour')+mark(stateLabel,left<0?'berry':'sage')+'</div>'+bands(parts)+tasks()+moduleFoot(label(counted(s.included.length,'task')+' in one reservation',minutes(spent)+' of work inside the 60-minute block.'),reserve())+'</section>';
 if(v===1)return bench('Reservation account','60-minute envelope',summaryRow([['Study window','60 min'],['Task estimates',minutes(spent)],['Balance',stateLabel]])+table(['Task','Estimated cost','Reservation'],batchTasks.map(([n,m],i)=>[esc(n),esc(minutes(m)),button(s.included.includes(i)?'Remove':'Include','batch-item',i,'secondary')])) ,moduleFoot(label('Tue 10:25–11:25','Study calendar · Real Analysis'),reserve()));
 if(v===2)return stack(bench('Sequence inside the hour','Starts Tuesday at 10:25',bands(parts)+sequence(),moduleFoot(label(stateLabel,minutes(spent)+' in selected order.'),reserve())),bench('Task pool','Add or remove a step',tasks()));
 if(v===3)return '<section class="p10-folio"><div class="p10-folio-binding" aria-hidden="true"></div><header>'+eyebrow('Real Analysis / notebook')+h('Compactness workshop',2)+note('Prepare a proof that a closed interval is compact.')+(ctx.device==='phone'?moduleFoot(label(stateLabel,minutes(spent)+' of task work'),reserve()):'')+'</header><div class="p10-folio-page">'+eyebrow('Working steps')+tasks()+'</div><aside>'+eyebrow('Source notes')+h('CP4 · Compactness')+note('Use the open-cover definition. Check the finite subcover argument against the boundary case.')+keyValue('Study window','Tue 10:25–11:25')+keyValue('Free time',stateLabel)+(ctx.device==='phone'?'':actions(reserve()))+'</aside></section>';
 const available=[...batchTasks.keys()].filter(i=>!s.included.includes(i)).sort((a,b)=>Math.abs(left-batchTasks[a][1])-Math.abs(left-batchTasks[b][1]));
 return stack(bench('Fill the remaining '+minutes(Math.max(0,left)),'One-hour workshop',available.length?available.map(i=>'<div class="p10-fit-row">'+sourceInk('Real Analysis')+'<div>'+label(batchTasks[i][0],batchTasks[i][1]>left?minutes(batchTasks[i][1]-left)+' beyond the free time':'Fits the remaining time')+'</div><b>'+minutes(batchTasks[i][1])+'</b>'+button('Add','batch-item',i,'secondary')+'</div>').join(''):note('All available tasks are selected.'),moduleFoot(label(stateLabel,counted(s.included.length,'task')+' selected'),reserve())),bench('Currently in the hour','Adjust the selection',s.included.map(i=>row(mark(minutes(batchTasks[i][1]),'berry'),label(batchTasks[i][0]),button('Remove','batch-item',i,'quiet'))).join('')||note('The workshop has no tasks yet.')));
}
function sessionCards(q){
 return '<div class="p10-session-pair">'+q.parts.map(([d,t,m],i)=>'<div>'+eyebrow('Working session '+(i+1))+dateCard(d,t,m,'Linear Algebra')+'</div>').join('')+'</div>';
}
function customSplitPreview(first){
 const second=120-first;
 return sessionCards({parts:[[1,780,first],[2,615,second]]})+bands([['Tuesday',first],['Wednesday',second]]);
}
function refSplit(ctx,s){
 const v=ctx.v,p=splitPlans[s.plan],saved=s.saved===s.plan;
 const save=()=>button(saved?'Sessions reserved':s.saved>=0?'Update session pair':'Reserve both sessions','split-save','','primary',!saved);
 const choices=()=>tagButtons(splitPlans.map(q=>q.name),'split-choice',s.plan);
 if(v===0)return bench('Work on eigenvectors','120 min total',choices()+sessionCards(p)+bands(p.parts.map((x,i)=>['Session '+(i+1),x[2]])),moduleFoot(label('One task across two sessions',p.detail),save()));
 if(v===1)return stack(bench('November 9–15','Linear Algebra',weekGrid(dayNames.map((_,d)=>{const a=p.parts.find(x=>x[0]===d);return a?mark(clock(a[1]),'berry')+small(minutes(a[2])):small('—');}))+sessionCards(p)),bench('Choose a distribution','2 h total',choices(),moduleFoot(label(p.name,p.detail),save())));
 if(v===2)return bench('Work on eigenvectors','120 min in each plan',pair(...splitPlans.slice(0,2).map((q,i)=>'<div class="p10-proposal '+(s.plan===i?'is-picked':'')+'">'+eyebrow('Plan '+String.fromCharCode(65+i))+h(q.name)+note(q.detail)+q.parts.map(([d,t,m])=>dateCard(d,t,m,'Working session')).join('')+button(s.plan===i?'Selected':'Choose plan','split-choice',i,s.plan===i?'primary':'secondary')+'</div>')),moduleFoot(label(p.name,'Reserve the pair together.'),save()));
 if(v===3)return stack(bench('Eigenvectors problem set','Linear Algebra',summaryRow([['Total effort','2 h'],['Sessions','2'],['Due','Thu 12 Nov']])+bands(p.parts.map((x,i)=>['Session '+(i+1),x[2]]))+table(['Date','Start and finish','Task share'],p.parts.map(([d,t,m])=>[esc(date(d,true)),esc(span(t,t+m)),esc(Number((m/120*100).toFixed(1))+'%')])),moduleFoot(label('Working plan',p.detail),save())),bench('Study distribution','Adjust working sessions',choices()));
 const first=s.customMins??60,customSaved=s.savedCustom===first;
 return bench('Set the first session length','120 minutes to allocate','<label class="p10-slider"><span><b>Tuesday session</b><strong data-p-split-length>'+minutes(first)+'</strong></span><input type="range" min="30" max="90" step="15" value="'+first+'" data-p-field="split-custom" aria-label="Tuesday study duration" aria-valuetext="'+minutes(first)+' Tuesday, '+minutes(120-first)+' Wednesday"><span><small>30 min</small><small>90 min</small></span></label><div data-p-split-pair>'+customSplitPreview(first)+'</div>',moduleFoot(label('Two sessions · 2 h total','Moving the divider changes both sessions.'),button(customSaved?'Session pair reserved':s.savedCustom!=null?'Update session pair':'Reserve this pair','split-custom-save','','primary',!customSaved)));
}
function refObjectives(ctx,s){
 const v=ctx.v,total=sum(s.days),left=240-total,d=s.day,history=s.log||[];
 const action=()=>actions(button('Add 30 min','objective-add',d,'primary',left>=30),button('Remove 30 min','objective-remove',d,'secondary',s.days[d]>=30));
 const chart=(interact=false)=>'<div class="p10-week-bars">'+s.days.map((m,i)=>'<button type="button" data-p-action="objective-day" data-p-value="'+i+'" class="'+(i===d?'is-picked':'')+'" aria-pressed="'+(i===d)+'"><span>'+esc(minutes(m))+'</span><div><i style="height:'+fnum(m/Math.max(90,...s.days)*100)+'%"></i></div><b>'+dayNames[i]+' '+(9+i)+'</b></button>').join('')+'</div>';
 const balance=()=>summaryRow([['Weekly target','4 h'],['Allocated',minutes(total)],['Available',minutes(left)]]);
 const daySelect=()=>'<label class="p10-select"><span>Working day</span><select data-p-field="objective-day">'+dayNames.map((_,i)=>'<option '+(i===d?'selected':'')+' value="'+i+'">'+date(i,true)+'</option>').join('')+'</select></label>';
 const foot=()=>moduleFoot(label(date(d,true),minutes(s.days[d])+' allocated to CP4.'),action());
 if(v===0)return bench('Study week',minutes(left)+' remaining',chart()+balance(),foot());
 if(v===1)return stack(bench('Weekly study account','CP4 Compactness',balance()+daySelect(),foot()),bench('Allocation activity','Mon 9 Nov',history.length?table(['Change','Day','Weekly balance'],history.slice(-4).reverse().map(x=>[esc(x.delta>0?'+30 min':'−30 min'),esc(dayNames[x.day]),esc(minutes(x.left))])):table(['Day','Allocated','Share of target'],s.days.map((m,i)=>[esc(date(i)),esc(minutes(m)),esc(Number((m/240*100).toFixed(1))+'%')]))));
 if(v===2)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Weekly objective · Real Analysis')+h('Open covers and finite subcovers',2)+note('Connect open covers, finite subcovers and the compact interval proof.')+'</header><div class="p10-folio-page">'+h('Allocate practice time')+chart()+foot()+'</div><aside>'+eyebrow('Checkpoint CP4')+h('Four-hour objective')+indicator(total,240,'sage')+keyValue('Allocated',minutes(total))+keyValue('Still open',minutes(left))+note('Use the selected day to add or release a half-hour study block.')+'</aside></section>';
 if(v===3)return bench('Study weight by day','Tap a row to adjust','<div class="p10-weight-list">'+s.days.map((m,i)=>'<button class="p10-weight '+(i===d?'is-picked':'')+'" data-p-action="objective-day" data-p-value="'+i+'" aria-pressed="'+(i===d)+'"><strong>'+date(i)+'</strong><span><i style="width:'+fnum(m/Math.max(90,...s.days)*100)+'%"></i></span><b>'+minutes(m)+'</b></button>').join('')+'</div>',foot());
 const rank=[...s.days.keys()].sort((a,b)=>s.days[a]-s.days[b]||a-b);
 return bench('Lowest allocations first',minutes(left)+' unallocated',balance()+table(['Day','Allocation','Add study'],rank.map(i=>[esc(date(i,true)),esc(minutes(s.days[i])),button('Add 30 min','objective-add',i,'secondary',left>=30)])),moduleFoot(label('Weekly target','Real Analysis · CP4 Compactness'),mark(minutes(total)+' / 4 h','berry')));
}
function effortDots(n,max=5){
 return '<span class="p10-effort-dots" aria-label="'+n+' effort points">'+Array.from({length:max},(_,i)=>'<i class="'+(i<n?'is-full':'')+'"></i>').join('')+'</span>';
}
function energyState(s){
 const total=4+sum(s.included.map(i=>energyTasks[i][3]));
 return {total,left:s.budget-total,status:total>s.budget?(total-s.budget)+' pts over':(s.budget-total)+' pts available'};
}
function budgetSelector(s){
 return '<label class="p10-select"><span>Today’s effort allowance</span><select data-p-field="energy-budget">'+[6,8,10].map(n=>'<option '+(n===s.budget?'selected':'')+' value="'+n+'">'+n+' self-rated effort points</option>').join('')+'</select></label>';
}
const breakWindows=[{from:780,to:795,name:'After lunch'},{from:1005,to:1020,name:'Before evening recall'}];
const energyStarts=[810,960,1045];
function breakConflict(s,window,extra){
 const g=breakWindows[window];if(!g)return undefined;
 return (extra===undefined?s.included:[extra]).find(i=>energyStarts[i]<g.to&&energyStarts[i]+energyTasks[i][2]>g.from);
}
function refEnergy(ctx,s){
 const v=ctx.v,{total,left,status}=energyState(s);
 const selected=()=>energyTasks.map(([n,path,m,pts],i)=>'<div class="p10-effort-entry"><div>'+label(n,path+' · '+minutes(m))+'</div>'+effortDots(pts,3)+'<b>'+pts+' pt</b>'+button(s.included.includes(i)?'Remove':v===4&&s.savedBreak!=null&&breakConflict(s,s.savedBreak,i)!==undefined?'Overlaps break':'Add','energy-item',i,s.included.includes(i)?'secondary':'quiet',v!==4||s.savedBreak==null||s.included.includes(i)||breakConflict(s,s.savedBreak,i)===undefined)+'</div>').join('');
 const ratings={warmup:1,analysis:3,lunch:0};
 const list=fixed.map(event=>({at:event.from,title:event.name,path:event.path,mins:event.to-event.from,pts:ratings[event.id]??null})).concat(s.included.map(i=>({at:energyStarts[i],title:energyTasks[i][0],path:energyTasks[i][1],mins:energyTasks[i][2],pts:energyTasks[i][3]}))).sort((a,b)=>a.at-b.at);
 const meter=()=>'<div class="p10-point-strip" aria-label="'+total+' of '+s.budget+' effort points">'+Array.from({length:Math.max(s.budget,total)},(_,i)=>'<i class="'+(i<total?'is-spent ':'')+(i>=s.budget?'is-over':'')+'"></i>').join('')+'</div>';
 const counts=()=>summaryRow([['Existing work','4 pts'],['Added work',(total-4)+' pts'],['Allowance',s.budget+' pts']]);
 if(v===0)return stack(bench('Effort account',status,counts()+meter()+selected()),bench('Personal allowance','Monday 9 Nov',budgetSelector(s)));
 if(v===1)return bench('Effort through Monday',status,'<div class="p10-energy-flow">'+list.map(q=>'<div><time>'+clock(q.at)+'</time><span>'+label(q.title,minutes(q.mins)+' · '+q.path)+'</span>'+ (q.pts===null?mark('Unrated'):q.pts?effortDots(q.pts,3):mark('Break','sage'))+'<b>'+(q.pts===null?'—':counted(q.pts,'pt'))+'</b></div>').join('')+'</div>'+meter()+selected(),moduleFoot(label(status,total+' of '+s.budget+' points on rated work. Unrated events stay on the calendar.')));
 if(v===2)return bench('Optional study work',status,'<div class="p10-study-cards">'+energyTasks.map(([n,path,m,pts],i)=>'<article class="'+(s.included.includes(i)?'is-picked':'')+'">'+sourceInk(path)+eyebrow(path)+h(n)+keyValue('Time',minutes(m))+keyValue('Effort',counted(pts,'point'))+effortDots(pts,3)+actions(button(s.included.includes(i)?'Remove task':'Add to day','energy-item',i,s.included.includes(i)?'secondary':'primary'))+'</article>').join('')+'</div>',moduleFoot(label(total+' / '+s.budget+' points',left<0?'The plan exceeds your selected allowance.':'Current plan fits your selected allowance.')));
 if(v===3){
  const pct=Math.min(100,total/s.budget*100);
  const ring='<div class="p10-dial"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="55" fill="none" stroke="var(--lc-line)" stroke-width="9"/><circle cx="66" cy="66" r="55" fill="none" stroke="var(--lc-accent)" stroke-width="9" pathLength="100" stroke-dasharray="'+pct+' 100" transform="rotate(-90 66 66)"/></svg><div><b>'+total+'</b><span>of '+s.budget+' pts</span></div></div>';
  return stack(bench('Monday allowance',status,'<div class="p10-instrument">'+ring+'<div>'+h(status)+note('The two rated study tasks use 4 points. Add work below to preview its cost.')+budgetSelector(s)+'</div></div>'),bench('Study workload',counted(s.included.length,'optional task')+' selected',selected()));
 }
 const candidate=s.breakWindow??0,g=breakWindows[candidate],conflict=breakConflict(s,candidate),reserved=s.savedBreak===candidate;
 const projected=list.concat([{at:g.from,title:reserved?'Protected break':'Proposed break',path:'Personal time',mins:15,pts:0}]).sort((a,b)=>a.at-b.at);
 const slots=choiceTiles(breakWindows.map((q,i)=>({label:q.name,title:span(q.from,q.to),detail:breakConflict(s,i)===undefined?'15 min · clear':'Overlaps '+energyTasks[breakConflict(s,i)][0]})),'break-window',candidate);
 const ruler=calendarLine(projected.map(q=>({from:q.at,to:q.at+q.mins,name:q.title,tone:q.pts===null?'fixed':q.pts?'study':q.title==='Proposed break'?'ghost':'open'})),480,1080,ctx.device==='phone');
 return stack(bench('Reserve a recovery break','Personal calendar',ruler+slots,moduleFoot(label(conflict!==undefined?'Conflicts with '+energyTasks[conflict][0]:reserved?'Break reserved':span(g.from,g.to),'15 minutes of personal time · no effort points.'),button(reserved?'Release break':s.savedBreak!=null?'Move break':'Reserve break','break-save','','primary',reserved||conflict===undefined))),bench('Study workload',status,selected()+meter()));
}
function focusOccurrences(target,length=60,locked=[]){
 const slots=locked.map(key=>{
  const [d,t]=key.split('-').map(Number);return {d,t,m:length};
 });
 for(let pass=0;slots.length<target/length;pass++){
  const before=slots.length;
  for(const d of focusDays){
   if(slots.length>=target/length)break;
   if(slots.filter(x=>x.d===d).length>pass)continue;
   const busy=studyWeek.filter(e=>e.day===d).map(e=>[e.from,e.to]).concat(slots.filter(x=>x.d===d).map(x=>[x.t,x.t+x.m]));
   for(let t=600;t+length<=750;t+=5){
    if(busy.every(([from,to])=>t+length<=from||t>=to)){slots.push({d,t,m:length});break;}
   }
  }
  if(slots.length===before&&pass>slots.length)break;
 }
 return slots.sort((a,b)=>a.d-b.d||a.t-b.t);
}
function rulePreview(s){
 const length=s.sessionLength||60,savedLength=s.savedLength||60;
 const incompatible=s.locked.length>0&&(length!==savedLength||s.locked.length*savedLength>s.target);
 return {length,savedLength,incompatible,slots:focusOccurrences(s.target,length,incompatible?[]:s.locked)};
}
function refProtect(ctx,s){
 const v=ctx.v,preview=rulePreview(s),m=preview.length,savedM=preview.savedLength,pred=preview.slots,old=focusOccurrences(s.saved,savedM,s.locked);
 const reserved=sum(pred.map(x=>x.m)),canApply=!preview.incompatible&&reserved===s.target;
 const active=s.saved===s.target&&m===savedM;
 const targetChoices=()=>tagButtons([120,180,240].map(x=>minutes(x)),'protect-choice-index',[120,180,240].indexOf(s.target));
 const lengthChoices=()=>tagButtons(['30 minutes','60 minutes'],'protect-length-index',m===30?0:1);
 const apply=()=>button(active?'Release rule':s.saved?'Update focus rule':'Apply focus rule','protect-rule','','primary',active||canApply);
 const footprint=(rows)=>weekGrid(dayNames.map((_,d)=>{const xs=rows.filter(x=>x.d===d);return xs.length?xs.map(x=>mark(clock(x.t),'berry')).join(''):small('—');}));
 const occRows=()=>table(['Occurrence','Time','Duration','Protection'],pred.map(x=>{const key=x.d+'-'+x.t;return [esc(date(x.d,true)),esc(span(x.t,x.t+x.m)),esc(minutes(x.m)),active?button(s.locked.includes(key)?'Unlock':'Lock','protect-occurrence',key,s.locked.includes(key)?'primary':'secondary'):mark('Preview','berry')];}));
 const editFields=()=>'<div class="p10-rule-fields"><div>'+eyebrow('Weekly target')+targetChoices()+'</div><div>'+eyebrow('Session length')+lengthChoices()+'</div></div>';
 const impact=()=>label(preview.incompatible?'Unlock sessions to change this rule':pred.length+' '+(active?'protected':'proposed')+' focus reservations',preview.incompatible?'The new duration or target conflicts with an existing lock.':minutes(reserved)+' across '+new Set(pred.map(x=>x.d)).size+' days · scheduled around your calendar.');
 const locks=()=>s.locked.length&&!active?'<div class="p10-lock-summary">'+eyebrow('Locked sessions on the applied rule')+actions(...s.locked.map(key=>{const [d,t]=key.split('-').map(Number);return button('Unlock '+dayNames[d]+' '+clock(t),'protect-occurrence',key,'secondary');}))+'</div>':'';
 const receipt=()=>active?'<div class="p10-rule-receipt"><b aria-hidden="true">✓</b><span>'+label('Rule applied to 9–15 November',pred.length+' study reservations · '+minutes(reserved)+' protected · existing commitments kept.')+'</span></div>':locks();
 const finish=()=>moduleFoot(impact(),apply())+receipt();
 if(v===0)return stack(bench('Proposed weekly footprint',active?'Applied rule':'Preview',footprint(pred)+editFields(),finish()),bench('Reservations','9–15 November',occRows()));
 if(v===1)return bench('Set a recurring focus rule','Study calendar','<div class="p10-rule-sentence"><span>Protect</span><strong>'+minutes(s.target)+'</strong><span>each week in</span><strong>'+m+' min</strong><span>sessions.</span></div>'+editFields()+summaryRow([['Allowed window','10:00–12:30'],['First proposal',dayNames[pred[0].d]+' '+clock(pred[0].t)],['Eligible days','Mon, Wed, Thu, Fri']]),finish());
 if(v===2)return stack(bench('Individual focus sessions',active?'Applied rule':'Preview',occRows(),moduleFoot(label(active?'Choose individual sessions to lock':'Apply the rule to lock a specific occurrence',minutes(s.target)+' weekly target.'),apply())+receipt()),bench('Adjust the rule','Weekly settings',editFields()));
 if(v===3)return bench('Weekly study target','9–15 November','<div class="p10-goal-total"><b>'+minutes(s.target)+'</b><span>proposed protected time</span></div>'+bands(pred.map(x=>[dayNames[x.d]+' '+clock(x.t),x.m]))+editFields()+footprint(pred),finish());
 const repr=xs=>xs.length?xs.map(x=>date(x.d)+' · '+span(x.t,x.t+x.m)):['No protected sessions'];
 return bench('Rule impact','Review before applying',pair('<div class="p10-proof-pane">'+eyebrow('Applied rule')+h(minutes(s.saved))+repr(old).map(q=>note(q)).join('')+'</div>','<div class="p10-proof-pane p10-proof-new">'+eyebrow('Proposed rule')+h(minutes(s.target))+repr(pred).map(q=>note(q)).join('')+'</div>')+editFields(),finish());
}
function refReplan(ctx,s){
 const v=ctx.v,o=reslots[s.slot],saved=s.saved===s.slot;
 const apply=()=>button(saved?'Recovery saved':'Save recovery plan','replan-save','','primary',!saved);
 const opts=()=>choiceTiles(reslots.map(q=>({label:date(q.day),title:span(q.from,q.to),detail:q.name,tail:'30 min'})),'replan-slot',s.slot);
 const timeline=()=>agenda([{at:'15:00',title:'Solve analysis problems',detail:'15:00–15:20 · completed study',tone:'study'},{at:'15:20',title:'Project check-in',detail:'15:20–15:50 · meeting',tone:'busy'},{at:dayNames[o.day],title:'Resume the proof',detail:date(o.day)+' · '+span(o.from,o.to),tone:saved?'study':'ghost'}]);
 const finish=()=>moduleFoot(label(date(o.day)+' · '+span(o.from,o.to),saved?'Saved working session':'Proposed recovery session'),apply());
 if(v===0){
  const timelineBody=bands([['Study completed',20],['Time interrupted',30]])+timeline();
  if(ctx.device==='phone')return stack(bench('Interrupted working session','Mon 9 Nov · 15:00–15:50',timelineBody,finish()),bench('Replace the remaining 30 minutes','Recovery windows',opts()));
  return stack(bench('Interrupted working session','Mon 9 Nov · 15:00–15:50',timelineBody),bench('Replace the remaining 30 minutes','Recovery windows',opts(),finish()));
 }
 if(v===1)return bench('Two recovery plans','30 minutes remaining',pair(...reslots.map((q,i)=>'<div class="p10-proposal '+(s.slot===i?'is-picked':'')+'">'+eyebrow(date(q.day,true))+h(q.name)+dateCard(q.day,q.from,30,'Resume study')+keyValue('Recovered duration','30 min')+keyValue('Complete proof by',dayNames[q.day]+' '+clock(q.to))+actions(button(s.slot===i?'Selected':'Choose this plan','replan-slot',i,s.slot===i?'primary':'secondary'))+'</div>')),finish());
 if(v===2)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Real Analysis · work in progress')+h('Resume at the endpoint',2)+note('Twenty minutes of the scheduled proof session are recorded.')+'</header><div class="p10-folio-page"><label class="p10-textarea"><span>Resume note</span><textarea data-p-field="resume-note" maxlength="1200" rows="3">'+esc(s.resumeNote??'I established the bound. Check it at the endpoint before writing the conclusion.')+'</textarea></label>'+opts()+finish()+'</div><aside>'+eyebrow('Study record')+keyValue('Original session','50 min')+keyValue('Completed','20 min')+keyValue('Remaining','30 min')+'</aside></section>';
 if(v===3)return bench('Working-session changes','2 affected entries',table(['Record','Current','Recovery plan'],[[label('Initial study block','Real Analysis'),esc('Mon 15:00–15:50'),esc('Mon 15:00–15:20')],[label('Resume the proof','Same task'),esc('Unscheduled'),esc(dayNames[o.day]+' '+span(o.from,o.to))]])+opts(),finish());
 return bench('Open half-hour windows','Monday and Tuesday',reslots.map((q,i)=>'<div class="p10-placement-row"><div>'+dateCard(q.day,q.from,30,q.name)+'</div><span>'+label(i?'After Tuesday’s topology reading':'After the analysis block',i?'12:30–13:00 · before afternoon commitments':'20 min since the meeting ended')+'</span>'+button(s.saved===i?'Saved':'Use this opening','recover-direct',i,s.saved===i?'secondary':'primary',s.saved!==i)+'</div>').join(''),moduleFoot(label('Work retained','20 study minutes remain in Monday’s log.'),mark('30 min to recover','berry')));
}
function timerParts(s){
 const left=remainingNow(s),done=s.complete||left===0;
 const elapsed=done?(s.completedSeconds??s.timerLog?.at(-1)?.at??s.duration*60):s.duration*60-left;
 const paused=!done&&!s.started&&Boolean(s.timerLog?.length);
 return {left,elapsed,done,paused,status:done?'Interval complete':s.started?'In progress':paused?'Paused':'Ready'};
}
function refFocus(ctx,s){
 const v=ctx.v,{left,elapsed,done,paused,status}=timerParts(s);
 const timer=()=>'<div class="p10-clock" data-p-clock aria-label="Time remaining">'+timeText(left)+'</div>'+(done?small(timeText(elapsed)+' recorded'):'');
 const control=()=>actions(button(done?'Start next '+(s.nextDuration||s.duration)+' min':s.started?'Pause':paused?'Resume focus':'Start focus','timer-main','','primary'),button('Finish interval','timer-finish','','secondary',!done&&Boolean(s.started||paused)));
 const lengths=()=>actions(...[25,50].map(m=>button(m+' min','timer-duration',m,m===(s.nextDuration||s.duration)?'primary':'secondary',done||(!s.started&&!paused))));
 const check=()=>finishSteps.map((name,i)=>pickRow({name,mins:0},s.checks.includes(i),'timer-check',i,['State the condition at a point.','Choose a bound for the input.','Verify the inequality.'][i],s.checks.includes(i)?'Done':'Step '+(i+1))).join('');
 const next=finishSteps.find((_,i)=>!s.checks.includes(i))||'All proof steps checked';
 const ref=()=>summaryRow([['Study path','Real Analysis'],['Checkpoint','CP4'],['Working block','15:00–15:50']]);
 const elapsedPct=fnum(elapsed/(s.duration*60)*100);
 if(v===0){
  const dial='<div class="p10-focus-dial"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="94" fill="none" stroke="var(--lc-line)" stroke-width="1"/><circle cx="110" cy="110" r="91" fill="none" stroke="var(--lc-line)" stroke-width="7"/><circle data-p-clock-arc cx="110" cy="110" r="91" fill="none" stroke="var(--lc-accent)" pathLength="100" stroke-dasharray="'+elapsedPct+' 100" stroke-width="7" transform="rotate(-90 110 110)"/>'+Array.from({length:60},(_,i)=>'<path d="M110 18v'+(i%5===0?6:2.5)+'" transform="rotate('+i*6+' 110 110)" stroke="var(--lc-muted)" stroke-width="'+(i%5===0?1.4:.6)+'"/>').join('')+'</svg><div>'+eyebrow(status)+timer()+(done?'':small('minutes remaining'))+'</div></div>';
  return '<section class="p10-focus-table"><div>'+dial+control()+'</div><aside>'+eyebrow('Current working session')+h('Solve analysis problems',2)+note('Next step · '+next)+lengths()+keyValue('Scheduled finish','15:50')+'</aside></section>';
 }
 if(v===1)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Real Analysis · continuity')+h('A proof from the definition',2)+note('Show that f(x) = 3x + 2 is continuous at any real point a.')+'</header><div class="p10-folio-page">'+h('Working steps')+check()+'</div><aside>'+eyebrow(status)+timer()+control()+'</aside></section>';
 if(v===2)return bench('The working interval',status,'<div class="p10-timer-ribbon-head">'+timer()+control()+'</div><div class="p10-session-ruler"><span data-p-progress style="width:'+elapsedPct+'%"></span></div><div class="p10-scale"><span>Start</span><span>'+Math.round(s.duration/2)+' min</span><span>'+s.duration+' min</span></div>'+ref()+note('The focus timer tracks this interval. The 50-minute calendar reservation remains in place.'),moduleFoot(label(next,'Current proof step'),lengths()));
 if(v===3)return '<section class="p10-reading p10-reader-focus">'+eyebrow('Working note · continuity proof')+h(next,2)+'<p class="p10-math">|f(x) − f(a)| = 3|x − a|</p>'+note('For ε > 0, choose δ = ε / 3. Use the identity above to finish the implication.')+'<div class="p10-inline-clock">'+timer()+control()+'</div></section>'+bench('Proof steps',s.checks.length+' of 3 complete',check());
 const log=s.timerLog||[];
 return stack(bench('Live session',status,'<div class="p10-timer-ribbon-head">'+timer()+control()+'</div>'+ref()),bench('Session log',s.checks.length+' proof steps checked',log.length?table(['Action','Elapsed time'],log.slice(-5).reverse().map(q=>[esc(q.what),esc(timeText(q.at))])):note('Start the interval to record its first entry.')),bench('Working steps','Real Analysis',check()));
}
function refShutdown(ctx,s){
 const v=ctx.v,done=Object.keys(s.results).length,left=3-done,t=studies[s.item];
 const counts=()=>summaryRow([['For Tuesday',counted(Object.values(s.results).filter(x=>x==='Tomorrow').length,'task')],['In the inbox',counted(Object.values(s.results).filter(x=>x==='Inbox').length,'task')],['Completed',counted(Object.values(s.results).filter(x=>x==='Completed').length,'task')]]);
 const close=()=>button(s.closed?'Monday closed':'Close Monday','close-day','','primary',done===3&&!s.closed);
 const reset=()=>button('Review decisions','reopen-day','','secondary');
 const dispositionBtns=()=>actions(...outcomes.map((out,j)=>button(['Move to Tuesday','Return to inbox','Mark completed'][j],'disposition',out,j===0?'primary':'secondary',s.results[s.item]!==out)));
 const records=(revisit=false)=>table(['Study task','Disposition',revisit?'Action':'Estimate'],studies.map((q,i)=>[label(q.name,q.path),mark(s.results[i]||'Open',s.results[i]==='Completed'?'sage':'muted'),revisit?button('Revisit','revisit-disposition',i,'quiet',true,'aria-label="Revisit '+esc(q.name)+'"'):esc(minutes(q.mins))]));
 const routeSelect=i=>'<label class="p10-select p10-inline-select"><span class="lc-sr">Disposition for '+esc(studies[i].name)+'</span><select data-p-field="close-select-'+i+'"><option value="" '+(!s.results[i]?'selected':'')+'>Choose a destination</option>'+outcomes.map(q=>'<option '+(s.results[i]===q?'selected':'')+' value="'+q+'">'+q+'</option>').join('')+'</select></label>';
 const taskPicks=()=>'<div class="p10-pills">'+studies.map((q,i)=>button(q.name,'close-item',i,s.item===i?'primary':'secondary',true,'aria-pressed="'+(s.item===i)+'"')).join('')+'</div>';
 if(s.closed)return bench('Monday is closed','Daily shutdown complete',counts()+records()+(s.eveningNote?'<div class="p10-evening-record">'+eyebrow('Evening note')+note(s.eveningNote)+'</div>':''),moduleFoot(label('Next study day','Tuesday 10 November'),reset()));
 if(v===0)return stack(bench(t.name,'Unfinished study · '+t.path,summaryRow([['Estimate',minutes(t.mins)],['Source',t.path],['Current decision',s.results[s.item]||'Open']])+dispositionBtns(),moduleFoot(label(done+' of 3 reviewed',left?counted(left,'task')+' '+(left===1?'needs':'need')+' a destination.':'Every task has a disposition.'),close())),bench('Choose another task','Monday list',taskPicks()));
 if(v===1)return bench('Unfinished task register','Monday closeout',table(['Task','Estimate','Disposition'],studies.map((q,i)=>[label(q.name,q.path),esc(minutes(q.mins)),routeSelect(i)]))+counts(),moduleFoot(label(done+' of 3 resolved','Choose a destination for every task.'),close()));
 if(v===2){
  const ts=studies.map((q,i)=>({q,i})).filter(x=>s.results[x.i]==='Tomorrow');
  return stack(bench('Tuesday’s incoming study','Tue 10 Nov',ts.length?ts.map(({q})=>row(sourceInk(q.path),label(q.name,'Unscheduled · '+q.path),esc(minutes(q.mins)))).join(''):'<div class="p10-empty-slot">'+h('No study carried forward yet')+note('Tasks moved to Tuesday appear here, ready for a working session.')+'</div>'),bench('Route work from Monday',done+' of 3 reviewed',studies.map((q,i)=>'<div class="p10-placement-row"><div>'+label(q.name,q.path)+'</div><div>'+small(minutes(q.mins))+'</div>'+routeSelect(i)+'</div>').join(''),moduleFoot(label('Carryover time',minutes(sum(ts.map(x=>x.q.mins)))),close())));
 }
 if(v===3)return stack(steps(['Review work','Route tasks','Close Monday'],left===3?0:left?1:2),bench(left?t.name:'All three tasks resolved',left?'Working through Monday':'Ready to close',left?sessionPrompt('Where should this task go?',t.path+' · '+minutes(t.mins))+dispositionBtns():counts()+records(true),moduleFoot(label(done+' of 3 reviewed',left?'The next unresolved task appears after a decision.':'Review the record or finish the day.'),close())));
 return stack(bench('Evening study record','Mon 9 Nov',(left?'':moduleFoot(label('All three decisions recorded','Monday is ready to close.'),close()))+records()+'<label class="p10-textarea"><span>Evening note</span><textarea rows="2" maxlength="1200" data-p-field="evening-note">'+esc(s.eveningNote||'')+'</textarea></label>'),bench(left?'Review a remaining task':'Revisit a task',left+' unresolved',taskPicks()+dispositionBtns(),moduleFoot(label(t.name,t.path),left?close():'')));
}
function refReview(ctx,s){
 const v=ctx.v,r=reviewRows[s.row];
 const delta=q=>q[3]===null?'Untracked':q[3]===q[2]?'On estimate':(q[3]>q[2]?'+':'')+(q[3]-q[2])+' min';
 const save=(i=s.row)=>button(s.saved[i]?'Estimate saved':reviewRows[i][3]===null?'No recorded time':'Use '+reviewRows[i][3]+' min next time','review-save-row',i,'primary',reviewRows[i][3]!==null&&!s.saved[i]);
 const picks=()=>'<div class="p10-pills">'+reviewRows.map((q,i)=>button(q[0],'review-row',i,i===s.row?'primary':'secondary',true,'aria-pressed="'+(i===s.row)+'"')).join('')+'</div>';
 const info=()=>summaryRow([['Planned',minutes(r[2])],['Recorded',r[3]===null?'Unknown':minutes(r[3])],['Difference',delta(r)]]);
 const order=[0,1,2,3].sort((a,b)=>s.sort==='variance'?(reviewRows[b][3]===null?-1:Math.abs(reviewRows[b][3]-reviewRows[b][2]))-(reviewRows[a][3]===null?-1:Math.abs(reviewRows[a][3]-reviewRows[a][2])):s.sort==='estimate'?reviewRows[b][2]-reviewRows[a][2]:a-b);
 const ledger=()=>table(['Task','Planned','Recorded','Difference'],order.map(i=>{const q=reviewRows[i];return [button(q[0],'review-row',i,s.row===i?'secondary':'quiet'),esc(minutes(q[2])),esc(q[3]===null?'Unknown':minutes(q[3])),mark(delta(q),q[3]===null?'muted':'berry')];}));
 const compare='<div class="p10-paired">'+reviewRows.map((q,i)=>'<button class="p10-pair-row '+(s.row===i?'is-picked':'')+'" data-p-action="review-row" data-p-value="'+i+'" aria-pressed="'+(s.row===i)+'"><span>'+label(q[0],q[1])+'</span><span class="p10-double"><i style="width:'+q[2]/60*100+'%" class="p10-band-0"></i>'+(q[3]===null?'<small>Untracked</small>':'<i class="p10-band-1" style="width:'+q[3]/60*100+'%"></i>')+'</span><b>'+q[2]+' / '+(q[3]??'—')+' min</b></button>').join('')+'</div>';
 const footer=()=>moduleFoot(label(r[0],r[3]===null?'No actual duration available.':'Current estimate '+r[2]+' min · recorded '+r[3]+' min.'),save());
 if(v===0)return bench('Recorded study against estimate','3 of 4 tasks tracked','<div class="p10-legend"><span><i class="p10-band-0"></i>Planned</span><span><i class="p10-band-1"></i>Recorded</span></div>'+compare+summaryRow([['Tracked tasks','3 / 4'],['Planned (tracked)','1 h 40 min'],['Recorded time','1 h 45 min']]),footer());
 if(v===1)return bench('Time records','2–8 November',actions(...[['task','Task order'],['variance','Largest difference'],['estimate','Longest estimate']].map(([k,n])=>button(n,'review-sort',k,k===s.sort?'primary':'secondary',true,'aria-pressed="'+(k===s.sort)+'"')))+ledger()+note('Sketch a proof remains outside the matched-time totals because it has no recorded duration.'),footer());
 if(v===2)return stack(bench(r[0],r[1],info()+'<div class="p10-spotlight">'+(r[3]===null?note('Add a time record before adjusting this estimate.'):h(r[3]===r[2]?'The estimate matched':minutes(Math.abs(r[3]-r[2]))+' '+(r[3]>r[2]?'longer':'shorter')+' than planned',2))+'</div>',footer()),bench('Inspect another task','4 study records',picks()));
 if(v===3)return stack(bench('Planned minutes × recorded minutes','3 paired observations','<div class="p10-plot-grid">'+scatter(s)+'<div>'+h(r[0])+info()+note(r[3]===null?'This task has no plotted point.':r[3]>r[2]?'Above the diagonal · longer than estimated.':r[3]<r[2]?'Below the diagonal · shorter than estimated.':'On the diagonal · estimate matched.')+actions(save())+'</div></div>'),bench('Study records','Choose a point by task',picks()));
 const observations=reviewRows.map((q,i)=>'<button type="button" class="p10-journal-entry '+(s.row===i?'is-picked':'')+'" data-p-action="review-row" data-p-value="'+i+'" aria-pressed="'+(s.row===i)+'"><span>'+label(q[0],q[1])+'</span><span>'+label(delta(q),q[3]===null?minutes(q[2])+' planned':q[2]+' planned · '+q[3]+' recorded')+'</span></button>').join('');
 const memo='<label class="p10-textarea"><span>Review note</span><textarea data-p-field="review-note" maxlength="1200" rows="2" placeholder="What affected this week’s estimates?">'+esc(s.reviewNote||'')+'</textarea></label>';
 const selectedObservation='<aside>'+eyebrow('Selected observation')+h(r[0])+info()+actions(save())+'</aside>',evidence='<div class="p10-folio-page">'+eyebrow('Study observations')+observations+memo+'</div>';
 return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('2–8 November / review')+h('A longer proof, a shorter problem set',2)+note('Across three paired records, study took five minutes more than estimated.')+'</header>'+(ctx.device==='phone'?selectedObservation+evidence:evidence+selectedObservation)+'</section>';
}
function refExam(ctx,s){
 const v=ctx.v,p=examPlans[s.plan],saved=s.saved===s.plan;
 const apply=()=>button(saved?'Cadence saved':'Save study cadence','exam-save','','primary',!saved);
 const pick=()=>tagButtons(examPlans.map(q=>q.name),'exam-plan',s.plan);
 const track=q=>weekGrid(dayNames.map((_,d)=>q.events.filter(a=>a[1]===d).map(a=>mark(minutes(a[3]),'sage')+small(clock(a[2]))).join('')+(d===4?mark('Exam 14:30','berry'):'')));
 const events=(rev=false)=>{let ep=p.events.map(([n,d,t,m],i)=>({name:n,d,t,m,i})).concat([{name:'Real Analysis exam',d:4,t:870,m:90,i:3}]);return rev?ep.reverse():ep;};
 const log=()=>table(['Session','Date','Working time'],events().map(q=>[esc(q.name),esc(date(q.d)),esc(span(q.t,q.t+q.m))]));
 const foot=()=>moduleFoot(label(p.name,'Three sessions · 100 min of preparation.'),apply());
 if(v===0)return stack(bench('9–15 November','Practice calendar',track(p)+pick(),foot()),bench('Study sequence','Before the Friday exam',log()));
 if(v===1)return bench('Count back from the exam','Friday 13 Nov, 14:30',agenda(events(true).map(q=>({at:dayNames[q.d],title:q.name,detail:date(q.d)+' · '+span(q.t,q.t+q.m),tone:q.i===3?'busy':'study'})))+pick(),foot());
 if(v===2)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Course notebook · Real Analysis')+h('The compactness checkpoint',2)+note('Prepare the open-cover definition and the proof for a closed interval.')+'</header><div class="p10-folio-page">'+h('Study appointments')+log()+pick()+foot()+'</div><aside>'+eyebrow('Exam record')+keyValue('Date','Fri 13 Nov')+keyValue('Time','14:30–16:00')+keyValue('Study path','Real Analysis')+note('Each rehearsal points back to CP4 Compactness.')+'</aside></section>';
 if(v===3)return bench('Two practice patterns','100 min each',pair(...examPlans.map((q,i)=>'<div class="p10-proposal '+(s.plan===i?'is-picked':'')+'">'+eyebrow('Pattern '+String.fromCharCode(65+i))+h(q.name)+track(q)+actions(button(s.plan===i?'Selected':'Choose pattern','exam-plan',i,s.plan===i?'primary':'secondary'))+'</div>')),foot());
 const selected=s.examStep??0,q=events()[selected],guides=['Write the compactness definition and name one example.','Reconstruct the finite-subcover argument without notes.','Complete a timed proof, then check the two weakest steps.','Bring the completed rehearsal and review the exam instructions.'];
 return stack(bench('Practice route','4 milestones','<div class="p10-route">'+events().map((x,i)=>'<button class="'+(selected===i?'is-picked':'')+'" data-p-action="exam-step" data-p-value="'+i+'" aria-pressed="'+(selected===i)+'"><i>'+String(i+1).padStart(2,'0')+'</i><b>'+esc(x.name)+'</b><small>'+esc(date(x.d)+' · '+clock(x.t))+'</small></button>').join('')+'</div>'+sessionPrompt(q.name,guides[selected],date(q.d)+' · '+span(q.t,q.t+q.m))),bench('Apply the study sequence','Exam remains fixed',pick(),foot()));
}
const resourceNotes={
 continuity:{label:'Problem sheet',title:'Continuity from the definition',summary:'For f(x) = 3x + 2, choose a bound for |x − a| that keeps |f(x) − f(a)| below ε.',action:'Open problem',lines:[['Study path','Real Analysis'],['Given','f(x) = 3x + 2, a ∈ ℝ, ε > 0'],['Find','A δ > 0 such that |x − a| < δ implies |f(x) − f(a)| < ε.'],['Working hint','Use |f(x) − f(a)| = 3|x − a|. Try δ = ε / 3.']]},
 vectors:{label:'Problem set',title:'Directions preserved by a linear map',summary:'Use A = diag(2, 1) to compare the effect on the two coordinate directions across your working sessions.',action:'Open problem set',lines:[['Study path','Linear Algebra'],['Matrix','A = diag(2, 1)'],['First session','Apply A to e₁ and e₂. Sketch the images on a pair of axes.'],['Second session','Solve Av = λv and compare the eigenvectors with the two sketches.']]},
 compact:{label:'Checkpoint CP4',title:'Find a finite subcover of the interval',summary:'Use the three marked open intervals to cover [0, 1], then explain what the finite-subcover condition requires for an arbitrary open cover.',action:'Open checkpoint',lines:[['Study path','Real Analysis'],['Closed interval','[0, 1]'],['Example cover','U₁ = (−0.10, 0.43), U₂ = (0.30, 0.78), U₃ = (0.68, 1.10)'],['Checkpoint','Describe a finite subcover in the example. State the universal quantifier in the definition of compactness.']]}
};
function mathPlate(k){
 const common='<rect x=".75" y=".75" width="211.5" height="103.5" rx="8" fill="var(--lc-surface)" stroke="var(--lc-line)"/>';
 const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-family="Georgia,serif" font-size="9" fill="var(--lc-muted)">'+s+'</text>';
 let marks='';
 if(k==='vectors'){
  marks='<g stroke="var(--lc-line)" stroke-width=".7">'+Array.from({length:10},(_,i)=>'<path d="M'+(17+i*20)+' 12v80"/>').join('')+Array.from({length:5},(_,i)=>'<path d="M12 '+(13+i*18)+'h188"/>').join('')+'</g><g stroke="var(--lc-muted)" fill="none"><path d="M15 72h181M54 89V13"/></g><path d="M54 72h116m-7 -4 8 4 -8 4" stroke="var(--lc-accent)" stroke-width="3" fill="none"/><path d="M54 72V28m-4 7 4 -8 4 8" stroke="var(--lc-sage)" stroke-width="3" fill="none"/><path d="M54 78h59m-5-3 6 3 -6 3" stroke="var(--lc-gold)" stroke-width="1.8" fill="none"/>'+txt(127,66,'Ae₁ = 2e₁')+txt(62,30,'Ae₂ = e₂')+txt(93,90,'e₁');
 }else if(k==='compact'){
  marks='<path d="M14 80H201" stroke="var(--lc-muted)"/><path d="M33 74v12m145-12v12" stroke="var(--lc-ink)" stroke-width="1.6"/>';
  for(const [i,x1,x2,y,c] of [[1,18,95,28,'--lc-accent'],[2,77,146,43,'--lc-sage'],[3,132,193,58,'--lc-gold']]){
   marks+='<path d="M'+x1+' '+y+'H'+x2+'" stroke="var('+c+')" stroke-width="4"/><g fill="var(--lc-surface)" stroke="var('+c+')" stroke-width="1.8"><circle cx="'+x1+'" cy="'+y+'" r="3.4"/><circle cx="'+x2+'" cy="'+y+'" r="3.4"/></g>'+txt((x1+x2)/2-3,y-7,'U'+['₀','₁','₂','₃'][i]);
  }
  marks+=txt(31,96,'0')+txt(176,96,'1');
 }else{
  marks='<rect x="79" y="32" width="55" height="40" fill="var(--lc-soft)"/><path d="M12 81h188M46 95V10" stroke="var(--lc-muted)"/><path d="M79 80V32m55 48V32M47 32h89M47 72h89" stroke="var(--lc-accent)" stroke-dasharray="3 3" fill="none"/><path d="M52 92 153 19" fill="none" stroke="var(--lc-sage)" stroke-width="2.6"/><circle cx="106" cy="53" r="3.5" fill="var(--lc-accent)"/>'+txt(101,93,'a')+txt(74,93,'a−δ')+txt(130,93,'a+δ')+txt(13,34,'f(a)+ε')+txt(13,75,'f(a)−ε')+txt(151,19,'f(x)');
 }
 return '<svg viewBox="0 0 213 105" width="213" height="105" aria-hidden="true" focusable="false">'+common+marks+'</svg>';
}
function resourceBody(k){
 const r=resourceNotes[k];
 return '<div class="p10-resource"><figure>'+mathPlate(k)+'</figure><div>'+eyebrow(r.label)+h(r.title)+note(r.summary)+'</div>'+button(r.action,'resource',k,'secondary')+'</div>';
}
function currentContext(id,v,s,device){
 let title='',content='';
 if(id===15&&v===3){const k=studies[s.task].path==='Topology'?'compact':'continuity';title='Linked study material';content=resourceBody(k);}
 if((id===17&&(v===3||v===4))||(id===24&&(v===0||v===1))){title='Linked problem sheet';content=resourceBody('continuity');}
 if(id===19&&(v===0||v===2||v===4)){title='Linked problem set';content=resourceBody('vectors');}
 if(id===20&&(v===0||v===4)){title='Linked checkpoint';content=resourceBody('compact');}
 if(id===16&&(v===0||v===1)){
  title='Key commitments on Monday';
  content='<div class="p10-context-strip">'+fixed.filter(q=>['seminar','lunch','analysis'].includes(q.id)).map((q,i)=>'<div><span class="p10-context-glyph p10-color-'+i+'" aria-hidden="true">'+['◷','☀','ε'][i]+'</span><span>'+label(q.name,span(q.from,q.to)+' · '+q.kind)+'</span></div>').join('')+'</div>';
 }
 if(id===23&&v===4){
  title='Resume note';
  content='<div class="p10-context-note"><div>'+eyebrow('Real Analysis · unfinished proof')+h('Return to the endpoint')+note(s.resumeNote??'I established the bound. Check it at the endpoint before writing the conclusion.')+'</div>'+button('Edit note','edit-resume','','secondary')+'</div>';
 }
 if(id===25&&(v===0||v===3)&&!s.closed){
  title='Tuesday’s commitments';
  content='<div class="p10-context-strip"><div><span class="p10-context-glyph p10-color-0">10</span><span>'+label('Other commitment','15:00–16:00 · Personal')+'</span></div><div><span class="p10-context-glyph p10-color-1">10</span><span>'+label('Project meeting','15:15–16:00 · Personal')+'</span></div><div>'+label('45 min overlap','Carried tasks enter Tuesday without a fixed time.')+'</div></div>';
 }
 if(id===26&&v===4){
  title='Time record coverage';
  content='<div class="p10-context-strip"><div>'+label('3 paired records','100 min planned · 105 min recorded')+'</div><div>'+label('1 missing record','Sketch a proof · 50 min planned')+'</div><div>'+button('Inspect missing record','review-row',3,'secondary')+'</div></div>';
 }
 if(!content)return '';
 if(device==='phone')return '<details class="p10-context-fold"><summary>'+esc(title)+'</summary>'+content+'</details>';
 return '<section class="p10-context-block"><h2>'+esc(title)+'</h2>'+content+'</section>';
}

function placeTask(ctx,task,key){
 const current=ctx.state.p10,gap=availableGaps(current).find(g=>g.key===key);
 if(!studies[task]||!gap||current.allocated[task]!==undefined)return;
 if(!fitsTask(gap,task)){ctx.notify('This task needs a longer opening.');return;}
 change(ctx,s=>{
  s.allocated[task]={base:gap.base,from:gap.from};
  const next=inboxPairs(s)[0];
  if(next){s.task=next.i;selectNextGap(s,s.task);}
 },studies[task].name+' placed '+span(gap.from,gap.from+studies[task].mins)+'.');
}
function bindTouchPlacement(ctx,page){
 let drag=null,animation=0,suppressUntil=0,hold=0;
 const hit=(x,y)=>ctx.doc.elementFromPoint(x,y)?.closest('[data-p-drop]');
 function showTarget(){
  if(!drag?.active)return;
  const over=hit(drag.x,drag.y);
  if(drag.target===over)return;
  drag.target?.classList.remove('p10-touch-target');drag.target=over;
  if(over)over.classList.add('p10-touch-target');
 }
 function clear(){
  if(!drag)return;
  ctx.win.clearTimeout(hold);drag.source.draggable=true;
  drag.target?.classList.remove('p10-touch-target');drag.source.classList.remove('p10-touch-moving');drag.ghost?.remove();
  if(drag.source.hasPointerCapture?.(drag.pointer))drag.source.releasePointerCapture(drag.pointer);
  ctx.win.cancelAnimationFrame(animation);animation=0;drag=null;
 }
 function step(){
  if(!drag?.active)return;
  const bounds=ctx.root.getBoundingClientRect(),delta=drag.y<bounds.top+42?-7:drag.y>bounds.bottom-42?7:0;
  if(delta){ctx.root.scrollTop+=delta;showTarget();}
  animation=ctx.win.requestAnimationFrame(step);
 }
 function down(e){
  const source=e.target.closest('[data-p-drag]');
  if(!source||e.pointerType!=='touch'||!e.isPrimary)return;
  clear();source.draggable=false;drag={pointer:e.pointerId,source,task:Number(source.dataset.pDrag),x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,handle:e.target.closest('[data-p-grab]')};hold=ctx.win.setTimeout(activate,330);
 }
 function drawGhost(){
  drag.ghost.style.left=Math.min(Math.max(10,drag.x-50),ctx.win.innerWidth-drag.ghost.offsetWidth-9)+'px';drag.ghost.style.top=Math.max(4,drag.y-45)+'px';showTarget();
 }
 function activate(){
  if(!drag||drag.active)return;
  drag.active=true;drag.source.setPointerCapture(drag.pointer);drag.source.classList.add('p10-touch-moving');
  const ghost=ctx.doc.createElement('div');ghost.className='p10-touch-ghost';ghost.textContent=studies[drag.task].name+' · '+minutes(studies[drag.task].mins);ghost.setAttribute('aria-hidden','true');ctx.doc.body.append(ghost);drag.ghost=ghost;drawGhost();step();
 }
 function move(e){
  if(!drag||drag.pointer!==e.pointerId)return;
  const dx=Math.abs(e.clientX-drag.startX),dy=Math.abs(e.clientY-drag.startY);drag.x=e.clientX;drag.y=e.clientY;
  if(!drag.active){
   if(Math.max(dx,dy)<8)return;
   const narrow=ctx.win.matchMedia('(max-width:690px)').matches;
   if(!drag.handle&&(narrow?dx>dy:dy>dx)){clear();return;}
   activate();
  }
  e.preventDefault();drawGhost();
 }
 function finish(e){
  if(!drag||drag.pointer!==e.pointerId)return;
  const active=drag.active,task=drag.task,target=hit(e.clientX,e.clientY);clear();
  if(!active)return;
  suppressUntil=Date.now()+350;e.preventDefault();
  if(target)placeTask(ctx,task,Number(target.dataset.pDrop));
 }
 function cancel(){if(drag?.active)suppressUntil=Date.now()+350;clear();}
 function preventClick(e){if(Date.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();}}
 ctx.on(page,'pointerdown',down);ctx.on(page,'contextmenu',e=>{if(drag)e.preventDefault();});ctx.on(ctx.doc,'pointermove',move,{passive:false});ctx.on(ctx.doc,'pointerup',finish,{passive:false});ctx.on(ctx.doc,'pointercancel',cancel);
 ctx.on(ctx.doc,'keydown',e=>{if(e.key==='Escape')cancel();});ctx.on(page,'click',preventClick,true);
 return clear;
}
function editBatch(state,edit){
 if(state.reserved&&!state.savedBatch)state.savedBatch=[...state.included];
 edit(state.included);
 state.reserved=Boolean(state.savedBatch&&state.included.length===state.savedBatch.length&&state.included.every((task,i)=>task===state.savedBatch[i]));
}
function perform(ctx,act,raw){
 const s=ctx.state.p10,n=Number(raw);
 if(act.startsWith('close-select-')){
  const ix=Number(act.slice(13));if(Number.isInteger(ix)&&studies[ix])change(ctx,a=>{a.item=ix;if(outcomes.includes(raw))a.results[ix]=raw;else delete a.results[ix];},studies[ix].name+' disposition updated.');
  return;
 }
 const direct=(key,val)=>change(ctx,a=>{a[key]=val;});
 switch(act){
  case 'resource':{const r=resourceNotes[raw];if(!r)break;ctx.modal(r.title,'<div class="p10 p10-source-dialog">'+mathPlate(raw)+r.lines.map(([a,b])=>keyValue(a,b)).join('')+'</div>');break;}
  case 'edit-resume':{ctx.modal('Edit resume note','<form class="p10" data-p-note-form><label class="p10-textarea"><span>Study resume note</span><textarea maxlength="1200" rows="4" autofocus>'+esc(s.resumeNote??'I established the bound. Check it at the endpoint before writing the conclusion.')+'</textarea></label><button class="lc-button is-primary" type="submit">Save note</button></form>',(dialog,close)=>{dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const value=dialog.querySelector('textarea').value;close();change(ctx,a=>{a.resumeNote=value;},'Resume note saved.');};});break;}
  case 'task':change(ctx,a=>{a.task=n;selectNextGap(a,n);});break;
  case 'opening':{const g=availableGaps(s).find(g=>g.key===n);if(fitsTask(g,s.task))direct('opening',n);else ctx.notify('This opening is too short for '+studies[s.task].name+'.');break;}
  case 'opening-first':change(ctx,a=>{a.opening=n;const g=selectedGap(a),fit=inboxPairs(a).find(({i})=>fitsTask(g,i));if(fit)a.task=fit.i;});break;
  case 'place-pair':{const [i,j]=raw.split(',').map(Number);placeTask(ctx,i,j);break;}
  case 'release-task':change(ctx,a=>{const old=placements(a).find(q=>q.i===n);delete a.allocated[n];a.task=n;const gap=availableGaps(a).find(g=>g.base===old.base&&g.from<=old.from&&g.to>=old.to);a.opening=gap?.key??-1;},studies[n].name+' returned to the inbox.');break;
  case 'pick-slot':{
   const html='<div class="p10 p10-options">'+availableGaps(s).map(g=>button(g.name+' · '+(fitsTask(g,n)?span(g.from,g.from+studies[n].mins):minutes(g.to-g.from)+' available'), 'pick-commit',g.key,fitsTask(g,n)?'secondary':'quiet',fitsTask(g,n))).join('')+'</div>';
   ctx.modal('Place '+studies[n].name,html,(dialog,close)=>{dialog.addEventListener('click',e=>{const b=e.target.closest('[data-p-action="pick-commit"]');if(!b||b.disabled)return;close();placeTask(ctx,n,Number(b.dataset.pValue));});});break;
  }
  case 'place':placeTask(ctx,s.task,s.opening);break;
  case 'morning-toggle':change(ctx,a=>{a.chosen=toggle(a.chosen,n);if(a.chosen.length&&!a.chosen.includes(a.first))a.first=a.chosen[0];a.saved=false;});break;
  case 'morning-step':direct('step',n);break;
  case 'first':change(ctx,a=>{a.first=n;a.chosen=[n,...a.chosen.filter(i=>i!==n)];a.saved=false;});break;
  case 'save-morning':change(ctx,a=>{a.saved=true;},'Monday study plan saved.');break;
  case 'project-slot':direct('slot',n);break;
  case 'playlist-order':change(ctx,a=>{a.playlistOrder=a.playlistOrder?0:1;});break;
  case 'playlist-pin':change(ctx,a=>{a.playlistPin=a.playlistPin===n?null:n;},s.playlistPin===n?'Projection unpinned.':'Queue projection pinned at '+clock(n)+'.');break;
  case 'batch-earlier':case 'batch-later':change(ctx,a=>{const from=a.included.indexOf(n),to=from+(act==='batch-earlier'?-1:1);if(from>=0&&to>=0&&to<a.included.length)editBatch(a,items=>{[items[from],items[to]]=[items[to],items[from]];});});break;
  case 'split-custom':direct('customMins',Math.max(30,Math.min(90,Math.round(n/15)*15)));break;
  case 'split-custom-save':change(ctx,a=>{a.savedCustom=a.customMins??60;},s.savedCustom!=null?'Study session pair updated.':'Two working sessions reserved.');break;
  case 'pin':{const unpin=s.pinned===s.slot;change(ctx,a=>{a.pinned=unpin?-1:a.slot;},unpin?'Working session unpinned.':'Study session pinned at '+clock(openings[s.slot].from)+'.');break;}
  case 'batch-item':change(ctx,a=>editBatch(a,items=>{const i=items.indexOf(n);if(i<0)items.push(n);else items.splice(i,1);}));break;
  case 'batch-save':change(ctx,a=>{a.savedBatch=[...a.included];a.reserved=true;},(s.savedBatch?'Study reservation updated':'Study hour reserved')+' on Tuesday, 10:25–11:25.');break;
  case 'split-choice':direct('plan',n);break;
  case 'split-save':change(ctx,a=>{a.saved=a.plan;},s.saved>=0?'Linear Algebra session pair updated.':'Both sessions reserved for the Linear Algebra task.');break;
  case 'objective-day':direct('day',n);break;
  case 'objective-add':if(sum(s.days)<=210)change(ctx,a=>{a.days[n]+=30;a.day=n;(a.log??=[]).push({delta:30,day:n,left:240-sum(a.days)});},'30 study minutes allocated to '+dayLong[n]+'.');break;
  case 'objective-remove':if(s.days[n]>=30)change(ctx,a=>{a.days[n]-=30;a.day=n;(a.log??=[]).push({delta:-30,day:n,left:240-sum(a.days)});},'30 study minutes returned to the weekly balance.');break;
  case 'energy-item':change(ctx,a=>{a.included=toggle(a.included,n);},(s.included.includes(n)?'Removed ':'Added ')+energyTasks[n][0]+'.');break;
  case 'break-window':direct('breakWindow',n);break;
  case 'break-save':{const ix=s.breakWindow??0,release=s.savedBreak===ix;if(!release&&breakConflict(s,ix)!==undefined)break;change(ctx,a=>{a.savedBreak=release?null:ix;},release?'Recovery break released.':'Recovery break reserved '+span(breakWindows[ix].from,breakWindows[ix].to)+'.');break;}
  case 'energy-budget':change(ctx,a=>{a.budget=n;},'Daily effort allowance set to '+n+' points.');break;
  case 'protect-choice-index':direct('target',[120,180,240][n]);break;
  case 'protect-length-index':direct('sessionLength',n===0?30:60);break;
  case 'protect-rule':{
   const p=rulePreview(s),release=s.saved===s.target&&(s.savedLength||60)===p.length;
   if(!release&&(p.incompatible||sum(p.slots.map(x=>x.m))!==s.target))break;
   change(ctx,a=>{a.saved=release?0:a.target;a.savedLength=p.length;if(release)a.locked=[];},release?'Weekly focus rule released.':p.slots.length+' focus reservations applied for '+minutes(s.target)+'.');break;
  }
  case 'protect-occurrence':change(ctx,a=>{a.locked=toggle(a.locked,raw);},s.locked.includes(raw)?'Focus occurrence unlocked.':'Focus occurrence locked.');break;
  case 'recover-direct':change(ctx,a=>{a.slot=n;a.saved=n;},'Recovery reserved for '+date(reslots[n].day)+' at '+clock(reslots[n].from)+'.');break;
  case 'replan-slot':direct('slot',n);break;
  case 'replan-save':change(ctx,a=>{a.saved=a.slot;},'Recovery session saved for '+date(reslots[s.slot].day)+'.');break;
  case 'timer-main':change(ctx,a=>{
   const remaining=remainingNow(a),newInterval=a.complete||remaining===0;let what;
   if(newInterval){a.duration=a.nextDuration||a.duration;delete a.nextDuration;delete a.completedSeconds;a.complete=false;a.left=a.duration*60;a.started=Date.now();a.checks=[];a.timerLog=[];what='Started a new interval';}
   else if(a.started){a.left=remaining;a.started=0;what='Paused';}
   else{what=a.timerLog?.length?'Resumed':'Started';a.started=Date.now();}
   (a.timerLog??=[]).push({what,at:newInterval?0:a.duration*60-remaining});
  });break;
  case 'timer-finish':change(ctx,a=>{const actual=a.duration*60-remainingNow(a);(a.timerLog??=[]).push({what:'Finished interval',at:actual});a.completedSeconds=actual;a.complete=true;a.left=0;a.started=0;},'Study interval completed.');break;
  case 'timer-check':change(ctx,a=>{a.checks=toggle(a.checks,n);});break;
  case 'timer-duration':change(ctx,a=>{if(a.complete)a.nextDuration=n;else{a.duration=n;a.left=n*60;}});break;
  case 'revisit-disposition':change(ctx,a=>{delete a.results[n];a.item=n;},studies[n].name+' reopened for review.');break;
  case 'close-item':direct('item',n);break;
  case 'reopen-day':change(ctx,a=>{a.closed=false;},'Daily review reopened.');break;
  case 'exam-step':direct('examStep',n);break;
  case 'disposition':if(outcomes.includes(raw))change(ctx,a=>{a.results[a.item]=raw;const index=studies.findIndex((_,j)=>a.results[j]===undefined);if(index>=0)a.item=index;},studies[s.item].name+' · '+raw+'.');break;
  case 'close-day':if(Object.keys(s.results).length===3)change(ctx,a=>{a.closed=true;},'Monday study day closed.');break;
  case 'review-row':direct('row',n);break;
  case 'review-sort':direct('sort',raw);break;
  case 'review-save-row':{const ix=n;if(reviewRows[ix][3]!=null)change(ctx,a=>{a.saved[ix]=reviewRows[ix][3];},'Next estimate for '+reviewRows[ix][0]+' set to '+reviewRows[ix][3]+' min.');break;}
  case 'exam-plan':direct('plan',n);break;
  case 'exam-save':change(ctx,a=>{a.saved=a.plan;},'Three study sessions reserved before Friday’s exam.');break;
 }
}
const screenRenderers=[refInbox,refMorning,refProjection,refBatch,refSplit,refObjectives,refEnergy,refProtect,refReplan,refFocus,refShutdown,refReview,refExam];
const sectionNames=['Study planning','Study planning','Study planning','Study planning','Study planning','Study planning','Study capacity','Focus planning','Study recovery','Focus','Daily review','Weekly review','Exam planning'];
const sectionDates=['Monday 9 November','Monday 9 November','Monday 9 November','Tuesday 10 November','9–15 November','9–15 November','Monday 9 November','9–15 November','Monday 9 November','Monday 9 November','Monday 9 November','2–8 November','9–15 November'];
for(const [id,k,slug,title,summary,sources,vs] of concepts){
 const ix=id-15,variants=vs.map(([name,layout,idea,tradeoff])=>({name,layout,idea,tradeoff}));
 L.register({id,slug,title,summary,group:sectionNames[ix],route:'/calendar?view='+slug,sources,variants,
  render(ctx){
   const state=ensure(ctx,id);
   const body=screenRenderers[ix](ctx,state)+currentContext(id,ctx.v,state,ctx.device);
   return '<div class="lc-page p10 p10-concept-'+k+' p10-variant-'+ctx.v+'">'+mastRender(id,k,ctx.v,sectionDates[ix])+'<div class="p10-body">'+body+'</div></div>';
  },
  bind(ctx){
   const page=ctx.root.firstElementChild;
   let tick=0;const endTouch=id===15&&ctx.v===0?bindTouchPlacement(ctx,page):null;
   function click(e){
    const b=e.target.closest('[data-p-action]');if(!b||b.disabled||!page.contains(b))return;
    const act=b.dataset.pAction,val=b.dataset.pValue;
    const keyboard=e.detail===0;
    perform(ctx,act,val);
    if(keyboard&&!ctx.doc.querySelector('dialog[open]')){
     const buttons=[...ctx.root.querySelectorAll('[data-p-action]:not(:disabled)')];
     const next=buttons.find(n=>n.dataset.pAction===act&&n.dataset.pValue===val)||buttons.find(n=>n.dataset.pAction===act)||buttons[0];
     next?.focus({preventScroll:true});
    }
   }
   function keyboardPlot(e){
    const point=e.target.closest('[role="button"][data-p-action]');
    if(!point||!['Enter',' '].includes(e.key))return;
    e.preventDefault();const value=point.dataset.pValue;perform(ctx,point.dataset.pAction,value);
    ctx.root.querySelector('.p10-plot-point[data-p-value="'+value+'"]')?.focus({preventScroll:true});
   }
   function drag(e){const el=e.target.closest('[data-p-drag]');if(!el||!e.dataTransfer)return;e.dataTransfer.setData('text/x-lemma-study-task',el.dataset.pDrag);e.dataTransfer.effectAllowed='move';}
   function over(e){if(e.target.closest('[data-p-drop]')&&e.dataTransfer?.types?.includes('text/x-lemma-study-task')){e.preventDefault();e.dataTransfer.dropEffect='move';}}
   function drop(e){const target=e.target.closest('[data-p-drop]');if(!target||!e.dataTransfer)return;const value=e.dataTransfer.getData('text/x-lemma-study-task');if(value==='')return;e.preventDefault();placeTask(ctx,Number(value),Number(target.dataset.pDrop));}
   const originalNotes=new WeakMap();
   const textKey=el=>el.dataset.pField==='resume-note'?'resumeNote':el.dataset.pField==='evening-note'?'eveningNote':el.dataset.pField==='review-note'?'reviewNote':'';
   function focusField(e){const el=e.target.closest('textarea[data-p-field]');if(el)originalNotes.set(el,el.value);}
   function inputField(e){
    const el=e.target.closest('[data-p-field]');if(!el)return;
    if(textKey(el)){ctx.state.p10[textKey(el)]=el.value.slice(0,1200);return;}
    if(el.dataset.pField==='split-custom'){
     const first=Number(el.value);page.querySelector('[data-p-split-length]').textContent=minutes(first);
     page.querySelector('[data-p-split-pair]').innerHTML=customSplitPreview(first);
     el.setAttribute('aria-valuetext',minutes(first)+' Tuesday, '+minutes(120-first)+' Wednesday');
    }
   }
   function field(e){
    const el=e.target.closest('[data-p-field]');if(!el)return;
    const key=textKey(el);
    if(key){const prev=originalNotes.get(el);ctx.state.p10[key]=el.value.slice(0,1200);if(prev!==undefined&&prev!==el.value)ctx.notify('Study note saved.',()=>{ctx.state.p10[key]=prev;ctx.redraw();});return;}
    const name=el.dataset.pField;perform(ctx,name,el.value);ctx.root.querySelector('[data-p-field="'+name+'"]')?.focus({preventScroll:true});
   }
   page.addEventListener('click',click);if(id===26)page.addEventListener('keydown',keyboardPlot);page.addEventListener('change',field);page.addEventListener('focusin',focusField);page.addEventListener('input',inputField);
   if(id===15){page.addEventListener('dragstart',drag);page.addEventListener('dragover',over);page.addEventListener('drop',drop);}
   if(id===24&&ctx.state.p10.started&&!ctx.state.p10.complete){
    tick=ctx.win.setInterval(()=>{
     const st=ctx.state.p10;
     if(st.complete||!st.started){ctx.redraw();return;}
     const r=remainingNow(st);
     if(r===0){(st.timerLog??=[]).push({what:'Interval elapsed',at:st.duration*60});st.completedSeconds=st.duration*60;st.complete=true;st.started=0;st.left=0;ctx.redraw();ctx.notify('Focus interval complete.');return;}
     page.querySelectorAll('[data-p-clock]').forEach(el=>{el.textContent=timeText(r);});
     page.querySelectorAll('[data-p-clock-arc]').forEach(el=>{el.setAttribute('stroke-dasharray',((1-r/(st.duration*60))*100)+' 100');});
     page.querySelectorAll('[data-p-progress]').forEach(el=>{el.style.width=((1-r/(st.duration*60))*100)+'%';});
    },250);
   }
   return ()=>{endTouch?.();page.removeEventListener('click',click);page.removeEventListener('keydown',keyboardPlot);page.removeEventListener('change',field);page.removeEventListener('focusin',focusField);page.removeEventListener('input',inputField);page.removeEventListener('dragstart',drag);page.removeEventListener('dragover',over);page.removeEventListener('drop',drop);if(tick)ctx.win.clearInterval(tick);};
  }
 });
}
})(globalThis.LemmaCalendar10);
