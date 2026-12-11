(function registerCoreCalendar(L) {
  "use strict";
  const concepts = [
  {
    "id": 1,
    "slug": "day-plan",
    "title": "Day plan",
    "group": "Calendar essentials",
    "route": "/calendar?view=day",
    "summary": "Read the commitments and free time in one study day.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Time marks",
        "layout": "Vertical timeline",
        "idea": "Vertical hour ruler with blocks proportionate to duration, an open interval selected and a next action beside it.",
        "tradeoff": "Precise time placement on a familiar grid."
      },
      {
        "name": "Study dial",
        "layout": "Radial time dial",
        "idea": "Select a labeled event arc or its matching list item to inspect the date and nearby openings.",
        "tradeoff": "Day shape is easy to perceive; exact ranges appear in the detail."
      },
      {
        "name": "Daybook",
        "layout": "Ruled ledger",
        "idea": "Chronological entries in a ruled two-column ledger; select an entry to open its time and links.",
        "tradeoff": "Readable for sequential review; spatial gaps need a printed duration."
      },
      {
        "name": "Dayparts",
        "layout": "Daypart panels",
        "idea": "Morning, afternoon and evening panels with occupied minutes and open windows; select a segment.",
        "tradeoff": "Broad dayparts aid planning at the cost of minute-level position."
      },
      {
        "name": "Next up",
        "layout": "Upcoming block stack",
        "idea": "One large upcoming block with a compact day strip, a previous entry and the item after it; step through blocks.",
        "tradeoff": "The next commitment leads while the rest stays one action away."
      }
    ]
  },
  {
    "id": 2,
    "slug": "rolling-three-days",
    "title": "Rolling three days",
    "group": "Calendar essentials",
    "route": "/calendar?view=three-days",
    "summary": "Find room for study in a three-day window.",
    "sources": [
      "https://www.morgen.so/guides/how-to-navigate-your-calendar-in-morgen"
    ],
    "variants": [
      {
        "name": "Three columns",
        "layout": "Aligned three-day grid",
        "idea": "Three aligned day columns on one time grid; pick a day/time directly.",
        "tradeoff": "Aligned axes reveal collisions across nearby dates."
      },
      {
        "name": "Contact sheet",
        "layout": "Selectable small multiples",
        "idea": "Three small multiples with identical axes and one enlarged selection; promote a miniature.",
        "tradeoff": "Small multiples aid comparison while reserving detail for one day."
      },
      {
        "name": "Rolling strip",
        "layout": "Continuous time ribbon",
        "idea": "A continuous 72-hour ribbon with midnight breaks and a movable day window.",
        "tradeoff": "A continuous strip makes transitions across midnight clear."
      },
      {
        "name": "Day index",
        "layout": "Indexed daily agenda",
        "idea": "Three dated tabs and a full-width selected agenda; switch focus without horizontal scrolling.",
        "tradeoff": "One full-width agenda remains readable on a narrow phone."
      },
      {
        "name": "Gaps",
        "layout": "Free-window comparison",
        "idea": "Three day cards ranked by their longest free interval, with comparable minute bars; choose a suitable gap.",
        "tradeoff": "Free-time comparison takes precedence over full event details."
      }
    ]
  },
  {
    "id": 3,
    "slug": "week-board",
    "title": "Week board",
    "group": "Calendar essentials",
    "route": "/calendar?view=week",
    "summary": "Compare study paths and commitments across a week.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Weekly grid",
        "layout": "Seven-day schedule grid",
        "idea": "Move or resize blocks on a seven-day grid. On phone, the date rail opens a precise three-day window.",
        "tradeoff": "A familiar grid supports time-of-day comparison."
      },
      {
        "name": "Week ledger",
        "layout": "Day-by-day ledger",
        "idea": "Days as rows, an occupancy sparkbar for each, and time-ordered event text.",
        "tradeoff": "Rows give long activity titles room to breathe."
      },
      {
        "name": "Subject lanes",
        "layout": "Subject-by-day matrix",
        "idea": "Real Analysis, Topology and Linear Algebra as rows against day columns; choose a path.",
        "tradeoff": "Study-path grouping highlights subject balance."
      },
      {
        "name": "Week foldout",
        "layout": "Weekday and weekend columns",
        "idea": "Five workdays dominate, Saturday and Sunday share a condensed weekend panel; expand a weekend day.",
        "tradeoff": "Weekdays gain width while weekend detail is disclosed on demand."
      },
      {
        "name": "Week ribbon",
        "layout": "Horizontal occupancy bands",
        "idea": "Seven equally sized occupancy strips with a draggable focus window; inspect one date in a panel below.",
        "tradeoff": "Compact strips make week occupancy easy to compare."
      }
    ]
  },
  {
    "id": 4,
    "slug": "month-overview",
    "title": "Month overview",
    "group": "Calendar essentials",
    "route": "/calendar?view=month",
    "summary": "Find a date by study load, commitments or upcoming deadlines.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Month pages",
        "layout": "Monthly event grid",
        "idea": "Full month with named events in large cells and a selected date's action strip.",
        "tradeoff": "Named dates support recognition, with limited room in dense cells."
      },
      {
        "name": "Monthly index",
        "layout": "Date index with page detail",
        "idea": "Numbered dates in a narrow continuous list and wider active-week details; jump via list.",
        "tradeoff": "A narrow date index preserves generous space for one selected schedule."
      },
      {
        "name": "Study heatmap",
        "layout": "Weighted date matrix",
        "idea": "Month matrix filled by planned minutes; choose a cell to see its components.",
        "tradeoff": "The relative density reads quickly; exact minutes require selection."
      },
      {
        "name": "Week bands",
        "layout": "Weekly bands",
        "idea": "One wide row per calendar week with daily block markers and a common selected-day line.",
        "tradeoff": "Whole-week bands facilitate workload comparison."
      },
      {
        "name": "Deadline map",
        "layout": "Chronological deadline spine",
        "idea": "Month divided into weekly columns, significant deadlines anchored on a central day axis; select a due marker.",
        "tradeoff": "The deadline sequence leads while ordinary commitments stay in date details."
      }
    ]
  },
  {
    "id": 5,
    "slug": "agenda",
    "title": "Agenda",
    "group": "Calendar essentials",
    "route": "/calendar?view=agenda",
    "summary": "Read an ordered plan or identify an available interval.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Date spine",
        "layout": "Dated timeline",
        "idea": "Sequential entries grouped by date, with adjacent time range and path.",
        "tradeoff": "Chronology reads naturally from top to bottom."
      },
      {
        "name": "Time ledger",
        "layout": "Agenda table",
        "idea": "Row columns for date, start, title, path and duration; select a row for more.",
        "tradeoff": "Aligned columns support exact comparison across dates."
      },
      {
        "name": "Free intervals",
        "layout": "Gap-first agenda",
        "idea": "Interleave named commitments with open gaps and a direct “Use this time” action.",
        "tradeoff": "Explicit gaps make booking time easy and lengthen the agenda."
      },
      {
        "name": "Path index",
        "layout": "Grouped path index",
        "idea": "Collapsible subject sections, with chronology inside each and a date filter.",
        "tradeoff": "Path grouping supports subject work across different dates."
      },
      {
        "name": "Day cards",
        "layout": "One-day card deck",
        "idea": "Horizontal date navigator and one compact sheet per day; switch one day at a time.",
        "tradeoff": "One date stays prominent with simple next-day navigation."
      }
    ]
  },
  {
    "id": 6,
    "slug": "jump-to-date",
    "title": "Jump to date",
    "group": "Calendar essentials",
    "route": "/calendar/date",
    "summary": "Choose a precise civil date and inspect its schedule.",
    "sources": [
      "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/"
    ],
    "variants": [
      {
        "name": "Month picker",
        "layout": "Civil date grid",
        "idea": "Monday-first grid with current and selected date differentiated.",
        "tradeoff": "Direct date selection uses a familiar month surface."
      },
      {
        "name": "Year index",
        "layout": "Twelve-month index",
        "idea": "Twelve month miniatures with selected month enlarged beneath; select month, then day.",
        "tradeoff": "A year can be scanned in one view with smaller date marks."
      },
      {
        "name": "Type a date",
        "layout": "Typed date command",
        "idea": "Date command input with a validated absolute date and small contextual week; accept result.",
        "tradeoff": "An explicit date field is quickest for a known destination."
      },
      {
        "name": "Week navigator",
        "layout": "Calendar week list",
        "idea": "List of calendar weeks with their date ranges; select a week and then a weekday.",
        "tradeoff": "Week ranges suit term planning and require a second day choice."
      },
      {
        "name": "Offset ruler",
        "layout": "Relative date ruler",
        "idea": "Relative jumps of one day, a week and a month; show exact destination before opening.",
        "tradeoff": "Relative jumps are quick when the destination month is unfamiliar."
      }
    ]
  },
  {
    "id": 7,
    "slug": "create-block",
    "title": "Create a time block",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/new",
    "summary": "Place a named study or personal block into the calendar.",
    "sources": [
      "https://flexibits.com/fantastical/help/adding-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Paint time",
        "layout": "Direct interval selection",
        "idea": "Drag an empty time range; the draft carries exact times and duration.",
        "tradeoff": "An interval can be chosen in one gesture with an equivalent form."
      },
      {
        "name": "Quick capture",
        "layout": "Parsed capture form",
        "idea": "Interpret a sentence about a study session; correct the parsed date/time/path before saving.",
        "tradeoff": "Natural phrasing is fast when the interpreted fields are reviewed."
      },
      {
        "name": "Time form",
        "layout": "Timed or all-day event form",
        "idea": "Choose clock times or an inclusive civil-date range, then save its availability and study details.",
        "tradeoff": "Exact inputs support both date ranges and timed events, with little spatial context during entry."
      },
      {
        "name": "Use a gap",
        "layout": "Available-window chooser",
        "idea": "Choose an available interval, fit a preset length inside it, then name the time block.",
        "tradeoff": "Available windows reduce overlap risk."
      },
      {
        "name": "From a template",
        "layout": "Study template shelf",
        "idea": "Pick a review, proof or reading session with a duration and path; choose its date/time.",
        "tradeoff": "Reusable study starters reduce repeated entry."
      }
    ]
  },
  {
    "id": 8,
    "slug": "move-block",
    "title": "Move a block",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/move",
    "summary": "Change a block’s date or start while preserving its duration.",
    "sources": [
      "https://flexibits.com/fantastical/help/editing-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Ghost and drop",
        "layout": "Ghost placement grid",
        "idea": "The original remains faint while the destination range snaps to a new slot, preserving length.",
        "tradeoff": "The source and destination stay spatially connected."
      },
      {
        "name": "Destination list",
        "layout": "Ranked destination list",
        "idea": "Select a free candidate by date and range, with the source shown just above the list.",
        "tradeoff": "A candidate list reduces searching for viable free time."
      },
      {
        "name": "Time nudge",
        "layout": "Time and date steppers",
        "idea": "Explicit day and quarter-hour controls, corresponding updated range, and an Apply action.",
        "tradeoff": "Small adjustments can be made without pointing precisely."
      },
      {
        "name": "Across dates",
        "layout": "Destination month picker",
        "idea": "Select a destination in a small month grid, retain the start time, then confirm.",
        "tradeoff": "A long jump preserves the existing clock time."
      },
      {
        "name": "Before/after",
        "layout": "Before-and-after schedules",
        "idea": "Compare source and draft in aligned day schedules beside a date/time editor.",
        "tradeoff": "Side-by-side schedules expose the consequences of a move."
      }
    ]
  },
  {
    "id": 9,
    "slug": "resize-duration",
    "title": "Resize duration",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/resize",
    "summary": "Adjust a time boundary and inspect the resulting duration.",
    "sources": [
      "https://flexibits.com/fantastical/help/editing-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Edge handles",
        "layout": "Two-endpoint time grid",
        "idea": "Show both handles and move the end independently on a vertical time ribbon.",
        "tradeoff": "Independent handles give fine control of either boundary."
      },
      {
        "name": "Duration presets",
        "layout": "Duration preset sheet",
        "idea": "Select a duration chip; end time updates with the fixed start shown.",
        "tradeoff": "Common study lengths are available in one selection."
      },
      {
        "name": "Endpoint form",
        "layout": "Paired time fields",
        "idea": "Start and end fields flank a printed duration; select and edit just one endpoint.",
        "tradeoff": "An exact start and end remain editable without dragging."
      },
      {
        "name": "Boundary ruler",
        "layout": "Horizontal boundary ruler",
        "idea": "Select an end time on a horizontal marked scale while the start is pinned.",
        "tradeoff": "A fixed origin makes a changed end easy to inspect."
      },
      {
        "name": "Fit the gap",
        "layout": "Available-time window",
        "idea": "Offer remaining continuous time before a known following commitment and preview the result.",
        "tradeoff": "The next commitment determines the usable upper bound."
      }
    ]
  },
  {
    "id": 10,
    "slug": "duplicate-block",
    "title": "Duplicate a block",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/duplicate",
    "summary": "Schedule an independent copy of a study commitment.",
    "sources": [
      "https://flexibits.com/fantastical/help/keyboard-shortcuts"
    ],
    "variants": [
      {
        "name": "Place a copy",
        "layout": "Copy placement grid",
        "idea": "Visible source and new destination; embedded copy symbol distinguishes copy from move.",
        "tradeoff": "Placement makes the additional block visible before committing."
      },
      {
        "name": "Copy to dates",
        "layout": "Multi-date calendar",
        "idea": "Select exact dates on a month sheet and preview each separate duplicate before applying.",
        "tradeoff": "Batch duplication can target nonconsecutive dates."
      },
      {
        "name": "Copy and adjust",
        "layout": "Editable copy sheet",
        "idea": "Form seeded with source title, material and length; edit only the new block.",
        "tradeoff": "The original metadata is available in an editable copy."
      },
      {
        "name": "One-week offset",
        "layout": "Two-week comparison",
        "idea": "Compare this and next week, preserving weekday/time and confirming the additional entry.",
        "tradeoff": "Keeping the same weekday is efficient for a one-off repeat."
      },
      {
        "name": "Linked material",
        "layout": "Study-link checklist",
        "idea": "Select which optional task/checkpoint links to carry; review the copy and source separately.",
        "tradeoff": "Choosing copied study links takes an extra explicit step."
      }
    ]
  },
  {
    "id": 11,
    "slug": "delete-undo",
    "title": "Delete and undo",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/delete",
    "summary": "Remove one planned block and restore it through local Undo.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Review sheet",
        "layout": "Removal confirmation",
        "idea": "Review the selected item and its exact date before confirming removal.",
        "tradeoff": "A concise review makes the affected block identifiable."
      },
      {
        "name": "Before and after",
        "layout": "Occupancy comparison",
        "idea": "Two occupancy strips show the 50-minute interval the removal releases.",
        "tradeoff": "A visual comparison shows exactly which time becomes free."
      },
      {
        "name": "Agenda removal",
        "layout": "Agenda row action",
        "idea": "Select a named block from a dated list, remove it in place, and restore it with Undo.",
        "tradeoff": "In-place removal preserves chronology and nearby context."
      },
      {
        "name": "Link impact",
        "layout": "Study link impact diagram",
        "idea": "Review the original task, path and the calendar allocation before removing only the block.",
        "tradeoff": "Linked study material remains identifiable during removal."
      },
      {
        "name": "Activity history",
        "layout": "Local activity ledger",
        "idea": "Remove the selected item and restore it through a dated local history entry.",
        "tradeoff": "A reversible history entry makes recovery discoverable."
      }
    ]
  },
  {
    "id": 12,
    "slug": "repeat-pattern",
    "title": "Repeat pattern",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/repeat",
    "summary": "Define the cadence of a recurring study commitment.",
    "sources": [
      "https://support.google.com/calendar/answer/37115?hl=en"
    ],
    "variants": [
      {
        "name": "Weekly rhythm",
        "layout": "Seven-day pattern grid",
        "idea": "Toggle weekdays on an hour grid and adjust the start and end shared by the selected occurrences.",
        "tradeoff": "Weekday toggles map directly to a recurring study habit."
      },
      {
        "name": "Rule sentence",
        "layout": "Inline recurrence sentence",
        "idea": "Compose frequency, weekday and end condition with inline controls and examples.",
        "tradeoff": "A readable sentence exposes rule components in sequence."
      },
      {
        "name": "Month positions",
        "layout": "Monthly rule grid",
        "idea": "Choose an ordinal weekday or a date number in a month with matched future cells.",
        "tradeoff": "A monthly ordinal can be distinguished from a fixed day number."
      },
      {
        "name": "Term planner",
        "layout": "Term-wide occurrence calendar",
        "idea": "Set the term boundaries and skip or reinstate an individual date on the six-week calendar.",
        "tradeoff": "Term boundaries provide a finite, reviewable series."
      },
      {
        "name": "Interval weeks",
        "layout": "Alternating-week strip",
        "idea": "Select every one, two or three weeks and preview one cadence on a multi-week rail.",
        "tradeoff": "Alternating weeks are explicit on a multi-week axis."
      }
    ]
  },
  {
    "id": 13,
    "slug": "recurring-edit-scope",
    "title": "Recurring edit scope",
    "group": "Calendar essentials",
    "route": "/calendar/series/edit",
    "summary": "Choose which occurrences receive the revised start time.",
    "sources": [
      "https://support.google.com/calendar/answer/37115?hl=en"
    ],
    "variants": [
      {
        "name": "Scope list",
        "layout": "Occurrence scope choices",
        "idea": "Radio choices accompanied by concrete affected dates or counts.",
        "tradeoff": "The three scopes are quick to compare."
      },
      {
        "name": "Series timeline",
        "layout": "Per-date impact diagram",
        "idea": "Select an occurrence and see the calendar and proposed times for every date under the chosen scope.",
        "tradeoff": "Affected dates are visible together on one axis."
      },
      {
        "name": "Date ledger",
        "layout": "Per-date change table",
        "idea": "Preview a table of original and updated start times, with a scope control above.",
        "tradeoff": "A table exposes the time of each changed occurrence."
      },
      {
        "name": "Change from here",
        "layout": "Effective date selection",
        "idea": "Choose first affected occurrence on a date list and inspect the resulting series split.",
        "tradeoff": "A dated boundary helps people reason about future changes."
      },
      {
        "name": "Exception sheet",
        "layout": "Occurrence exception sheet",
        "idea": "Edit a single exception in context; select remaining actions for future/all dates in a second panel.",
        "tradeoff": "A single exception stays connected to its parent series."
      }
    ]
  },
  {
    "id": 14,
    "slug": "block-details",
    "title": "Block details",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/detail",
    "summary": "Review and edit the time, identity, status and study links of a block.",
    "sources": [
      "https://flexibits.com/fantastical/help/editing-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Anchored detail",
        "layout": "Contextual block inspector",
        "idea": "Select the block in context and edit title/time/path inline.",
        "tradeoff": "A small inspector keeps its surrounding day in view."
      },
      {
        "name": "Study dossier",
        "layout": "Study dossier",
        "idea": "Edit the block identity, timing, type, status, path, checkpoint and task within one study dossier.",
        "tradeoff": "Linked materials can be reviewed alongside the time."
      },
      {
        "name": "Quick edit rows",
        "layout": "Inline editable rows",
        "idea": "One field per row with compact inline modification and a shared save operation.",
        "tradeoff": "Field-level editing keeps long details readable."
      },
      {
        "name": "Status board",
        "layout": "Status decision board",
        "idea": "Planned, completed and missed states show the selected block's current status and timing.",
        "tradeoff": "The state transition is prominent and easy to verify."
      },
      {
        "name": "Linked work",
        "layout": "Linked study diagram",
        "idea": "A graph of block, path, checkpoint and task supports selecting or replacing its study links.",
        "tradeoff": "The study hierarchy is visible before links are changed."
      }
    ]
  }
];
/* Civil dates and interval placement for the core calendar concepts. */
const CoreCalendarMath = (() => {
  const DAY = 86_400_000;
  const FORMATTERS = new Map();
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  function civilDate(value) {
    if (!datePattern.test(value)) throw new RangeError('Expected an ISO calendar date');
    const timestamp = Date.parse(value + 'T12:00:00Z');
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== value) {
      throw new RangeError('Invalid calendar date');
    }
    return timestamp;
  }

  function isoDate(timestamp) {
    return new Date(timestamp).toISOString().slice(0, 10);
  }

  function shiftDate(date, days) {
    return isoDate(civilDate(date) + days * DAY);
  }

  function weekday(date) {
    return (new Date(civilDate(date)).getUTCDay() + 6) % 7;
  }

  function weekStart(date) {
    return shiftDate(date, -weekday(date));
  }

  function monthDates(date) {
    const first = date.slice(0, 7) + '-01';
    const start = weekStart(first);
    return Array.from({length: 42}, (_, i) => shiftDate(start, i));
  }

  function formatDate(date, options) {
    const key = JSON.stringify(options);
    if (!FORMATTERS.has(key)) FORMATTERS.set(key, new Intl.DateTimeFormat('en-GB', {...options, timeZone: 'UTC'}));
    return FORMATTERS.get(key).format(civilDate(date));
  }

  function minutes(time) {
    const match = /^(\d{1,2}):(\d{2})$/.exec(time);
    if (!match) return NaN;
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (hour > 23 || minute > 59) return NaN;
    return hour * 60 + minute;
  }

  function clock(value) {
    if (!Number.isFinite(value) || value < 0 || value > 1440) return '';
    const total = Math.round(value);
    return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
  }

  function duration(value) {
    if(!Number.isFinite(value)||value<0)return 'Check time';
    const hrs = Math.floor(value / 60), mins = value % 60;
    if (!hrs) return mins + ' min';
    if (!mins) return hrs + ' h';
    return hrs + ' h ' + mins + ' min';
  }

  function overlap(a, b) {
    return Math.max(0, Math.min(a.end, b.end) - Math.max(a.start, b.start));
  }

  function gaps(events, min, max) {
    const endSorted = events.filter(e => e.end > min && e.start < max && e.start < e.end)
      .map(e => ({start: Math.max(min, e.start), end: Math.min(max, e.end)}))
      .sort((a, b) => a.start - b.start || a.end - b.end);
    const free = [];
    let cursor = min;
    for (const event of endSorted) {
      if (cursor < event.start) free.push({start: cursor, end: event.start});
      cursor = Math.max(cursor, event.end);
    }
    if (cursor < max) free.push({start: cursor, end: max});
    return free;
  }

  /* Events in a connected overlap group share one width denominator. */
  function placeLanes(events) {
    const sorted = [...events].sort((a, b) => a.start - b.start || b.end - a.end);
    const positioned = [];
    let cluster = [], laneEnds = [], clusterEnd = -Infinity;
    function closeCluster() {
      for (const item of cluster) positioned.push({...item, laneCount: laneEnds.length});
      cluster = []; laneEnds = []; clusterEnd = -Infinity;
    }
    for (const event of sorted) {
      if (!(event.start < event.end)) continue;
      if (cluster.length && event.start >= clusterEnd) closeCluster();
      let lane = laneEnds.findIndex(end => end <= event.start);
      if (lane < 0) lane = laneEnds.length;
      laneEnds[lane] = event.end;
      clusterEnd = Math.max(clusterEnd, event.end);
      cluster.push({...event, lane});
    }
    closeCluster();
    return positioned;
  }

  return {shiftDate, weekStart, weekday, monthDates, formatDate, minutes, clock, duration, overlap, gaps, placeLanes};
})();
  const M = CoreCalendarMath;
  const BASE = '2026-11-09';
  const paths = ['Real Analysis', 'Topology', 'Linear Algebra'];
  const weekdays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const seed = [
    ['warmup',0,530,555,'Review continuity proofs','Real Analysis','study','Completed'],
    ['seminar',0,600,660,'Topology seminar','Topology','study'],
    ['lunch',0,720,765,'Lunch break','Personal','personal'],
    ['analysis',0,900,950,'Solve analysis problems','Real Analysis','study'],
    ['recall',0,1020,1045,'Recall key definitions','Topology','study'],
    ['matrix',1,575,625,'Matrix factorization','Linear Algebra','study'],
    ['notes',1,690,730,'Read topology notes','Topology','study'],
    ['other',1,900,960,'Other commitment','Personal','busy'],
    ['meeting',1,915,960,'Project meeting','Personal','busy'],
    ['library',2,555,605,'Library study group','Real Analysis','study'],
    ['eigen',2,780,830,'Work on eigenvectors','Linear Algebra','study'],
    ['walk',2,960,990,'Walk with Mira','Personal','personal'],
    ['problem',3,570,620,'Prove continuity','Real Analysis','study'],
    ['office',3,850,895,'Office hours','Topology','study'],
    ['draft',3,1020,1050,'Draft proof outline','Real Analysis','study'],
    ['map',4,585,635,'Sketch a proof','Topology','study'],
    ['set',4,810,860,'Problem set review','Linear Algebra','study'],
    ['coffee',5,660,700,'Coffee with Nia','Personal','personal'],
    ['review',6,960,985,'Weekly recall','Real Analysis','study'],
    ['prev',-1,540,565,'Review continuity proofs','Real Analysis','study','Completed'],
    ['next',7,600,660,'Topology seminar','Topology','study'],
    ['next2',8,840,890,'Proof workshop','Real Analysis','study'],
    ['next3',10,585,635,'Vector spaces','Linear Algebra','study'],
    ['n01',-8,615,640,'Write the induction step','Real Analysis','study','Completed'],
    ['n02',-7,540,590,'Normed spaces','Linear Algebra','study','Completed'],
    ['n03',-7,815,845,'Sketch open sets','Topology','study','Completed'],
    ['n04',-6,900,975,'Completeness exercises','Real Analysis','study','Completed'],
    ['n05',-5,600,645,'Rank and nullity','Linear Algebra','study','Completed'],
    ['n06',-3,840,880,'Sequences and limits','Real Analysis','study','Completed'],
    ['n07',-2,660,685,'Recall session','Topology','study','Completed'],
    ['n08',8,600,625,'Bijection flashcards','Linear Algebra','study'],
    ['n09',9,555,605,'Compact metric spaces','Topology','study'],
    ['n10',11,840,930,'Proof clinic','Real Analysis','study'],
    ['n11',12,615,665,'Basis transformations','Linear Algebra','study'],
    ['n12',13,960,985,'Weekly recall','Real Analysis','study'],
    ['n13',14,600,660,'Topology seminar','Topology','study'],
    ['n14',15,825,875,'Heine–Borel exercises','Real Analysis','study'],
    ['n15',16,630,680,'Orthonormal bases','Linear Algebra','study'],
    ['n16',17,600,625,'Read quotient spaces','Topology','study'],
    ['n17',18,845,935,'Problem set synthesis','Real Analysis','study'],
    ['n18',20,960,985,'Weekly recall','Real Analysis','study'],
    ['n19',21,600,660,'Topology seminar','Topology','study']
  ].map(([id,d,start,end,title,path,kind,status])=>({id,date:M.shiftDate(BASE,d),start,end,title,path,kind,status:status||'Planned'}));
  const dueMap = {
    '2026-11-12':'Problem set 4','2026-11-15':'Compactness checkpoint','2026-11-19':'Eigenvector exercises',
    '2026-11-23':'Seminar outline','2026-11-27':'Topology reading'
  };
  const sourceBlock = seed.find(e=>e.id==='analysis');
  const studyTemplates=[['Proof practice','Real Analysis',50],['Topology reading','Topology',25],['Matrix exercises','Linear Algebra',90]];
  const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fd = (d,opts={weekday:'short',day:'numeric',month:'short'})=>M.formatDate(d,opts);
  const bareDay = d=>Number(d.slice(8));
  const span = e=>M.clock(e.start)+'–'+M.clock(e.end);
  const fieldTime=t=>t===1440?'00:00':M.clock(t);
  const blockKindName=kind=>({study:'Study',busy:'Busy',personal:'Personal'})[kind]||'Study';
  const tone = e=>e.kind==='busy'?'gold':e.kind==='personal'?'sage':e.path==='Topology'?'blue':e.path==='Linear Algebra'?'violet':'berry';
  function defaultState(ctx) {
    const s=ctx.state;
    if (s.coreVersion) return s;
    const presets={anchor:BASE, selected:'analysis', entries:seed.map(e=>({...e})), draft:{...sourceBlock},
      allDayRecords:[{id:'reading-period',title:'Compactness reading period',date:'2026-11-12',endDateExclusive:'2026-11-14',allDay:true,availability:'Free',kind:'study',path:'Real Analysis',status:'Planned'}],
      dateInput:BASE, slot:0, pathFilter:'All paths', daypart:1, dir:0, weekdays:[0,3], recurrence:'Weekly', interval:1,
      endDate:'2026-12-14', exceptions:[], termPage:0, scope:'one', scopeStart:2, seriesHour:960, monthly:'ordinal', termStart:BASE,
      copies:[M.shiftDate(BASE,7)], includeTask:true, includeCheckpoint:true, status:'Planned',
      task:'Prove continuity', checkpoint:'CP4 · Compactness', marker:BASE, note:'',
      template:0, length:50, created:0, history:[], viewMonth:BASE, exactTime:'15:00', focusId:'', yearDate:BASE};
    Object.assign(s,presets,{coreVersion:1});
    if(ctx.id===7 || ctx.concept?.id===7) s.draft={...sourceBlock,title:'Prove continuity',start:810,end:835};
    return s;
  }
  const entries=(s,date)=>s.entries.filter(e=>e.date===date).sort((a,b)=>a.start-b.start);
  const allDayOn=(s,date)=>(s.allDayRecords||[]).filter(e=>e.date<=date&&date<e.endDateExclusive);
  const allDayBusy=(s,date)=>allDayOn(s,date).filter(e=>e.availability==='Busy').map(e=>({...e,date,start:0,end:1440}));
  const occupied=(s,date)=>entries(s,date).concat(allDayBusy(s,date));
  function setDraftDate(d,date){
    if(d.allDay){
      const count=Math.round((Date.parse(d.endDateExclusive)-Date.parse(d.date))/86400000);
      d.endDateExclusive=M.shiftDate(date,Number.isFinite(count)?Math.max(1,count):1);
    }
    d.date=date;
  }
  function rangeLabel(e){
    const last=M.shiftDate(e.endDateExclusive,-1);
    return e.date===last?fd(e.date):fd(e.date,{day:'numeric',month:'short'})+' – '+fd(last,{day:'numeric',month:'short',year:'numeric'});
  }
  function allDayStrip(c,s,dates){
    if(!dates.length)return '';
    const all=(s.allDayRecords||[]).filter(e=>dates.some(d=>e.date<=d&&d<e.endDateExclusive));
    if(!all.length)return '';
    const items=all.map(e=>{
      const active=dates.map((d,i)=>e.date<=d&&d<e.endDateExclusive?i:-1).filter(i=>i>=0);
      return b('<strong>'+esc(e.title)+'</strong><small>'+esc(rangeLabel(e))+' · '+esc(e.availability)+'</small>','all-day-event',e.id,'cc-all-day-event cc-'+tone(e),'style="grid-column:'+(active[0]+2)+' / span '+active.length+'" aria-label="'+esc(e.title+', all day, '+rangeLabel(e)+', '+e.availability)+'"');
    }).join('');
    return '<div class="cc-all-day-strip" style="--cc-days:'+dates.length+'"><span>All-day</span>'+items+'</div>';
  }
  const selected = s=>s.entries.find(e=>e.id===s.selected)||null;
  const currentSource=s=>s.entries.find(e=>e.id===sourceBlock.id)||sourceBlock;
  const b=(label,act,val='',cls='',extra='')=>'<button type="button" class="cc-btn '+cls+'" data-cc="'+esc(act)+'" data-val="'+esc(val)+'" '+extra+'>'+label+'</button>';
  const ico=(c,n,size=16)=>c.ui.icon(n,size);
  const section=(title,content,after='')=>'<section class="cc-section"><div class="cc-section-title"><h2>'+esc(title)+'</h2>'+after+'</div>'+content+'</section>';
  const caps=s=>'<span class="cc-caps">'+esc(s)+'</span>';
  const tag=(label,t='berry')=>'<span class="cc-tag cc-'+t+'">'+esc(label)+'</span>';
  const pill=(c,id,tagText)=>b(ico(c,'clock',15)+esc(tagText),'event',id,'cc-tiny');
  function eventButton(c,e,opts={}) {
    return b('<span class="cc-dot"></span><span class="cc-event-copy"><small>'+esc(opts.time||span(e))+'</small><strong>'+esc(e.title)+'</strong>'+(opts.meta===false?'':'<em>'+esc(e.path)+'</em>')+'</span>','event',e.id,'cc-event cc-'+tone(e)+(opts.active?' is-active':''),'aria-label="'+esc(e.title+', '+fd(e.date)+', '+span(e)+', '+e.path)+'"');
  }
  const dayBtns=(s,start,n=7)=>'<div class="cc-day-picker" style="grid-template-columns:repeat('+n+',minmax(0,1fr))">'+Array.from({length:n},(_,i)=>{const d=M.shiftDate(start,i);return b('<small>'+fd(d,{weekday:'short'})+'</small><strong>'+bareDay(d)+'</strong>','day',d,'cc-day-button'+(s.anchor===d?' on':''),'aria-pressed="'+(s.anchor===d)+'" aria-label="'+fd(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'"')}).join('')+'</div>';
  function monthGrid(c,s,opt={}) {
    const days=M.monthDates(opt.month||s.viewMonth),target=(opt.month||s.viewMonth).slice(0,7);
    return '<div class="cc-month '+(opt.mode||'')+'">'+weekdays.map(w=>'<div class="cc-weeklabel" aria-hidden="true">'+w.slice(0,opt.compact?1:3)+'</div>').join('')+
      days.map(d=>{const items=entries(s,d),all=allDayOn(s,d),mins=items.filter(e=>e.kind==='study').reduce((a,e)=>a+e.end-e.start,0);
        const on=opt.multi?s.copies.includes(d):(opt.selectedDate||s.anchor)===d;
        const names=opt.names&&(all.length||items.length)?'<em>'+esc(all[0]?.title||items[0].title)+'</em>':'';
        const marks=(all.length?'<i class="cc-all-day-mark"></i>':'')+items.slice(0,3).map(e=>'<i class="cc-'+tone(e)+'"></i>').join('')+(dueMap[d]?'<i class="cc-due"></i>':'');
        return b('<strong>'+bareDay(d)+'</strong>'+names+'<span class="cc-date-marks">'+marks+'</span>',opt.action||'day',d,'cc-month-day'+(d.slice(0,7)!==target?' outside':'')+(on?' on':'')+(d===BASE?' today':'')+(opt.mode==='heat'?' heat-'+(mins>90?3:mins>50?2:mins?1:0):''),'aria-label="'+esc(fd(d,{weekday:'long',month:'long',day:'numeric'})+', '+items.length+' blocks'+(all.length?', '+all.length+' all-day':'')+(dueMap[d]?', '+dueMap[d]+' due':''))+'" aria-pressed="'+on+'"');
      }).join('')+'</div>';
  }
  function monthNav(c,s) {return '<div class="cc-month-nav">'+b(ico(c,'left'),'month-shift','-1','cc-icon','aria-label="Previous month"')+'<strong>'+fd(s.viewMonth,{month:'long',year:'numeric'})+'</strong>'+b(ico(c,'right'),'month-shift','1','cc-icon','aria-label="Next month"')+'</div>'}
  const field=(title,control)=>'<label class="cc-field"><span>'+esc(title)+'</span>'+control+'</label>';
  const input=(key,val,type='text',extra='')=>'<input data-field="'+key+'" type="'+type+'" value="'+esc(val)+'" '+extra+'>';
  const select=(key,val,items)=>'<select data-field="'+key+'">'+items.map(x=>'<option'+(x===val?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select>';
  const sep='<span aria-hidden="true">·</span>';
  function dayList(c,s,date,limit=Infinity) {const arr=entries(s,date).slice(0,limit);return '<div class="cc-entry-list">'+(arr.length?arr.map(e=>eventButton(c,e,{active:e.id===s.selected})).join(''):'<div class="cc-open"><strong>No timed blocks planned</strong><small>Choose a time for your next study session.</small></div>')+'</div>'}
  function appointment(c,s) {
    const range=(s.allDayRecords||[]).find(e=>e.id===s.selected);
    if(range)return section('Selected all-day event','<div class="cc-selected">'+tag('All-day',tone(range))+'<h3>'+esc(range.title)+'</h3><p>'+esc(rangeLabel(range))+' · '+esc(range.availability)+'</p>'+b('Open details','all-day-event',range.id,'cc-secondary')+'</div>');
    const e=selected(s);
    if(!e) return section('Block details','<p class="cc-empty">Choose a block to see its time and study path.</p>');
    return section('Selected block','<div class="cc-selected">'+tag(e.kind==='study'?'Study block':e.kind==='personal'?'Personal':'Busy',tone(e))+'<h3>'+esc(e.title)+'</h3><p>'+esc(fd(e.date))+' · '+span(e)+'</p><dl><div><dt>Duration</dt><dd>'+M.duration(e.end-e.start)+'</dd></div><div><dt>Path</dt><dd>'+esc(e.path)+'</dd></div></dl>'+b('Open details '+ico(c,'right',14),'inspect',e.id,'cc-secondary')+'</div>');
  }
  function staticRibbon(c,s,list,start=480,end=1080) {
    return '<div class="cc-occupancy" aria-label="Occupancy '+M.clock(start)+' to '+M.clock(end)+'">'+list.filter(e=>e.end>start&&e.start<end).map(e=>{const x=Math.max(start,e.start),y=Math.min(end,e.end);return b('<span class="lc-sr">'+esc(e.title+' '+span(e))+'</span>','event',e.id,'cc-band cc-'+tone(e),'style="left:'+((x-start)/(end-start)*100)+'%;width:'+((y-x)/(end-start)*100)+'%" title="'+esc(e.title+' '+span(e))+'"')}).join('')+'</div>';
  }
  function timeline(c,s,dates,opt={}) {
    const start=opt.start??480,end=opt.end??1080, n=dates.length;
    const times=Array.from({length:(end-start)/60+1},(_,i)=>start+60*i);
    const axis=times.map(t=>'<span style="top:'+((t-start)/(end-start)*100)+'%">'+M.clock(t)+'</span>').join('');
    let attrs='data-cc-grid data-grid-start="'+start+'" data-grid-end="'+end+'" data-mode="'+(opt.mode||'view')+'"';
    let html='<div class="cc-time-board '+(n===1?'solo ':'')+(opt.condensed?'condensed':'')+'" style="--cc-days:'+n+';--cc-hours:'+((end-start)/60)+'"><div class="cc-time-head"><span>IST</span>'+dates.map(d=>b('<small>'+fd(d,{weekday:'short'})+'</small><strong>'+bareDay(d)+'</strong>','day',d,'cc-time-date'+(d===s.anchor?' on':''))).join('')+'</div>'+((!opt.mode||opt.mode==='view')?allDayStrip(c,s,dates):'')+'<div class="cc-time-plane" '+attrs+'><div class="cc-axis">'+axis+'</div>';
    for(const date of dates){
      const list=(opt.source||s.entries).filter(e=>e.date===date&&e.start<end&&e.end>start);
      html+='<div class="cc-date-column" data-grid-date="'+date+'">';
      const marked=opt.proposal&&opt.proposal.date===date?opt.proposal:null;
      const placed=M.placeLanes(list);
      for(const e of placed){
        const top=(Math.max(start,e.start)-start)/(end-start)*100,height=(Math.min(end,e.end)-Math.max(start,e.start))/(end-start)*100;
        const browsing=!opt.mode||opt.mode==='view';
        const enabled=browsing||(['move','resize','copy'].includes(opt.mode)&&e.id===sourceBlock.id);
        html+='<button type="button" class="cc-grid-event cc-'+tone(e)+(e.id===s.selected?' is-active':'')+(enabled?' cc-manipulable':'')+'" data-cc="event" data-val="'+esc(e.id)+'" '+(enabled?'data-cc-grab="body" ':'')+'style="--top:'+top+'%;--height:'+height+'%;--lane:'+e.lane+';--count:'+e.laneCount+'" aria-label="'+esc(e.title+', '+fd(date)+', '+span(e))+'"><small>'+M.clock(e.start)+'</small><b>'+esc(e.title)+'</b>'+((opt.mode==='resize'&&enabled||browsing&&e.id===s.selected)?'<i class="cc-edge top" data-cc-grab="start"></i><i class="cc-edge bottom" data-cc-grab="end"></i>':'')+'</button>';
      }
      if(marked&&marked.start<end&&marked.end>start){const t=(Math.max(start,marked.start)-start)/(end-start)*100,h=(Math.min(end,marked.end)-Math.max(start,marked.start))/(end-start)*100;
        const interactive=['move','resize','copy'].includes(opt.mode);
        const tagName=interactive?'button':'div',props=interactive?'type="button" data-cc="draft-inspect" data-val="draft" data-cc-draft data-cc-grab="body" aria-label="'+esc('Draft '+marked.title+' '+span(marked)+', adjust timing')+'" ':'';
        html+='<'+tagName+' '+props+'class="cc-grid-preview'+(interactive?' cc-interactive-preview':'')+'" style="top:'+t+'%;height:'+h+'%"><strong>'+esc(marked.label||'Preview')+'</strong><small>'+span(marked)+'</small>'+(opt.mode==='resize'?'<i class="cc-edge top" data-cc-grab="start"></i><i class="cc-edge bottom" data-cc-grab="end"></i>':'')+'</'+tagName+'>';}
      html+='</div>';
    }
    return html+'</div>'+((!opt.mode||opt.mode==='view')&&c.device==='phone'?'<div class="cc-grid-touch-help">'+ico(c,'drag',13)+' Tap to edit. Hold to move or create.</div>':'')+'</div>';
  }
  function datePage(c,s,title,main,side='',layout='') {return '<div class="cc-worklayout '+layout+(side?' has-side':'')+'"><div class="cc-main">'+main+'</div>'+(side?'<aside class="cc-aside">'+side+'</aside>':'')+'</div>'}
  function dateControl(c,s) {return '<div class="cc-navdate">'+b(ico(c,'left'),'shift','-1','cc-icon','aria-label="Previous period"')+'<span>'+fd(s.anchor,{day:'numeric',month:'short',year:'numeric'})+'</span>'+b(ico(c,'right'),'shift','1','cc-icon','aria-label="Next period"')+b('Today','today','','cc-tiny')+'</div>'}
  function daySummary(c,s,date) {const arr=entries(s,date),study=arr.filter(e=>e.kind==='study').reduce((n,e)=>n+e.end-e.start,0);return '<div class="cc-summary">'+tag(arr.length+' timed '+(arr.length===1?'block':'blocks'),'blue')+(allDayOn(s,date).length?tag(allDayOn(s,date).length+' all-day','blue'):'')+tag(M.duration(study)+' study','sage')+(dueMap[date]?tag('Due · '+dueMap[date],'gold'):'')+'</div>'}
  function plate(c,id,v,kind='') {
    const ink='#493845',berry='#9d3e65',rose='#e694a3',cream='#fff5d9',sun='#e2ac4e',teal='#508a82',lilac='#a59dbd',blue='#526b91';
    const p=(d,fill='none',stroke=ink,w=1.7,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" '+extra+'/>';
    const e=(x,y,rx,ry,fill,stroke='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
    const rect=(x,y,w,h,fill,stroke=ink,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
    const a=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const hatch=(x,y,n=8)=>a(n,i=>p('M'+(x+4*i)+' '+y+'l-6 8','none',ink,.7));
    const book=(x,y,w=63,h=71,color=cream)=>p('M'+x+' '+y+'l'+w+' -7 5 '+h+' -'+w+' 7Z',color)+p('M'+(x+9)+' '+(y-1)+'l5 '+h,'none',berry,2)+a(5,i=>p('M'+(x+17)+' '+(y+12+i*8)+'l'+(w-24-(i%2)*5)+' -3','none',blue,.9))+hatch(x+12,y+h-2,8);
    const page=(x,y,w=63,h=58,col=cream)=>rect(x,y,w,h,col)+rect(x,y,w,12,berry,berry,1)+a(4,i=>p('M'+(x+10+i*12)+' '+(y-4)+'v10','none',ink,2.8))+a(12,i=>rect(x+7+(i%4)*12,y+18+Math.floor(i/4)*10,6,4,i===v+2?berry:'#cfc5b3','none',.5));
    const circular=(cx,cy,r)=>e(cx,cy,r,r,cream,ink,2)+e(cx,cy,r-5,r-5,'none',berry,1)+a(30,i=>{const an=i*Math.PI/15,x=cx+Math.sin(an)*(r-7),y=cy-Math.cos(an)*(r-7);return p('M'+x+' '+y+'l'+(-Math.sin(an)*(i%5?2:5))+' '+(Math.cos(an)*(i%5?2:5)),'none',ink,i%5?.7:1.6)})+p('M'+(cx-13)+' '+(cy+6)+'l13 -6 7 -18','none',berry,3)+e(cx,cy,2,2,ink);
    const rule=(x,y,w)=>rect(x,y,w,14,sun)+a(Math.floor(w/6),i=>p('M'+(x+4+i*6)+' '+y+'v'+(i%3?5:9),'none',ink,1));
    const pencil=(x,y)=>'<g transform="translate('+x+' '+y+') rotate(-27)">'+rect(0,0,55,7,sun)+p('M55 0l12 3.5L55 7z',cream)+p('M62 2.3l5 1.2-5 1.3z',ink,ink,.7)+p('M5 2h48','none',cream,.8)+'</g>';
    const cog=(x,y,r)=>'<g transform="translate('+x+' '+y+')">'+a(12,i=>'<g transform="rotate('+i*30+')">'+rect(-3,-r-3,6,8,sun,ink,1)+'</g>')+e(0,0,r,r,sun,ink,1.6)+e(0,0,r-7,r-7,cream,ink)+e(0,0,4,4,berry,ink)+'</g>';
    const branch=p('M156 110q-3-28 16-60m-12 37q-17-1-18-16 14 1 18 16m2-10q13 0 19-15-15 2-19 15m3-13q-10-4-11-15 10 2 11 15', '#b9cdb3',teal,1.4);
    const shadow=e(101,114,74,5,'#d9c9be');
    let art='';
    switch(id) {
      case 1: art=book(28,48,61,54,'#d2b3ce')+circular(107,64,39)+p('M77 102l6-11m43 11-5-9','none',ink,4)+branch;break;
      case 2: art='<g transform="rotate(-9 100 70)">'+page(27,47,62,58,'#b6c9be')+'</g><g transform="rotate(-2 104 62)">'+page(61,35,62,58,'#eed3a7')+'</g><g transform="rotate(7 113 60)">'+page(93,40,62,60)+'</g>'+pencil(115,106);break;
      case 3: art=p('M31 40l102-10 18 64-104 11z','#be9baf')+p('M35 35l102-8 6 61-103 12z',cream)+a(8,i=>p('M'+(38+i*14)+' '+(36-i)+'l5 57','none',i===v+2?berry:blue,i===v+2?2:.8))+a(5,i=>p('M38 '+(46+i*9)+'l103-9','none',blue,.7))+a(7,i=>rect(43+i*13,50+(i*13)%22,7,13,[rose,teal,lilac,sun][i%4],ink,1))+pencil(137,97);break;
      case 4: art=book(24,62,72,44,'#bdd0c5')+'<g transform="rotate(-6 111 70)">'+page(67,31,78,70)+'</g>'+circular(148,83,17)+branch;break;
      case 5: art=book(40,37,80,70,'#e4adba')+book(53,30,86,69)+p('M70 30l4 24 5-5 6 3-4-24z',berry)+pencil(111,100)+branch;break;
      case 6: art=page(34,44,71,62,'#d3c4df')+e(120,62,29,29,'#e6c484',ink,2)+e(120,62,23,23,cream,ink)+a(12,i=>{let q=i*Math.PI/6;return p('M'+(120+19*Math.sin(q))+' '+(62-19*Math.cos(q))+'l'+2*Math.sin(q)+' '+(-2*Math.cos(q)),'none',ink,.9)})+p('M99 78l17-22 24-10-15 22z',rose)+p('M120 62l20-16-15 22z',berry)+e(120,62,3,3,cream,ink)+rule(116,98,53);break;
      case 7: art=book(35,44,83,64)+p('M66 66l38-4 1 13-38 3z','#dac0d4',berry)+pencil(93,73)+e(159,47,15,15,teal,ink)+p('M152 47h14m-7-7v14','none',cream,2.4);break;
      case 8: art=page(34,45,67,61,'#d2c4d7')+page(102,30,63,58,cream)+p('M65 97Q99 124 139 93m-10 1 11-2-2 10','none',berry,2.7)+p('M66 61Q80 37 109 45','none',teal,2,'stroke-dasharray="3 4"')+p('m106 40 6 6-8 4','none',teal,2);break;
      case 9: art=book(39,55,78,47,'#d7c6dc')+'<g transform="rotate(-12 103 60)">'+rule(45,49,113)+p('M54 48V35h8v14m66 0V36h8v12m-8 15v23l-8 7V62m-58 0v24l8 6V62',lilac,ink,2)+rect(117,44,22,22,'#bfc9bd')+'</g>'+circular(151,89,17);break;
      case 10: art='<g transform="rotate(-9 74 71)">'+page(27,47,64,60,'#c8c5dc')+'</g>'+p('M74 49Q81 32 101 33l-6-5m6 5-6 5','none',teal,2)+page(91,42,68,62,cream)+e(153,98,12,12,berry,ink)+p('M147 98h12m-6-6v12','none',cream,2);break;
      case 11: art=book(35,37,74,69,'#d3c1d5')+p('M95 75h50l-4 31H101z','#a1b9ae')+p('M91 73h58m-43-5h26','none',ink,3)+a(4,i=>p('M'+(104+9*i)+' 80v18','none',teal,1.3))+p('M116 51q15-16 34-2t-2 30m5-9-5 9-8-6','none',berry,2.7)+branch;break;
      case 12: art=page(33,45,64,60,cream)+cog(114,72,25)+cog(147,43,16)+p('M105 40q16-12 30-4m-2-7 4 7-8 2','none',teal,1.9);break;
      case 13: art=book(30,52,62,53,'#e0b7c6')+p('M82 81Q103 79 112 61t31-21m-41 34q20 9 41 4m-32-14q12-7 32-7','none',teal,3)+a(3,i=>{let y=[32,48,67][i];return rect(138,y,26,18,[cream,'#d3c6e1','#d7e3d4'][i])+p('M143 '+(y+6)+'h15m-15 5h9','none',ink,.8)})+e(80,81,5,5,berry,ink);break;
      default: art=p('M30 43h39l7 8h62l7 51H37z','#c991a6')+book(55,33,70,59)+p('M37 66l107-6-7 45-102 5z','#d8b5c7')+rect(60,75,48,15,cream)+p('M67 82h32', 'none',berry,1.4)+pencil(119,99)+branch;
    }
    const pkt=(x,y,w=59,h=40,color=cream)=>rect(x,y,w,h,color)+p('M'+x+' '+(y+5)+'l'+(w/2)+' '+(h/2)+' '+(w/2)+' -'+(h/2),'none',ink,1.2)+p('M'+x+' '+(y+h)+'l'+(w/3)+' -'+(h/3)+'m'+(w/3)+' 0 '+(w/3)+' '+(h/3),'none',ink,.9)+e(x+w/2,y+h*.58,4,4,berry,ink,1);
    const clipboard=(x,y,w=59,h=66,color=cream)=>rect(x+3,y+3,w,h,'#ba9dac',ink,3)+rect(x,y,w,h,color,ink,3)+rect(x+w*.32,y-4,w*.38,10,lilac,ink,3)+a(4,i=>rect(x+8,y+14+i*11,4,4,'none',teal,1)+p('M'+(x+17)+' '+(y+16+i*11)+'h'+(w-25-(i%2)*6),'none',ink,.9));
    const abacus=(x,y,w=90,h=55)=>rect(x,y,w,h,cream,ink,3)+a(4,i=>p('M'+(x+7)+' '+(y+9+i*11)+'h'+(w-14),'none',ink,1)+a(4,j=>e(x+11+((i*3+j)%8)*8,y+9+i*11,3.3,4.3,[rose,teal,lilac,sun][i],ink,.8)))+p('M'+(x+5)+' '+(y+h)+'v6m'+(w-10)+' -6v6','none',ink,2);
    const ticket=(x,y,w=79,h=32,col=cream)=>p('M'+(x+4)+' '+y+'h'+(w-8)+'q0 5 4 5v'+(h-10)+'q-4 0-4 5h-'+(w-8)+'q0-5-4-5v-'+(h-10)+'q4 0 4-5z',col)+p('M'+(x+w-21)+' '+(y+4)+'v'+(h-8),'none',ink,1,'stroke-dasharray="2 2"')+a(5,i=>p('M'+(x+w-17+i*2.4)+' '+(y+8)+'v'+(h-16),'none',ink,i%2?1.3:.7))+p('M'+(x+8)+' '+(y+11)+'h'+(w-39)+'m-'+(w-39)+' 7h'+(w-50),'none',berry,1.1);
    const sand=(x,y)=>p('M'+x+' '+y+'h37q-2 19-15 27 13 8 15 29h-37q1-20 14-29-13-8-14-27z',cream,ink,1.5)+p('M'+(x+6)+' '+(y+10)+'h25q-4 10-13 16-9-6-12-16z',sun,sun,.8)+p('M'+(x+4)+' '+(y+53)+'q8-10 14-13 10 5 16 13z',sun,sun,.8)+p('M'+(x+18)+' '+(y+26)+'v14','none',sun,1.4)+rect(x-4,y-4,45,5,lilac,ink,2)+rect(x-4,y+54,45,5,lilac,ink,2);
    const stamp=(x,y)=>p('M'+(x+12)+' '+(y+31)+'q6-6 3-13-5-12 5-15 11-4 16 4 4 6-1 13-4 6 1 11z',rose)+p('M'+x+' '+(y+35)+'q22-10 47 0l2 9-49 1z',sun)+rect(x-1,y+45,51,5,ink,ink,1)+hatch(x+6,y+36,7);
    const folds=(x,y)=>p('M'+x+' '+(y+10)+'l28-9 26 7 29-8 6 48-29 10-25-9-28 9z',cream)+p('M'+(x+28)+' '+(y+1)+'l7 48m19-41 6 50','none',blue,1)+p('M'+(x+7)+' '+(y+37)+'q19-19 34-8t33-17','none',teal,2.3,'stroke-dasharray="3 3"')+e(x+71,y+13,4,4,berry,ink,1)+a(5,i=>p('M'+(x+6+i*12)+' '+(y+15+i%3*7)+'q4-5 9-1','none','#b5aa9a',.85));
    const globe=(x,y,r)=>e(x,y,r,r,'#c0d6cc',ink,1.8)+e(x,y,r*.48,r,'none',teal,1)+a(3,i=>p('M'+(x-r+2)+' '+(y-10+i*10)+'q'+(r-2)+' '+(i===1?0:6)+' '+(2*r-4)+' 0','none',teal,.9))+p('M'+(x-r-3)+' '+(y-r*.7)+'q-6 24 12 35t32-6m-23 10v9m-13 0h27','none',ink,2.4);
    const cutPaper=(x,y)=>p('M'+x+' '+y+'l50-5 4 48-50 4z','#c6c5d9')+p('M'+(x+12)+' '+(y-5)+'l50-5 5 45-50 5z',cream)+a(4,i=>p('M'+(x+20)+' '+(y+6+i*8)+'l'+(29-i%2*6)+'-3','none',blue,.9));
    const binder=(x,y)=>p('M'+x+' '+(y+10)+'l17-10 30 2 8 8 38-2 5 47-88 6z','#ddb8c7')+p('M'+(x+4)+' '+(y+19)+'l85-6-4 42-76 6z',rose)+rect(x+24,y+28,39,13,cream,ink,1)+p('M'+(x+30)+' '+(y+34)+'h24','none',berry,1);
    const baseRing=(x,y,r)=>e(x,y,r,r*.52,cream,ink,1.7)+e(x,y,r-5,(r-5)*.52,'none',teal,1.1)+a(15,i=>{const n=i*Math.PI/7.5;return p('M'+(x+(r-6)*Math.cos(n))+' '+(y+(r-6)*.52*Math.sin(n))+'l'+(4*Math.cos(n))+' '+(2*Math.sin(n)),'none',ink,.8)});
    const markers=(x,y,n=5,orientation=0)=>a(n,i=>{const dx=x+(orientation?i*9:i*13),dy=y+(orientation?i*3:0);return p('M'+dx+' '+dy+'v13','none',ink,1.2)+p('M'+dx+' '+dy+'l8 2-8 4z',[rose,teal,lilac,sun][i%4],ink,.7)});
    const sunDial=()=>baseRing(93,84,49)+p('M68 87l34-46 2 47z','#d4afcc',ink,1.7)+p('M102 41l7 45-5 2z',berry,ink,1.1)+hatch(60,98,13)+e(148,35,13,13,sun,ink,1.1)+a(9,i=>{const n=i*Math.PI*2/9;return p('M'+(148+17*Math.cos(n))+' '+(35+17*Math.sin(n))+'l'+(5*Math.cos(n))+' '+(5*Math.sin(n)),'none',ink,1)});
    const plumb=(x,y)=>p('M'+x+' '+y+'q14-14 24 0m-12-5v34','none',ink,1.6)+p('M'+(x+12)+' '+(y+29)+'l8 11-8 11-8-11z',teal,ink,1.2);
    const twist=(x,y)=>p('M'+x+' '+y+'q19-25 39-5t17 25m-5-6 5 6 5-7','none',berry,2.1);
    const byConcept=[
      [],
      [null,()=>sunDial()+branch,()=>book(28,49,63,56,lilac)+clipboard(84,28,65,69)+pencil(121,104),()=>e(54,55,18,18,sun,ink)+p('M24 78q32-31 64 0t77 0v25H24z','#c9d8c5')+p('M27 91q33-28 69-2t63-4','none',teal,1.4)+circular(129,54,20)+markers(63,94,4),()=>ticket(39,70,86,28,lilac)+ticket(49,51,90,32,'#e6b6c4')+ticket(60,31,92,34,cream)+circular(145,85,17)],
      [null,()=>page(32,59,51,43,'#c6d8c8')+page(65,34,60,53,cream)+page(112,57,51,44,'#d6c6da')+rule(58,102,85),()=>folds(37,44)+ticket(97,76,65,25,'#d2c4da')+markers(112,49,3),()=>binder(40,40)+clipboard(102,50,57,58)+pencil(34,103),()=>abacus(35,45,87,56)+sand(132,44)],
      [null,()=>clipboard(35,35,71,71)+rule(96,71,66)+pencil(105,101),()=>abacus(40,42,99,59)+markers(109,30,3),()=>folds(37,39)+page(105,60,55,47,'#edd5b0'),()=>rule(35,72,112)+a(7,i=>rect(41+i*15,46+i%3*2,10,20,[rose,teal,lilac,sun][i%4],ink,2))+pencil(108,107)],
      [null,()=>binder(31,48)+ticket(87,38,67,27,'#ddd1df')+ticket(99,65,68,28,cream),()=>abacus(36,45,95,58)+e(149,62,15,15,rose,ink)+hatch(133,89,7),()=>folds(26,45)+folds(72,56)+markers(97,38,4),()=>folds(37,49)+markers(54,52,5,1)+circular(149,77,20)],
      [null,()=>clipboard(36,32,72,72)+rule(110,82,55)+pencil(105,65),()=>clipboard(29,38,63,65)+sand(107,42)+branch,()=>binder(33,42)+book(99,43,61,55,cream)+markers(113,36,3),()=>ticket(32,72,75,27,lilac)+ticket(48,53,80,28,rose)+ticket(73,36,82,32,cream)+pencil(112,100)],
      [null,()=>folds(24,47)+globe(131,64,24)+pencil(76,105),()=>ticket(30,60,94,34,cream)+pencil(86,53)+circular(149,82,19),()=>page(29,45,61,58,cream)+clipboard(95,31,62,67)+markers(69,95,3),()=>rule(25,76,145)+plumb(82,36)+circular(144,54,17)],
      [null,()=>book(33,44,77,58,cream)+p('M105 72l21-43 10 5-20 43-11 4z',lilac)+p('M105 81l7-5-4-3z',ink)+rect(128,79,26,24,'#b4c9c3')+rect(134,73,14,7,ink),()=>clipboard(39,28,75,76)+rule(109,75,52)+pencil(113,103),()=>sand(54,39)+rule(86,79,73)+markers(104,54,3),()=>ticket(30,68,75,28,lilac)+ticket(51,50,81,32,rose)+ticket(82,33,76,31,cream)+stamp(116,69)],
      [null,()=>clipboard(27,38,70,65)+circular(123,63,25)+markers(113,97,3),()=>rule(23,75,142)+plumb(78,32)+p('M119 51h29m-8-6 8 6-8 6','none',berry,2),()=>page(37,34,78,72,cream)+ticket(95,71,65,27,'#d1c0d6')+markers(124,49,2),()=>page(26,47,57,52,'#d4c5da')+page(107,39,61,56,cream)+twist(69,51)],
      [null,()=>sand(36,39)+a(3,i=>rect(90+i*19,76-i*13,13,27+i*13,[teal,lilac,rose][i]))+rule(84,102,76),()=>circular(56,66,22)+circular(145,66,22)+rule(58,92,85)+p('M82 61h37m-6-4 6 4-6 4','none',berry,2),()=>rule(23,78,149)+plumb(94,31)+rect(128,72,16,26,rose)+hatch(39,98,16),()=>book(32,49,74,52,cream)+sand(127,40)+p('M91 43h28m-7-5 7 5-7 5','none',teal,2)],
      [null,()=>page(29,41,67,62,cream)+a(3,i=>e(51+i*11,74+i%2*8,4,4,rose,berry))+stamp(111,56),()=>cutPaper(34,44)+clipboard(102,32,56,67)+pencil(63,105),()=>page(25,49,59,53,'#d5c6dd')+page(108,41,62,55,cream)+twist(69,54),()=>binder(31,43)+pkt(103,62,57,37,'#ddd0dc')+p('M109 43q12-12 22-2l-7 7q-7 6-12 1l8-9','none',teal,2.1)],
      [null,()=>ticket(26,56,61,31,'#d4c4d5')+ticket(107,54,61,31,cream)+p('M77 98q24 17 43 0m-6 0 7-2-2 8','none',teal,2)+pencil(76,47),()=>clipboard(34,31,76,72)+p('M47 66h48','none',berry,2.5)+stamp(119,58),()=>binder(26,47)+cutPaper(105,47)+p('M80 92q14 8 26 1','none',teal,2,'stroke-dasharray="3 3"'),()=>clipboard(40,31,72,72)+circular(136,75,22)+p('M121 52q23-10 37 10m0-9v10l-9-3','none',berry,2)],
      [null,()=>ticket(23,70,112,28,cream)+pencil(42,59)+cog(148,63,19),()=>page(30,40,73,66,cream)+circular(133,73,23)+markers(117,39,2),()=>folds(32,44)+markers(43,53,5,1)+pencil(107,100),()=>cog(62,68,25)+cog(110,59,20)+cog(146,82,17)+rule(47,105,98)],
      [null,()=>p('M27 80q34 1 55-26t81 5M80 58q35 35 74 28','none',teal,3)+a(6,i=>e(39+i*23,80-[1,8,24,36,33,23][i],5,5,i>1?rose:cream,ink,1.2))+ticket(93,95,61,20,cream),()=>clipboard(39,29,75,76)+clipboard(111,49,49,52,'#d3c6dc')+pencil(82,104),()=>folds(27,47)+markers(56,55,4)+page(111,45,51,53,cream),()=>book(27,50,67,55,lilac)+ticket(76,37,83,32,cream)+p('M67 55q13-23 31-20m-7-5 8 5-5 7','none',berry,2)],
      [null,()=>binder(28,48)+clipboard(90,30,65,65)+pencil(109,107),()=>clipboard(34,29,80,75)+pencil(95,85)+circular(145,54,16),()=>a(3,i=>{const x=30+i*49;return rect(x,48,41,47,[cream,'#c4d8c6','#e5c4b6'][i])+e(x+20,65,8,8,[lilac,teal,rose][i],ink)+p('M'+(x+8)+' 82h25','none',ink,1.1)})+rule(55,102,87),()=>binder(24,51)+p('M108 73l19-28m-19 28 25 6m-25-6 31 28','none',teal,2)+a(3,i=>ticket(126,[31,59,86][i],44,16,[cream,'#cfbfdb','#c5d9ce'][i]))]
    ];
    if(v>0)art=byConcept[id][v]();
    return '<svg class="cc-plate '+kind+'" viewBox="0 0 200 125" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+e(110+v*5,50,45,35,'#f1dfcc')+p('M20 100q45-17 96-4t65 6','none','#b7b3aa',.8)+hatch(41,111,17)+shadow+art+'</svg>';
  }
  function heroArt(c,id,v,caption='') {return '<div class="cc-art-panel">'+plate(c,id,v)+(caption?'<span>'+esc(caption)+'</span>':'')+'</div>'}
  function dial(c,s,date) {
    const events=entries(s,date), start=480,end=1200, selectedEvent=selected(s);
    const arc=(t,r)=>{const a=2*Math.PI*(t-start)/(end-start)-Math.PI/2;return [124+r*Math.cos(a),115+r*Math.sin(a)]};
    const ring=(a,b,r)=>{let x=arc(a,r),y=arc(b,r);return 'M'+x.join(',')+' A'+r+','+r+' 0 '+(b-a>(end-start)/2?1:0)+',1 '+y.join(',')};
    return '<div class="cc-dial-wrap"><svg viewBox="0 0 248 230" role="group" aria-label="Study day from 08:00 through 20:00"><circle cx="124" cy="115" r="82" fill="none" stroke="var(--lc-line)" stroke-width="14"/>'+Array.from({length:48},(_,i)=>{const q=arc(start+15*i,94),f=arc(start+15*i,i%4?96:101);return '<path d="M'+q.join(' ')+'L'+f.join(' ')+'" stroke="var(--lc-muted)" stroke-width="'+(i%4?.7:1.6)+'"/>'}).join('')+[['08',124,11],['11',237,119],['14',124,227],['17',11,119]].map(([label,x,y])=>'<text class="axis" x="'+x+'" y="'+y+'" text-anchor="middle">'+label+'</text>').join('')+events.filter(e=>e.start<end&&e.end>start).map(e=>'<path role="button" tabindex="0" data-cc="event" data-val="'+esc(e.id)+'" aria-label="'+esc(e.title+', '+span(e))+'" d="'+ring(Math.max(start,e.start),Math.min(end,e.end),82)+'" stroke="var(--cc-tone)" class="cc-'+tone(e)+'" stroke-width="'+(e.id===s.selected?18:13)+'" fill="none"/>').join('')+'<text x="124" y="109" text-anchor="middle">'+(selectedEvent?M.clock(selectedEvent.start):fd(date,{weekday:'long'}))+'</text><text x="124" y="132" text-anchor="middle" class="minor">Asia/Kolkata</text></svg><div class="cc-dial-keys">'+events.map(e=>b('<i class="cc-dot"></i><span>'+M.clock(e.start)+' · '+esc(e.title)+'</span>','event',e.id,'cc-legend cc-'+tone(e)+(s.selected===e.id?' on':''))).join('')+'</div></div>';
  }
  function ledger(c,s,items,opt={}) {
    return '<div class="cc-ledger" role="list">'+items.map(e=>'<div role="listitem">'+b('<time>'+esc(opt.showDate?fd(e.date,{day:'numeric',month:'short'}):M.clock(e.start))+'</time><span class="cc-ledger-main"><strong>'+esc(e.title)+'</strong><small>'+esc(e.path)+(opt.showDate?' · '+span(e):'')+'</small></span><span class="cc-duration">'+M.duration(e.end-e.start)+'</span>','event',e.id,'cc-ledger-row cc-'+tone(e)+(s.selected===e.id?' on':''))+'</div>').join('')+'</div>';
  }
  const helpLine=(icon,msg,c)=>'<div class="cc-help">'+ico(c,icon,15)+'<span>'+esc(msg)+'</span></div>';
  function gapList(c,s,date,opt={}) {
    const minutes=opt.len??25;
    const free=M.gaps(occupied(s,date).filter(e=>!opt.exclude||e.id!==opt.exclude),opt.min??540,opt.max??1080).filter(g=>g.end-g.start>=minutes).slice(0,opt.num??4);
    if(!free.length)return '<div class="cc-open"><small>No opening of '+M.duration(minutes)+' in this period.</small></div>';
    return '<div class="cc-gap-list">'+free.map(g=>b('<span>'+ico(c,'clock',15)+' '+span(g)+'</span><small>'+M.duration(g.end-g.start)+' open</small>',opt.action||'free',date+'|'+g.start+'|'+g.end,'cc-gap'+(s.draft.date===date&&s.draft.start===g.start?' on':''))).join('')+'</div>';
  }
  function dayAccount(c,s,date) {
    const rows=entries(s,date);
    const groups=[['Completed study',rows.filter(e=>e.kind==='study'&&e.status==='Completed'),'sage'],['Planned study',rows.filter(e=>e.kind==='study'&&e.status!=='Completed'),'berry'],['Personal and busy',rows.filter(e=>e.kind!=='study'),'gold']];
    const vals=groups.map(([name,items,t])=>({name,items,t,minutes:items.reduce((n,e)=>n+e.end-e.start,0)})),total=vals.reduce((a,e)=>a+e.minutes,0);
    return '<div class="cc-day-account"><div class="cc-account-band">'+vals.filter(q=>q.minutes).map(q=>'<span class="cc-'+q.t+'" style="width:'+q.minutes/total*100+'%"></span>').join('')+'</div><div class="cc-account-legend">'+vals.map(q=>'<div class="cc-'+q.t+'"><span><i></i>'+q.name+'</span><strong>'+M.duration(q.minutes)+'</strong><small>'+q.items.length+' '+(q.items.length===1?'block':'blocks')+'</small></div>').join('')+'</div></div>';
  }
  function pathLoad(c,s,date) {
    const list=entries(s,date),end=M.shiftDate(M.weekStart(date),6);
    return '<div class="cc-path-load">'+paths.map((path,i)=>{
      const today=list.filter(e=>e.path===path),minutes=today.reduce((m,e)=>m+e.end-e.start,0);
      const next=s.entries.filter(e=>e.path===path&&e.date>date&&e.date<=end).sort((a,b)=>a.date.localeCompare(b.date)||a.start-b.start)[0];
      return '<div class="cc-'+['berry','blue','violet'][i]+'"><span class="cc-path-title"><i class="cc-dot"></i>'+esc(path)+'</span><h3>'+M.duration(minutes)+'</h3><small>'+today.length+' '+(today.length===1?'block':'blocks')+' today</small>'+(next?b('<span>'+esc(next.title)+'</span><small>'+fd(next.date,{weekday:'short'})+' · '+M.clock(next.start)+'</small>','inspect',next.id,'cc-next-path'):'<span class="cc-path-open">No later block this week</span>')+'</div>';
    }).join('')+'</div>';
  }
  function availabilityDays(c,s,dates) {
    return '<div class="cc-availability-days">'+dates.map(date=>{
      const xs=entries(s,date),gaps=M.gaps(occupied(s,date),540,1080),open=gaps.reduce((n,g)=>n+g.end-g.start,0);
      const longest=gaps.reduce((best,g)=>!best||g.end-g.start>best.end-best.start?g:best,null);
      const line=xs.filter(e=>e.start<1080&&e.end>540).map(e=>'<span class="cc-'+tone(e)+'" style="left:'+(Math.max(540,e.start)-540)/540*100+'%;width:'+(Math.min(1080,e.end)-Math.max(540,e.start))/540*100+'%"></span>').join('');
      return '<div class="cc-availability-row">'+b('<strong>'+fd(date,{weekday:'long'})+'</strong><small>'+fd(date,{month:'short',day:'numeric'})+'</small>','day',date,'cc-availability-date'+(s.anchor===date?' on':''))+'<div><div class="cc-availability-axis"><small>09:00</small><small>13:30</small><small>18:00</small></div><div class="cc-available-track">'+line+(longest?'<i style="left:'+(longest.start-540)/540*100+'%;width:'+(longest.end-longest.start)/540*100+'%"></i>':'')+'</div></div><small>'+M.duration(open)+' free</small></div>';
    }).join('')+'</div>';
  }
  function renderDay(c,s,v) {
    const arr=entries(s,s.anchor),title=fd(s.anchor,{weekday:'long',day:'numeric',month:'long'}), aside=appointment(c,s);
    if(v===0) return datePage(c,s,'',section(title,timeline(c,s,[s.anchor],{start:480,end:1080}),daySummary(c,s,s.anchor)),aside+heroArt(c,1,v));
    if(v===1) return datePage(c,s,'',section('Day dial',dial(c,s,s.anchor),tag('08:00–20:00','blue'))+section('Available study time',gapList(c,s,s.anchor,{num:3})),aside+heroArt(c,1,v));
    if(v===2) return datePage(c,s,'',section(title,dayBtns(s,M.weekStart(s.anchor))+ledger(c,s,arr))+section('Time account',dayAccount(c,s,s.anchor)),heroArt(c,1,v)+section('Study notes',daySummary(c,s,s.anchor)+b('Review block details','inspect',s.selected,'cc-secondary')));
    if(v===3) {
      const parts=[['Morning',480,720,'sun'],['Afternoon',720,960,'clock'],['Evening',960,1200,'moon']];
      return '<div class="cc-dayparts">'+parts.map(([name,a,b0,ic],i)=>{const list=arr.filter(e=>e.start>=a&&e.start<b0);return '<section class="cc-part"><div class="cc-part-icon cc-'+['gold','berry','blue'][i]+'">'+ico(c,ic,25)+'</div><h2>'+name+'</h2><small>'+M.clock(a)+'–'+M.clock(b0)+'</small>'+staticRibbon(c,s,list,a,b0)+list.map(e=>eventButton(c,e)).join('')+gapList(c,s,s.anchor,{min:a,max:b0,num:1})+'</section>'}).join('')+'</div>'+section('Study paths today',pathLoad(c,s,s.anchor));
    }
    const active=arr.find(e=>e.id===s.selected)||arr.find(e=>e.start>=840)||arr[0],idx=arr.indexOf(active);
    return datePage(c,s,'',section('Day sequence',(active?'<div class="cc-hero-item">'+plate(c,1,4)+'<div>'+tag(active.status,tone(active))+'<h2>'+esc(active.title)+'</h2><p>'+span(active)+' · '+esc(active.path)+'</p>'+b('Open block '+ico(c,'right',14),'inspect',active.id,'cc-primary')+'</div></div>':'<div class="cc-empty">No blocks planned</div>')+staticRibbon(c,s,arr)+
      '<div class="cc-sequence">'+(arr[idx-1]?eventButton(c,arr[idx-1],{time:'Previous · '+M.clock(arr[idx-1].start)}):'')+(arr[idx+1]?eventButton(c,arr[idx+1],{time:'Following · '+M.clock(arr[idx+1].start)}):'')+'</div>')+section('Time after this block',gapList(c,s,s.anchor,{min:active?.end||540,max:1200,num:3})),section('This date',dayBtns(s,M.weekStart(s.anchor))+daySummary(c,s,s.anchor)));
  }
  function renderThree(c,s,v) {
    const dates=Array.from({length:3},(_,i)=>M.shiftDate(s.windowStart||BASE,i)), sel=s.anchor;
    if(v===0) return datePage(c,s,'',section('Three-day schedule',timeline(c,s,dates,{start:480,end:1080})),appointment(c,s)+heroArt(c,2,v));
    if(v===1) return '<div class="cc-contact">'+dates.map(d=>'<section class="cc-mini-day'+(d===sel?' on':'')+'">'+b('<strong>'+fd(d,{weekday:'long'})+'</strong><small>'+fd(d,{day:'numeric',month:'long'})+'</small>','day',d,'cc-card-select')+staticRibbon(c,s,entries(s,d))+daySummary(c,s,d)+'</section>').join('')+'</div>'+datePage(c,s,'',section(fd(sel,{weekday:'long',day:'numeric',month:'long'}),ledger(c,s,entries(s,sel)))+section('Openings on '+fd(sel,{weekday:'long'}),gapList(c,s,sel,{num:2})),heroArt(c,2,v));
    if(v===2) return section('72-hour ribbon','<div class="cc-long-ribbon">'+dates.map(d=>'<div>'+b(fd(d,{weekday:'short',day:'numeric'}),'day',d,'cc-tiny')+staticRibbon(c,s,entries(s,d),0,1440)+'<small>00:00 → 24:00</small></div>').join('')+'</div>')+datePage(c,s,'',section(fd(sel),dayList(c,s,sel)),heroArt(c,2,v));
    if(v===3) return datePage(c,s,'',section('Day index','<div class="cc-index-tabs">'+dates.map(d=>b(fd(d,{weekday:'long'})+'<small>'+fd(d,{day:'numeric',month:'short'})+'</small>','day',d,'cc-tab'+(d===sel?' on':''))).join('')+'</div>'+dayList(c,s,sel)),heroArt(c,2,v)+daySummary(c,s,sel));
    const ranking=dates.map(d=>({d,g:M.gaps(occupied(s,d),540,1080).sort((a,b)=>(b.end-b.start)-(a.end-a.start))[0]})).filter(x=>x.g&&x.g.end-x.g.start>=5).sort((a,b)=>(b.g.end-b.g.start)-(a.g.end-a.g.start));
    return datePage(c,s,'',section('Longest open windows',(!ranking.length?'<p>All three dates are occupied from 09:00 to 18:00.</p>':'')+'<div class="cc-ranking">'+ranking.map(({d,g})=>b('<span><strong>'+fd(d,{weekday:'long',day:'numeric'})+'</strong><small>'+span(g)+'</small></span><i style="--width:'+(g.end-g.start)/540*100+'%"></i><b>'+M.duration(g.end-g.start)+'</b>','free',d+'|'+g.start+'|'+g.end,'cc-rankrow')).join('')+'</div>')+section('Where the time opens',availabilityDays(c,s,dates)),heroArt(c,2,v)+section(fd(sel),dayList(c,s,sel,3)));
  }
  function weekBands(c,s,ds) {return '<div class="cc-weekbands">'+ds.map(d=>'<div class="cc-weekband"><div>'+b('<b>'+fd(d,{weekday:'short'})+'</b> '+bareDay(d),'day',d,'cc-daylink'+(s.anchor===d?' on':''))+'</div>'+staticRibbon(c,s,entries(s,d))+'<small>'+entries(s,d).length+' blocks</small></div>').join('')+'</div>'}
  function renderWeek(c,s,v) {
    const start=M.weekStart(s.anchor),ds=Array.from({length:7},(_,i)=>M.shiftDate(start,i)), phone=c.device==='phone';
    if(v===0) return datePage(c,s,'',section('Week schedule',(phone?dayBtns(s,start,7):'')+timeline(c,s,phone?ds.slice(Math.min(4,M.weekday(s.anchor)),Math.min(4,M.weekday(s.anchor))+3):ds,{start:480,end:1080}),tag('Asia/Kolkata','blue')),appointment(c,s)+heroArt(c,3,v));
    if(v===1) return datePage(c,s,'',section('Week ledger','<div class="cc-week-ledger">'+ds.map(d=>'<div>'+b('<strong>'+fd(d,{weekday:'short'})+'</strong><small>'+bareDay(d)+'</small>','day',d,'cc-stamp')+'<section>'+staticRibbon(c,s,entries(s,d))+'<p>'+esc(entries(s,d).map(e=>e.title).join(' · ')||'Open day')+'</p></section></div>').join('')+'</div>'),appointment(c,s));
    if(v===2) {
      const matrix=paths.map(path=>'<div class="cc-subject-name"><strong>'+esc(path)+'</strong><small>'+M.duration(s.entries.filter(e=>ds.includes(e.date)&&e.path===path).reduce((a,e)=>a+e.end-e.start,0))+' planned</small></div>'+ds.map(d=>{const items=entries(s,d).filter(e=>e.path===path),e=items[0];return b(e?'<strong>'+M.clock(e.start)+'</strong><span>'+esc(e.title)+'</span>'+(items.length>1?'<small>+'+(items.length-1)+' more</small>':''):'<span class="cc-matrix-empty">—</span>',e?'event':'day',e?.id||d,'cc-matrix-cell '+(e?'cc-'+tone(e)+' active':''),'aria-label="'+esc(path+', '+fd(d)+', '+(e?items.length+' blocks':'no blocks'))+'"')}).join('')).join('');
      return datePage(c,s,'',section('Study paths',(phone?'<div class="cc-scroll-hint">Scroll across all seven dates '+ico(c,'right',12)+'</div>':'')+'<div class="cc-matrix-scroll"><div class="cc-subject-matrix"><b>Path</b>'+ds.map(d=>'<div class="cc-matrix-day"><small>'+fd(d,{weekday:'short'})+'</small><strong>'+bareDay(d)+'</strong></div>').join('')+matrix+'</div></div>')+section('Selected date',ledger(c,s,entries(s,s.anchor))),appointment(c,s)+heroArt(c,3,v));
    }
    if(v===3) {const offset=Math.min(2,M.weekday(s.anchor));const daySlice=phone?ds.slice(offset,offset+3):ds.slice(0,5);return datePage(c,s,'',section('Workweek',(phone?dayBtns(s,start,5):'')+timeline(c,s,daySlice,{start:540,end:1080})),section('Weekend',ds.slice(5).map(d=>b('<strong>'+fd(d,{weekday:'long'})+'</strong><small>'+entries(s,d).length+' planned</small>','day',d,'cc-pickrow')).join('')+dayList(c,s,M.weekday(s.anchor)>4?s.anchor:ds[5],2))+heroArt(c,3,v));}
    return datePage(c,s,'',section('Weekly occupancy',weekBands(c,s,ds)+helpLine('clock','Each strip runs from 08:00 to 18:00.',c))+section(fd(s.anchor),ledger(c,s,entries(s,s.anchor))),heroArt(c,3,v)+daySummary(c,s,s.anchor));
  }
  function renderMonth(c,s,v) {
    const chosen=s.anchor,dates=M.monthDates(s.viewMonth),body=section(fd(chosen),dayList(c,s,chosen,4))+daySummary(c,s,chosen);
    if(v===0 ||v===2) return datePage(c,s,'',section(v===0?'Calendar month':'Planned study minutes',monthNav(c,s)+monthGrid(c,s,{mode:v===2?'heat':'large',names:v===0&&c.device!=='phone'})+(v===2?'<div class="cc-heat-key"><span>None</span><i></i><i></i><i></i><span>Over 90 min</span></div>':'')),body+heroArt(c,4,v));
    if(v===1) {const ms=dates.filter(d=>d.slice(0,7)===s.viewMonth.slice(0,7));return '<div class="cc-index-layout"><section class="cc-dateindex">'+monthNav(c,s)+'<div>'+ms.map(d=>b('<b>'+bareDay(d)+'</b><small>'+fd(d,{weekday:'short'})+'</small>','day',d,'cc-indexdate'+(d===chosen?' on':''))).join('')+'</div></section>'+section(fd(chosen,{weekday:'long',day:'numeric',month:'long'}),dayList(c,s,chosen)+gapList(c,s,chosen,{num:2}))+heroArt(c,4,v)+'</div>';}
    if(v===3) return datePage(c,s,'',section('Weeks in '+fd(s.viewMonth,{month:'long'}),monthNav(c,s)+'<div class="cc-monthbands">'+Array.from({length:6},(_,i)=>'<div><small>'+fd(dates[i*7],{day:'numeric',month:'short'})+'</small>'+dates.slice(i*7,i*7+7).map(d=>b('<strong>'+bareDay(d)+'</strong><i style="--height:'+Math.min(29,4+entries(s,d).length*5)+'px"></i>','day',d,'cc-banddate'+(d===chosen?' on':''))).join('')+'</div>').join('')+'</div>'),body);
    const deadlines=Object.entries(dueMap).filter(([day])=>day.slice(0,7)===s.viewMonth.slice(0,7));
    const monthEnd=new Date(Date.UTC(Number(s.viewMonth.slice(0,4)),Number(s.viewMonth.slice(5,7)),0)).getUTCDate();
    const axis='<div class="cc-milestone-axis"><span>'+fd(s.viewMonth,{month:'short'})+'</span><div>'+[1,8,15,22,monthEnd].map(n=>'<small style="left:'+((n-1)/(monthEnd-1)*100)+'%">'+n+'</small>').join('')+'</div></div>';
    const map=deadlines.map(([d,t],i)=>{const day=bareDay(d),delta=Math.round((Date.parse(d)-Date.parse(BASE))/86400000),p=(day-1)/(monthEnd-1)*100;
      return b('<span class="cc-mile-name"><strong>'+esc(t)+'</strong><small>'+esc([paths[0],paths[1],paths[2],paths[0],paths[1]][i])+'</small></span><span class="cc-mile-scale"><i style="left:'+p+'%"></i></span><span class="cc-mile-date"><strong>'+fd(d,{weekday:'short',day:'numeric'})+'</strong><small>'+(delta===0?'Today':Math.abs(delta)+' days '+(delta>0?'ahead':'ago'))+'</small></span>','day',d,'cc-mile-row'+(chosen===d?' on':''));}).join('');
    return datePage(c,s,'',section(fd(s.viewMonth,{month:'long'})+' deadlines',monthNav(c,s)+axis+'<div class="cc-milestones">'+(map||'<p>No deadlines in this month.</p>')+'</div>')+section(fd(chosen,{weekday:'long',day:'numeric',month:'long'}),dayList(c,s,chosen,2)+(dueMap[chosen]?'<div class="cc-due-detail">'+tag('Due','gold')+'<strong>'+esc(dueMap[chosen])+'</strong></div>':'')),section('Date index',monthGrid(c,s,{compact:true}))+heroArt(c,4,v)+daySummary(c,s,chosen));

  }
  function renderAgenda(c,s,v) {
    const days=Array.from({length:7},(_,i)=>M.shiftDate(s.windowStart||BASE,i)),all=days.flatMap(d=>entries(s,d));
    if(v===0) return datePage(c,s,'',section('Upcoming blocks','<div class="cc-date-spine">'+days.filter(d=>entries(s,d).length).map(d=>'<div class="cc-spine-section"><div class="cc-spine-day">'+fd(d,{weekday:'short'})+'<b>'+bareDay(d)+'</b></div><div>'+entries(s,d).map(e=>eventButton(c,e,{meta:false})).join('')+'</div></div>').join('')+'</div>'),appointment(c,s)+heroArt(c,5,v));
    if(v===1) return datePage(c,s,'',section('Scheduled commitments',ledger(c,s,all,{showDate:true})),appointment(c,s)+heroArt(c,5,v));
    if(v===2) {const a=entries(s,s.anchor),g=M.gaps(occupied(s,s.anchor),540,1080).filter(x=>x.end-x.start>=25).map(x=>({...x,gap:true}));return datePage(c,s,'',section(fd(s.anchor),dayBtns(s,M.weekStart(s.anchor))+'<div class="cc-gap-agenda">'+[...a,...g].sort((x,y)=>x.start-y.start).map(e=>e.gap?b('<span>'+ico(c,'plus',15)+' '+span(e)+'</span><small>'+M.duration(e.end-e.start)+' free</small>','free',s.anchor+'|'+e.start+'|'+e.end,'cc-gap'):eventButton(c,e)).join('')+'</div>'),heroArt(c,5,v)+appointment(c,s));}
    if(v===3) return datePage(c,s,'',section('By study path','<div class="cc-group-paths">'+[...paths,'Personal'].map(path=>'<details '+(s.pathFilter===path||(s.pathFilter==='All paths'&&path===paths[0])?'open':'')+'><summary>'+esc(path)+'<small>'+all.filter(e=>e.path===path).length+' blocks</small></summary>'+ledger(c,s,all.filter(e=>e.path===path),{showDate:true})+'</details>').join('')+'</div>'),heroArt(c,5,v)+appointment(c,s));
    return datePage(c,s,'',section(fd(s.anchor,{weekday:'long',day:'numeric',month:'long'}),dayBtns(s,M.weekStart(s.anchor))+dayList(c,s,s.anchor)),section('Day at a glance',staticRibbon(c,s,entries(s,s.anchor))+daySummary(c,s,s.anchor))+heroArt(c,5,v));
  }
  function renderJump(c,s,v) {
    let choices='';
    if(v===0)choices=monthNav(c,s)+monthGrid(c,s,{mode:'large'});
    if(v===1){const year=s.viewMonth.slice(0,4);choices='<div class="cc-year">'+Array.from({length:12},(_,i)=>{const m=year+'-'+String(i+1).padStart(2,'0')+'-01';return b('<strong>'+fd(m,{month:'short'})+'</strong><span class="cc-minical-dots">'+M.monthDates(m).map(d=>'<i class="'+(d.slice(0,7)!==m.slice(0,7)?'outside':entries(s,d).length?'marked':'')+'"></i>').join('')+'</span>','pick-month',m,'cc-year-month'+(m.slice(0,7)===s.viewMonth.slice(0,7)?' on':''))}).join('')+'</div>'+monthNav(c,s)+monthGrid(c,s,{compact:true});}
    if(v===2)choices='<div class="cc-command">'+ico(c,'calendar',24)+field('Date',input('date-input',s.dateInput,'date'))+b('Preview date','preview-date','','cc-primary')+'</div>'+weekBands(c,s,Array.from({length:7},(_,i)=>M.shiftDate(M.weekStart(s.anchor),i)));
    if(v===3)choices=monthNav(c,s)+'<div class="cc-week-choices">'+Array.from({length:6},(_,i)=>{const d=M.monthDates(s.viewMonth)[i*7];return b('<span>'+fd(d,{day:'numeric',month:'short'})+' – '+fd(M.shiftDate(d,6),{day:'numeric',month:'short'})+'</span>'+ico(c,'right'),'week-begin',d,'cc-pickrow'+(M.weekStart(s.anchor)===d?' on':''))}).join('')+'</div>'+dayBtns(s,M.weekStart(s.anchor));
    if(v===4)choices='<div class="cc-offsets">'+[[-7,'Previous week'],[-1,'Yesterday'],[1,'Tomorrow'],[7,'Next week'],[30,'In 30 days']].map(([n,k])=>b('<b>'+(n>0?'+':'')+n+'</b><span>'+k+'</span><small>'+fd(M.shiftDate(BASE,n))+'</small>','day',M.shiftDate(BASE,n),'cc-offset'+(s.anchor===M.shiftDate(BASE,n)?' on':''))).join('')+'</div>'+field('Exact date',input('date-input',s.dateInput,'date'))+b('Preview date','preview-date','','cc-secondary');
    if(v===4){
      const date=s.anchor;
      return datePage(c,s,'',section('Jump from '+fd(BASE),choices)+section('Destination agenda',ledger(c,s,entries(s,date))+(entries(s,date).length?'':'<p>No scheduled blocks on this date.</p>'),tag(fd(date),'blue')),heroArt(c,6,v)+section(fd(date,{weekday:'long',day:'numeric',month:'long'}),daySummary(c,s,date)+b('Open day '+ico(c,'right',14),'go-day','','cc-primary'))+section('Open study time',gapList(c,s,date,{num:2})));
    }
    return datePage(c,s,'',section(c.concept?.variants?.[v]?.name||concepts[5].variants[v].name,choices),heroArt(c,6,v)+section('Destination','<div class="cc-destination"><h3>'+fd(s.anchor,{weekday:'long',day:'numeric',month:'long'})+'</h3>'+daySummary(c,s,s.anchor)+b('Show agenda '+ico(c,'right',14),'jump-agenda','','cc-primary')+'</div>')+(s.showAgenda?section('Day agenda',dayList(c,s,s.anchor)):''));
  }
  const presetLengths=[25,50,90,120];
  function timeFields(s,opts={}) {const d=s.draft;return '<div class="cc-fields">'+(opts.title?field('Block title',input('title',d.title,'text','maxlength="120"')):'')+(opts.date!==false?field('Date',input('draft-date',d.date,'date')):'')+field('Start',input('draft-start',M.clock(d.start),'time'))+(opts.end===false?'':field('End',input('draft-end',fieldTime(d.end),'time')))+(opts.kind?field('Type',select('block-kind',blockKindName(d.kind),['Study','Busy','Personal'])):'')+(opts.path&&d.kind==='study'?field('Study path',select('draft-path',d.path,paths)):'')+'</div>'}
  function lengths(s) {return '<div class="cc-preset">'+presetLengths.map(n=>b(M.duration(n),'length',n,'cc-choice'+(s.draft.end-s.draft.start===n?' on':''))).join('')+'</div>'}
  function draftCard(c,s,label='Draft time') {const d=s.draft;if(d.allDay)return '<div class="cc-draft-card">'+caps('All-day preview')+'<h3>'+esc(d.title||'Untitled event')+'</h3><p>'+esc(rangeLabel(d))+'</p>'+tag(d.availability||'Free','blue')+'</div>';return '<div class="cc-draft-card">'+caps(label)+'<h3>'+esc(d.title||'Untitled block')+'</h3><p>'+fd(d.date)+' · '+span(d)+'</p>'+tag(M.duration(d.end-d.start),'berry')+tag(d.path,'blue')+'</div>'}
  function buttons(c,s,label,action='commit') {return '<div class="cc-actions" data-core-editor-actions>'+b(esc(label)+' '+ico(c,'check',15),action,'','cc-primary')+(s.last?'':b('Reset','reset-draft','','cc-secondary'))+'</div>'}
  function afterCommit(c,s) {return s.last?'<div class="cc-result" role="status">'+ico(c,'check',18)+'<div><strong>'+esc(s.last)+'</strong><small>'+esc(s.lastDetail||'Calendar preview updated.')+'</small></div>'+b('Undo','undo','','cc-tiny')+'</div>':''}
  function artAside(c,s,id,v,extra='') {
    return '<section class="cc-instrument">'+heroArt(c,id,v)+draftCard(c,s,id===7?'New study block':id===10?'Independent copy':id===12?'Series preview':[8,9].includes(id)?(s.last&&s.draft.date===currentSource(s).date&&s.draft.start===currentSource(s).start&&s.draft.end===currentSource(s).end?'Saved time block':'Draft preview'):'Selected time block')+extra+contextDay(c,s,id)+'</section>';
  }
  function editorsHeader(c,s,kind) {return '<div class="cc-editor-header">'+tag(kind,'berry')+'<span>'+fd(s.draft.date,{weekday:'long',day:'numeric',month:'short'})+'</span></div>'}
  function candidateList(c,s,act='candidate') {
    const original=currentSource(s),dur=original.end-original.start;
    const candidates=[0,1,2,3].flatMap(i=>{const date=M.shiftDate(s.windowStart||BASE,i),free=M.gaps(occupied(s,date).filter(e=>e.id!==sourceBlock.id),540,1080).filter(g=>g.end-g.start>=dur);if(!free.length)return [];const range=free[i%free.length];return [{date,start:range.start,end:range.start+dur}];});
    if(!candidates.length)return '<p>No opening in the next four days fits this block. Choose another date below.</p>';
    return '<div class="cc-candidates">'+candidates.map(e=>b('<span class="cc-date-tile"><small>'+fd(e.date,{weekday:'short'})+'</small><b>'+bareDay(e.date)+'</b></span><span><strong>'+span(e)+'</strong><small>'+M.duration(dur)+' open · '+fd(e.date,{month:'long',day:'numeric'})+'</small></span>'+ico(c,'right',16),act,e.date+'|'+e.start+'|'+e.end,'cc-candidate'+(s.draft.date===e.date&&s.draft.start===e.start?' on':''))).join('')+'</div>';
  }
  function timingDrawing(c,s,items,labels,options={}) {
    if(items.some(e=>e.end<=e.start))return '<p class="cc-conflict">Choose an end time after the start to preview this interval.</p>';
    const narrow=c.device==='phone',w=narrow?340:740,h=options.tall?244:199;
    const left=narrow?48:85,right=narrow?12:28,available=w-left-right;
    const minTime=Math.min(...items.map(e=>e.start)),maxTime=Math.max(...items.map(e=>e.end));
    const step=maxTime-minTime>300?120:maxTime-minTime>140?60:30;
    let lo=Math.max(0,Math.floor((minTime-15)/step)*step),hi=Math.min(1440,Math.ceil((maxTime+25)/step)*step);
    if(hi-lo<90)hi=Math.min(1440,lo+90);
    const x=t=>left+(t-lo)/(hi-lo)*available, yAxis=35, yRows=items.map((_,i)=>64+i*(options.tall?64:48));
    const lines=[],tickLabels=[];
    for(let t=lo;t<=hi;t+=step/2){const major=t%step===0;
      lines.push('<path d="M'+x(t)+' '+(yAxis-3)+'V'+(h-29)+'" stroke="var(--lc-line)" opacity="'+(major?.8:.4)+'" stroke-width="'+(major?1:.6)+'"/>');
      if(major)tickLabels.push('<text x="'+x(t)+'" y="19" text-anchor="'+(t===lo?'start':t===hi?'end':'middle')+'" class="cc-svg-label">'+M.clock(t)+'</text>');
    }
    const axis='<path d="M'+left+' '+yAxis+'H'+(w-right)+'" stroke="var(--lc-muted)" stroke-width=".8"/>';
    const marks=items.map((e,i)=>{const px=x(e.start),width=x(e.end)-px,y=yRows[i],color=i===0&&items.length>1?'var(--lc-blue)':'var(--lc-accent)',fill=i===0&&items.length>1?'var(--lc-blue-soft)':'var(--lc-soft)';
      const label=labels[i],minLabel=M.clock(e.start)+'–'+M.clock(e.end);
      return '<text x="3" y="'+(y+14)+'" class="cc-svg-row">'+esc(label)+'</text><rect x="'+left+'" y="'+y+'" width="'+available+'" height="19" rx="2" fill="var(--lc-sunken)" opacity=".56"/><rect x="'+px+'" y="'+y+'" width="'+width+'" height="19" rx="3" fill="'+fill+'" stroke="'+color+'" stroke-width="1.6"/><path d="M'+px+' '+(y-4)+'v27m'+width+' -27v27" stroke="'+color+'" stroke-width="1.8"/>'+
        (width>90?'<text x="'+(px+width/2)+'" y="'+(y+13.2)+'" text-anchor="middle" fill="'+color+'" class="cc-svg-time">'+minLabel+'</text>':'')+
        '<text x="'+Math.min(w-right-2,Math.max(left+2,px))+'" y="'+(y+34)+'" class="cc-svg-note">'+esc(fd(e.date,{weekday:'short',day:'numeric',month:'short'}))+' · '+M.duration(e.end-e.start)+'</text>';
    }).join('');
    let delta='';
    if(items.length===2){const first=items[0],last=items[1],dx=options.type==='resize'?last.end-first.end:last.start-first.start,days=Math.round((Date.parse(last.date)-Date.parse(first.date))/86400000),msg=options.type==='resize'?(dx===0?'Same duration':(dx>0?'+':'−')+M.duration(Math.abs(dx))+' at the end'):days?Math.abs(days)+' '+(Math.abs(days)===1?'day':'days')+' '+(days>0?'later':'earlier'):dx?M.duration(Math.abs(dx))+' '+(dx>0?'later':'earlier'):'Same start time';
      delta='<text x="'+(w-right)+'" y="'+(h-8)+'" text-anchor="end" class="cc-svg-stat">'+esc(msg)+'</text>';}
    return '<figure class="cc-time-drawing"><figcaption><strong>'+esc(options.title||'Time comparison')+'</strong><span>Asia/Kolkata</span></figcaption><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(items.map((e,i)=>labels[i]+' '+fd(e.date)+' '+span(e)).join('. '))+'">'+lines.join('')+tickLabels.join('')+axis+marks+delta+'</svg></figure>';
  }
  function paired(c,s,source,changed,labels=['Original','Preview']) {
    const id=c.spec?.id||0;
    const shortLabels=[labels[0]==='This week'?'Source':labels[0],labels[1]==='Copy to'?'Copy':labels[1]];
    return timingDrawing(c,s,[source,changed],shortLabels,{type:id===9?'resize':'move',tall:true,title:id===9?'Duration comparison':id===10?'Source and copy':'Time placement'});
  }
  function contextDay(c,s,id) {
    if(s.draft.allDay){const d=s.draft,count=Math.round((Date.parse(d.endDateExclusive)-Date.parse(d.date))/86400000);return '<div class="cc-neighbors">'+caps('Calendar dates')+'<strong>'+count+' '+(count===1?'day':'days')+'</strong><p>'+esc(fd(d.date,{weekday:'long',day:'numeric',month:'short'}))+' through '+esc(fd(M.shiftDate(d.endDateExclusive,-1),{weekday:'long',day:'numeric',month:'short'}))+'</p></div>';}
    const d=s.draft,orig=currentSource(s),sourceItems=occupied(s,d.date).filter(e=>e.id!==orig.id || id===7||id===10);
    const overlap=sourceItems.filter(e=>M.overlap(e,d)>0),previous=sourceItems.filter(e=>e.end<=d.start).sort((a,b)=>b.end-a.end)[0],next=sourceItems.filter(e=>e.start>=d.end).sort((a,b)=>a.start-b.start)[0];
    const neighbors=[previous?{label:'Before',e:previous}:null,next?{label:'After',e:next}:null].filter(Boolean);
    return '<div class="cc-neighbors">'+(overlap.length?'<p class="cc-conflict">'+ico(c,'clock',14)+' Overlaps '+esc(overlap[0].title)+' by '+M.duration(M.overlap(overlap[0],d))+'</p>':'')+
      (neighbors.length?'<div class="cc-neighbor-title">Around this block</div>'+neighbors.map(({label,e})=>'<div class="cc-neighbor"><span>'+label+'</span><div><strong>'+esc(e.title)+'</strong><small>'+span(e)+'</small></div></div>').join(''):'<div class="cc-neighbor-title">No adjacent blocks on this date</div>')+'</div>';
  }
  function localDayRuler(c,s,id) {
    const d=s.draft;if(d.end<=d.start)return '<p class="cc-conflict">Choose an end time after the start to preview this interval.</p>';
    const items=entries(s,d.date).filter(e=>e.id!==sourceBlock.id||id===7||id===10),
      fixedStart=Math.min(d.start,Math.min(...items.map(e=>e.start),d.start)),fixedEnd=Math.max(d.end,Math.max(...items.map(e=>e.end),d.end)),
      lo=Math.max(0,Math.floor((fixedStart-30)/60)*60),hi=Math.min(1440,Math.ceil((fixedEnd+30)/60)*60),ww=c.device==='phone'?346:740, left=12,right=12,depth=69,px=t=>left+(t-lo)/(hi-lo)*(ww-left-right);
    const ticks=Array.from({length:Math.floor((hi-lo)/60)+1},(_,i)=>{const t=lo+i*60,x=px(t);return '<path d="M'+x+' 28v29" stroke="var(--lc-line)" stroke-width=".7"/>'+((hi-lo)/60<8||i%2===0?'<text x="'+x+'" y="66" text-anchor="'+(i===0?'start':t===hi?'end':'middle')+'" class="cc-svg-label">'+M.clock(t)+'</text>':'')}).join('');
    const marks=items.map(e=>'<rect x="'+px(e.start)+'" y="35" width="'+Math.max(2,px(e.end)-px(e.start))+'" height="12" rx="2" class="cc-'+tone(e)+'" fill="var(--cc-tone)" opacity=".65"/>').join('');
    return '<figure class="cc-context-ruler"><figcaption><strong>'+fd(d.date,{weekday:'long',day:'numeric',month:'long'})+'</strong><span>Placement in your day</span></figcaption><svg viewBox="0 0 '+ww+' '+depth+'" role="img" aria-label="'+esc('Proposed '+d.title+' '+span(d)+' on '+fd(d.date)+', with '+items.length+' other blocks')+'"><rect x="'+left+'" y="34" width="'+(ww-left-right)+'" height="14" rx="3" fill="var(--lc-sunken)"/>'+ticks+marks+'<rect x="'+px(d.start)+'" y="30" width="'+Math.max(2,px(d.end)-px(d.start))+'" height="21" rx="3" fill="var(--lc-soft)" stroke="var(--lc-accent)" stroke-width="1.7"/><path d="M'+px(d.start)+' 30V20h'+Math.max(4,(px(d.end)-px(d.start)))+'v10" stroke="var(--lc-accent)" fill="none" stroke-width="1.3"/><text x="'+Math.max(left+32,Math.min(ww-right-35,(px(d.start)+px(d.end))/2))+'" y="13" class="cc-svg-stat" text-anchor="middle">'+span(d)+'</text></svg></figure>';
  }
  function editorGrid(c,s,mode) {const origin=currentSource(s),dates=[origin.date,M.shiftDate(origin.date,1),M.shiftDate(origin.date,2)];if(!dates.includes(s.draft.date))dates[2]=s.draft.date;
    const start=Math.max(0,Math.min(720,Math.floor((Math.min(origin.start,s.draft.start)-45)/60)*60));
    const end=Math.min(1440,Math.max(1080,Math.ceil((Math.max(origin.end,s.draft.end)+45)/60)*60));return timeline(c,s,dates,{start,end,mode,proposal:{...s.draft,label:mode==='create'?'New block':mode==='copy'?'Copy':'Draft'}})}
  function rangeImpact(s){
    const d=s.draft,last=M.shiftDate(d.endDateExclusive,-1),months=[...new Set([d.date.slice(0,7),last.slice(0,7)])];
    const calendar=months.map(month=>{
      const dates=M.monthDates(month+'-01'),monthName=fd(month+'-01',{month:'long',year:'numeric'});
      return '<div class="cc-range-month"><strong>'+monthName+'</strong><div class="cc-range-days" role="img" aria-label="'+esc(monthName+', selected dates '+rangeLabel(d))+'">'+weekdays.map(day=>'<b>'+day.slice(0,1)+'</b>').join('')+dates.map(day=>'<span class="'+(day.slice(0,7)!==month?'outside':day>=d.date&&day<d.endDateExclusive?'included':'')+(day===d.date||day===last?' boundary':'')+'">'+bareDay(day)+'</span>').join('')+'</div></div>';
    }).join('');
    const items=s.entries.filter(e=>e.date>=d.date&&e.date<d.endDateExclusive).sort((a,b)=>a.date.localeCompare(b.date)||a.start-b.start);
    const rows=items.slice(0,5).map(e=>'<div class="cc-range-scheduled cc-'+tone(e)+'"><i class="cc-dot"></i><span><strong>'+esc(e.title)+'</strong><small>'+fd(e.date)+' · '+span(e)+'</small></span></div>').join('');
    return '<div class="cc-range-impact"><div class="cc-range-calendars">'+calendar+'</div><div class="cc-range-appointments">'+caps('Timed commitments')+(rows||'<p>No timed blocks fall inside these dates.</p>')+(items.length>5?'<small>+'+(items.length-5)+' other timed blocks</small>':'')+'</div></div>';
  }
  function rangeFields(s,opt={}){
    const d=s.draft;
    return '<div class="cc-range-editor">'+(opt.title===false?'':field('Event title',input('title',d.title,'text','maxlength="120"')))+'<div class="cc-fields">'+field('Starts on',input('range-start',d.date,'date'))+field('Through',input('range-through',M.shiftDate(d.endDateExclusive,-1),'date'))+field('Show as',select('range-availability',d.availability||'Free',['Free','Busy']))+'</div><p>Both dates are included. '+(d.availability==='Busy'?'These dates have no free openings for timed study.':'Timed study can be planned on these dates.')+'</p>'+rangeImpact(s)+'</div>';
  }
  function renderCreate(c,s,v) {
    const d=s.draft,templates=studyTemplates;
    let body='';
    if(v===0)body=editorGrid(c,s,'create')+helpLine('drag',c.device==='phone'?'Hold an opening, then drag. Or enter the time below.':'Drag over free time, or enter the range below.',c)+timeFields(s,{title:true});
    if(v===1)body='<div class="cc-parser">'+ico(c,'edit',22)+field('Study note',input('sentence',s.sentence||'Prove continuity Monday at 13:30 for 25 min','text'))+b('Read note','parse','','cc-secondary')+'</div><div class="cc-tokens">'+tag(fd(d.date),'blue')+tag(span(d),'berry')+tag(d.path,'sage')+'</div>'+timeFields(s,{title:true,path:true});
    if(v===2)body='<div class="cc-range-switch">'+editorsHeader(c,s,d.allDay?'Date range':blockKindName(d.kind)+' block')+'<label><input data-field="all-day" type="checkbox" '+(d.allDay?'checked':'')+'> All-day</label></div>'+(d.allDay?rangeFields(s):timeFields(s,{title:true,path:true,kind:true})+caps('Duration')+lengths(s));
    if(v===3)body=dayBtns(s,M.weekStart(s.anchor))+gapList(c,s,s.anchor,{num:5,len:d.end-d.start,action:'choose-gap'})+field('Block title',input('title',d.title,'text'))+lengths(s);
    if(v===4)body='<div class="cc-templates">'+templates.map(([t,path,n],i)=>b('<span class="cc-template-art">'+ico(c,['book','leaf','grid'][i],24)+'</span><span><strong>'+t+'</strong><small>'+path+' · '+M.duration(n)+'</small></span>','template',i,'cc-template'+(s.template===i?' on':''))).join('')+'</div>'+timeFields(s,{title:true});
    return datePage(c,s,'',section(concepts[6].variants[v].name,body+(v===0||d.allDay?'':localDayRuler(c,s,7))+buttons(c,s,d.allDay?'Create all-day event':'Create block')+afterCommit(c,s)),artAside(c,s,7,v));
  }
  function renderMove(c,s,v) {
    let body='';
    if(v===0)body=editorGrid(c,s,'move')+helpLine('drag',c.device==='phone'?'Hold the study block, then drag to a new date and time.':'Drag the outlined study block to a new date and time.',c)+timeFields(s,{end:false});
    if(v===1)body=candidateList(c,s)+field('Or choose a date',input('draft-date',s.draft.date,'date'));
    if(v===2)body='<div class="cc-nudge"><div>'+caps('Date')+'<h3>'+fd(s.draft.date,{weekday:'long',day:'numeric',month:'long'})+'</h3>'+b('−1 day','nudge-date',-1,'cc-choice')+b('+1 day','nudge-date',1,'cc-choice')+'</div><div>'+caps('Start time')+'<h3>'+M.clock(s.draft.start)+'</h3>'+b('−15 min','nudge-time',-15,'cc-choice')+b('+15 min','nudge-time',15,'cc-choice')+'</div></div>'+paired(c,s,currentSource(s),s.draft);
    if(v===3)body=monthNav(c,s)+monthGrid(c,s,{action:'destination-date',mode:'large',selectedDate:s.draft.date})+helpLine('clock','The '+M.clock(s.draft.start)+' start and '+M.duration(s.draft.end-s.draft.start)+' duration travel with the block.',c);
    if(v===4)body=paired(c,s,currentSource(s),s.draft)+timeFields(s,{end:false})+gapList(c,s,s.draft.date,{num:3,len:s.draft.end-s.draft.start,exclude:currentSource(s).id,action:'candidate'});
    return datePage(c,s,'',section(concepts[7].variants[v].name,body+([1,3].includes(v)?localDayRuler(c,s,8):'')+buttons(c,s,'Move block')+afterCommit(c,s)),artAside(c,s,8,v));
  }
  function renderResize(c,s,v) {
    const d=s.draft;let body='';
    if(v===0)body=editorGrid(c,s,'resize')+helpLine('drag','Drag either edge of the study block or set its start and end.',c)+timeFields(s,{date:false});
    if(v===1)body='<div class="cc-duration-hero">'+caps('Block length')+'<strong>'+M.duration(d.end-d.start)+'</strong><span>'+span(d)+'</span></div>'+lengths(s)+paired(c,s,currentSource(s),d);
    if(v===2)body='<div class="cc-endpoints">'+field('Start time',input('draft-start',M.clock(d.start),'time'))+'<b>'+M.duration(d.end-d.start)+'</b>'+field('End time',input('draft-end',fieldTime(d.end),'time'))+'</div>'+paired(c,s,currentSource(s),d);
    if(v===3)body='<div class="cc-rulerduration">'+caps('End time')+'<h3>'+M.clock(d.end)+'</h3><input type="range" data-field="duration-range" min="5" max="180" step="5" value="'+(d.end-d.start)+'" aria-label="Duration minutes"><div><small>'+M.clock(d.start)+'</small><b>'+M.duration(d.end-d.start)+'</b><small>'+M.clock(Math.min(1440,d.start+180))+'</small></div></div>'+lengths(s);
    if(v===4){
      const busy=occupied(s,d.date).filter(e=>e.id!==currentSource(s).id),over=busy.find(e=>e.start<=d.start&&e.end>d.start);
      const next=busy.filter(e=>e.start>d.start).sort((a,b)=>a.start-b.start)[0];
      const max=over?d.start:next?.start??(d.start<1080?1080:1440);
      const detail=over?'The start overlaps '+esc(over.title)+'. Choose a later start below.':'From '+M.clock(d.start)+' until '+(next?esc(next.title):max===1440?'midnight':'the end of your study day')+' at '+M.clock(max)+'.';
      body='<div class="cc-fit">'+caps('Time available')+'<h3>'+M.duration(max-d.start)+'</h3><p>'+detail+'</p>'+b('Use available time','fit',max,'cc-secondary',max<=d.start?'disabled':'')+'</div>'+paired(c,s,currentSource(s),d)+timeFields(s,{date:false});
    }
    return datePage(c,s,'',section(concepts[8].variants[v].name,body+(v===3?paired(c,s,currentSource(s),s.draft):'')+buttons(c,s,'Save duration')+afterCommit(c,s)),artAside(c,s,9,v));
  }
  function renderCopy(c,s,v) {
    let body='';
    if(v===0)body=editorGrid(c,s,'copy')+helpLine('drag',c.device==='phone'?'Hold the source, then drag its copy or set the destination below.':'Drag the source to place an independent copy, or set the destination.',c)+timeFields(s,{end:false});
    if(v===1)body=monthNav(c,s)+monthGrid(c,s,{mode:'large',multi:true,action:'copy-date'})+'<div class="cc-tokens">'+s.copies.map(d=>tag(fd(d),'blue')).join('')+'</div>';
    if(v===2)body=timeFields(s,{title:true,path:true})+lengths(s);
    if(v===3)body=paired(c,s,currentSource(s),s.draft,['This week','Copy to'])+'<div class="cc-preset">'+[1,2,3,4].map(n=>b('+'+n+' week'+(n>1?'s':''),'offset-copy',n,'cc-choice'+(s.draft.date===M.shiftDate(BASE,7*n)?' on':''))).join('')+'</div>';
    if(v===4)body='<div class="cc-links"><label><input data-field="include-task" type="checkbox" '+(s.includeTask?'checked':'')+'><span><strong>Prove continuity</strong><small>Linked task</small></span></label><label><input data-field="include-checkpoint" type="checkbox" '+(s.includeCheckpoint?'checked':'')+'><span><strong>CP4 · Compactness</strong><small>Checkpoint</small></span></label></div>'+timeFields(s,{end:false});
    return datePage(c,s,'',section(concepts[9].variants[v].name,body+([2,4].includes(v)?localDayRuler(c,s,10):'')+buttons(c,s,v===1?'Create '+s.copies.length+' '+(s.copies.length===1?'copy':'copies'):'Create copy')+afterCommit(c,s)),artAside(c,s,10,v));
  }
  function renderDelete(c,s,v) {
    const e=s.deleteRecord||s.entries.find(x=>x.id===s.selected)||sourceBlock,exists=s.entries.some(x=>x.id===e.id);
    const unchanged=entries(s,e.date).filter(r=>r.id!==e.id);
    const prior=unchanged.concat(e).sort((a,b)=>a.start-b.start);
    const released=M.gaps(unchanged.concat(allDayBusy(s,e.date)),e.start,e.end).reduce((total,g)=>total+g.end-g.start,0);
    let body='';
    if(v===0)body='<div class="cc-remove-card">'+tag(e.status,tone(e))+'<h3>'+esc(e.title)+'</h3><p>'+fd(e.date)+' · '+span(e)+'</p><dl><div><dt>Study path</dt><dd>'+esc(e.path)+'</dd></div><div><dt>Time released</dt><dd>'+M.duration(released)+'</dd></div></dl></div>';
    if(v===1)body='<div class="cc-paired"><div>'+caps('Before removal')+staticRibbon(c,s,prior)+'<strong>'+esc(e.title)+'</strong><small>'+span(e)+'</small></div><div>'+caps('After removal')+staticRibbon(c,s,unchanged)+'<strong>'+M.duration(released)+' open</strong><small>'+span(e)+'</small></div></div>';
    if(v===2)body=dayBtns(s,M.weekStart(s.anchor))+dayList(c,s,s.anchor);
    if(v===3)body='<div class="cc-impact">'+[['Calendar block',e.title,exists?'Will be removed':'Removed'],['Study path',e.path,'Retained'],['Linked task','Prove continuity','Retained']].map(([k,t,status])=>'<div>'+caps(k)+'<strong>'+esc(t)+'</strong>'+tag(status,status==='Retained'?'sage':'gold')+'</div>').join('')+'</div>';
    if(v===4){
      const created={kind:'Block scheduled',title:e.title,timestamp:Date.parse(M.shiftDate(e.date,-1)+'T16:20:00+05:30')};
      const history=[created,...s.history];
      body='<div class="cc-activity">'+history.map((entry,i)=>{
        const when=entry.timestamp?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Kolkata'}).format(entry.timestamp):'';
        return '<div>'+ico(c,entry.kind==='Undo'?'undo':i?'clock':'calendar',18)+'<span><strong>'+esc(entry.kind)+'</strong><small>'+esc(entry.title)+'</small></span><time>'+esc(when)+' IST</time></div>';
      }).join('')+'</div>'+localDayRuler(c,{...s,draft:e},11);
    }
    return datePage(c,s,'',section(concepts[10].variants[v].name,body+'<div class="cc-actions">'+(exists?b(ico(c,'trash',15)+' Remove block','ask-delete',e.id,'cc-danger'):b(ico(c,'undo',15)+' Undo removal','undo','','cc-primary'))+'</div>'+afterCommit(c,s)),heroArt(c,11,v)+(v===0?section('Calendar impact','<div class="cc-delete-impact">'+caps(exists?'Becomes available':'Now available')+'<h3>'+M.duration(released)+'</h3>'+staticRibbon(c,s,unchanged,Math.max(0,e.start-60),Math.min(1440,e.end+60))+'<p>Removing this occurrence keeps the linked study task in your list.</p>'+helpLine('undo','Undo restores this block at its original time.',c)+'</div>'):section('Selected block','<div class="cc-selected"><h3>'+esc(e.title)+'</h3><p>'+fd(e.date)+' · '+span(e)+'</p>'+tag(exists?'Scheduled':'Removed',exists?'berry':'gold')+'</div>')));
  }
  function recurrenceDates(s,v) {
    const start=s.termStart||BASE,end=s.endDate||'2026-12-14',days=[];
    const dateCount=Math.floor((Date.parse(end)-Date.parse(start))/86400000)+1;
    for(let n=0;n<dateCount;n++){
      const d=M.shiftDate(start,n);if(d>end)break;
      const dt=bareDay(d), wd=M.weekday(d);
      let hit;
      if(s.recurrence==='Monthly'||v===2)hit=s.monthly==='ordinal'?(wd===M.weekday(start)&&Math.ceil(dt/7)===Math.ceil(bareDay(start)/7)):dt===bareDay(start);
      else if(s.recurrence==='Daily')hit=true;
      else hit=s.weekdays.includes(wd)&&Math.floor((Date.parse(M.weekStart(d))-Date.parse(M.weekStart(start)))/604800000)%s.interval===0;
      if(hit&&!(v===3&&(s.exceptions||[]).includes(d)))days.push(d);
    }
    return days;
  }
  const wSelect=s=>'<div class="cc-wselect">'+weekdays.map((n,i)=>b(n,'weekday',i,'cc-choice'+(s.weekdays.includes(i)?' on':''),'aria-pressed="'+s.weekdays.includes(i)+'"')).join('')+'</div>';
  function weeklyPattern(c,s) {
    const start=Math.floor(Math.min(480,s.draft.start)/60)*60;
    const end=Math.ceil(Math.max(1080,s.draft.end)/60)*60;
    const height=t=>100*(t-start)/(end-start);
    const levels=Array.from({length:6},(_,i)=>start+(end-start)*i/5);
    const axis='<div class="cc-pattern-axis">'+levels.map(t=>'<time style="top:'+height(t)+'%">'+M.clock(Math.round(t))+'</time>').join('')+'</div>';
    const cols=weekdays.map((name,i)=>{
      const active=s.weekdays.includes(i),y=height(s.draft.start),h=height(s.draft.end)-y;
      return b('<strong>'+name+'</strong><span class="cc-pattern-column">'+(active?'<i style="top:'+y+'%;height:'+h+'%"></i>':'')+'</span><small>'+(active?'On':'Off')+'</small>','weekday',i,'cc-pattern-day'+(active?' on':''),'aria-pressed="'+active+'" aria-label="'+name+' '+(active?'included':'excluded')+'"');
    }).join('');
    return '<div class="cc-pattern-caption">'+caps('Weekly study pattern')+'<span>'+s.weekdays.length+' days · '+M.duration((s.draft.end-s.draft.start)*s.weekdays.length)+' each week</span></div><div class="cc-pattern">'+axis+cols+'</div><div class="cc-rule-time">'+timeFields(s,{date:false})+'</div>';
  }
  function termCanvas(c,s) {
    const first=M.weekStart(s.termStart),last=M.weekStart(s.endDate);
    const weeks=Math.max(1,Math.round((Date.parse(last)-Date.parse(first))/604800000)+1);
    const pages=Math.ceil(weeks/6),page=Math.min(Math.max(0,s.termPage||0),pages-1),pageStart=page*6;
    const rows=Array.from({length:Math.min(6,weeks-pageStart)},(_,wi)=>{
      const start=M.shiftDate(first,(pageStart+wi)*7);
      return '<div class="cc-termweek"><span>'+fd(start,{month:'short'})+'<strong>'+bareDay(start)+'</strong></span>'+weekdays.map((name,di)=>{
        const d=M.shiftDate(start,di),outside=d<s.termStart||d>s.endDate,eligible=!outside&&s.weekdays.includes(di),skipped=s.exceptions.includes(d),on=eligible&&!skipped;
        const boundary=d===s.termStart?'Start':d===s.endDate?'End':'';
        const state=outside?'Outside term':skipped&&eligible?'Skipped':on?'Repeats':'Off';
        return b('<strong>'+bareDay(d)+'</strong><i aria-hidden="true"></i>'+(boundary?'<small>'+boundary+'</small>':''),'term-occurrence',d,'cc-term-day'+(on?' on':'')+(eligible&&skipped?' skipped':'')+(outside?' outside':'')+(boundary?' boundary':''),'aria-label="'+esc(fd(d)+', '+state+(boundary?', term '+boundary:''))+'" aria-pressed="'+on+'" '+(eligible?'':'disabled'));
      }).join('')+'</div>';
    }).join('');
    const pager=pages>1?'<div class="cc-term-pages">'+b(ico(c,'left',14),'term-page',-1,'cc-tiny','aria-label="Previous six weeks" '+(page===0?'disabled':''))+'<span>'+Number(page+1)+' / '+pages+'</span>'+b(ico(c,'right',14),'term-page',1,'cc-tiny','aria-label="Next six weeks" '+(page===pages-1?'disabled':''))+'</div>':'';
    return '<div class="cc-term-label"><div>'+caps('Term calendar')+'<strong>'+fd(s.termStart,{month:'short',day:'numeric'})+' – '+fd(s.endDate,{month:'short',day:'numeric',year:'numeric'})+'</strong></div>'+pager+'</div><div class="cc-term-grid"><div class="cc-termweek cc-term-head"><span>Week of</span>'+weekdays.map(n=>'<b>'+n+'</b>').join('')+'</div>'+rows+'</div><div class="cc-term-key"><span><i></i>Scheduled</span><span><i></i>Skipped</span><small>Choose a scheduled date to skip or reinstate it.</small></div>';
  }
  function renderRepeat(c,s,v) {
    const dates=recurrenceDates(s,v);
    let body='';
    if(v===0)body=weeklyPattern(c,s);
    if(v===1)body='<div class="cc-rule-sentence"><span>Repeat</span>'+field('Frequency',select('frequency',s.recurrence,['Daily','Weekly','Monthly']))+'<span>from</span>'+field('Start date',input('term-start',s.termStart,'date'))+'<span>through</span>'+field('End date',input('end-date',s.endDate,'date'))+'</div>'+(s.recurrence==='Weekly'?wSelect(s):'');
    if(v===2){
      const position=['First','Second','Third','Fourth','Fifth'][Math.ceil(bareDay(s.termStart)/7)-1];
      const choices=[['ordinal',position+' '+fd(s.termStart,{weekday:'long'}),'Match the weekday position each month.'],['date','Day '+bareDay(s.termStart),'Match the numbered date each month.']];
      body='<div class="cc-options">'+choices.map(([k,t,detail])=>b('<strong>'+t+'</strong><small>'+detail+'</small>','monthly',k,'cc-option'+(s.monthly===k?' on':''),'aria-pressed="'+(s.monthly===k)+'"')).join('')+'</div>'+caps('First occurrence')+monthNav(c,s)+monthGrid(c,s,{compact:true,action:'monthly-anchor'})+field('Repeat through',input('end-date',s.endDate,'date'));
    }
    if(v===3)body='<div class="cc-fields">'+field('Term begins',input('term-start',s.termStart,'date'))+field('Term ends',input('end-date',s.endDate,'date'))+'</div>'+wSelect(s)+termCanvas(c,s);
    if(v===4)body='<div class="cc-preset">'+[1,2,3].map(n=>b(n===1?'Every week':'Every '+n+' weeks','repeat-interval',n,'cc-choice'+(s.interval===n?' on':''))).join('')+'</div>'+wSelect(s)+'<div class="cc-cadence">'+Array.from({length:6},(_,i)=>'<div class="'+(i%s.interval===0?'on':'')+'"><small>Week '+(i+1)+'</small><b>'+fd(M.shiftDate(s.termStart,7*i),{day:'numeric',month:'short'})+'</b></div>').join('')+'</div>';
    body+='<div class="cc-repeat-preview">'+caps('Upcoming occurrences')+'<div class="cc-tokens">'+dates.slice(0,8).map(d=>tag(fd(d),'blue')).join('')+'</div><small>'+dates.length+' dates through '+fd(s.endDate)+'.</small></div>';
    return datePage(c,s,'',section(concepts[11].variants[v].name,body+buttons(c,s,'Save repeat pattern')+afterCommit(c,s)),artAside(c,s,12,v));
  }
  const series=Array.from({length:6},(_,i)=>M.shiftDate(BASE,i*7));
  const changedOccurrence=(i,s)=>s.scope==='all'||(s.scope==='future'?i>=s.scopeStart:i===s.scopeStart);
  function scopeChoices(s) {return '<div class="cc-options">'+[['one','This occurrence','Only '+fd(series[s.scopeStart])],['future','This and following','From '+fd(series[s.scopeStart])+' · '+(series.length-s.scopeStart)+' dates'],['all','Entire series','All '+series.length+' Mondays']].map(([name,t,det])=>b('<span class="cc-radio"></span><span><strong>'+t+'</strong><small>'+det+'</small></span>','scope',name,'cc-option'+(s.scope===name?' on':''),'aria-pressed="'+(s.scope===name)+'"')).join('')+'</div>'}
  function scopeStrip(s) {return '<div class="cc-series">'+series.map((d,i)=>b('<small>'+fd(d,{month:'short'})+'</small><strong>'+bareDay(d)+'</strong><i></i>','occurrence',i,'cc-series-node'+(changedOccurrence(i,s)?' on':'')+(s.scopeStart===i?' picked':''))).join('')+'</div>'}
  function renderScope(c,s,v) {
    const n=series.filter((d,i)=>changedOccurrence(i,s)).length;
    let body='';
    if(v===0)body=scopeChoices(s)+scopeStrip(s);
    const scheduledStart=i=>s.entries.find(e=>e.id==='series-'+i)?.start??sourceBlock.start;
    if(v===1){
      const flow=series.map((d,i)=>{
        const was=scheduledStart(i),applies=changedOccurrence(i,s),next=applies?s.seriesHour:was;
        return b('<small>'+fd(d,{month:'short'})+'</small><strong>'+bareDay(d)+'</strong><i aria-hidden="true"></i><time>'+M.clock(was)+'</time><b>'+M.clock(next)+'</b><span>'+(was===next?'Retained':'Changed')+'</span>','occurrence',i,'cc-propagation-node'+(applies?' affected':'')+(s.scopeStart===i?' picked':''),'aria-pressed="'+(s.scopeStart===i)+'" aria-label="'+esc(fd(d)+', '+M.clock(was)+' becomes '+M.clock(next))+'"');
      }).join('');
      body='<div class="cc-propagation-head">'+caps('Series dates')+'<span>Calendar time → proposed time</span></div><div class="cc-propagation">'+flow+'</div><div class="cc-preset">'+[['one','Single date'],['future','From selected date'],['all','All dates']].map(([k,t])=>b(t,'scope',k,'cc-choice'+(s.scope===k?' on':''),'aria-pressed="'+(s.scope===k)+'"')).join('')+'</div>';
    }
    if(v===2)body='<div class="cc-scope-table"><div><b>Date</b><b>Original</b><b>Preview</b></div>'+series.map((d,i)=>'<div><span>'+fd(d)+'</span><time>'+M.clock(scheduledStart(i))+'</time><strong class="'+(changedOccurrence(i,s)?'changed':'')+'">'+M.clock(changedOccurrence(i,s)?s.seriesHour:scheduledStart(i))+'</strong></div>').join('')+'</div>'+scopeChoices(s);
    if(v===3)body=caps('First affected date')+'<div class="cc-options">'+series.map((d,i)=>b('<strong>'+fd(d)+'</strong><small>'+ (series.length-i)+' remaining</small>','future-date',i,'cc-option'+(s.scopeStart===i?' on':''))).join('')+'</div>';
    if(v===4)body='<div class="cc-exception"><small>Weekly Real Analysis series</small><h3>'+fd(series[s.scopeStart],{weekday:'long',day:'numeric',month:'long'})+'</h3>'+field('Revised start time',input('series-time',M.clock(s.seriesHour),'time'))+'</div>'+scopeChoices(s);
    return datePage(c,s,'',section(concepts[12].variants[v].name,body+buttons(c,s,'Update '+n+' '+(n===1?'occurrence':'occurrences'))+afterCommit(c,s)),heroArt(c,13,v)+section('Change summary',caps('Revised time')+'<h3>'+M.clock(s.seriesHour)+'–'+M.clock(s.seriesHour+50)+'</h3><p>'+n+' of '+series.length+' occurrences</p>'));
  }
  function renderDetails(c,s,v) {
    let body='';const d=s.draft;
    if(d.allDay)return datePage(c,s,'',section('All-day event',rangeFields(s)+buttons(c,s,'Save date range')+afterCommit(c,s)),artAside(c,s,14,v));
    if(v===0)body=timeline(c,s,[d.date],{start:840,end:1080})+timeFields(s,{title:true,date:false,path:true});
    if(v===1)body='<div class="cc-dossier">'+plate(c,14,v)+'<div>'+caps('Study dossier')+'<h3>'+esc(d.title)+'</h3><p>'+esc(d.path)+' · '+span(d)+'</p></div></div>'+timeFields(s,{title:true,path:true,kind:true})+'<div class="cc-fields">'+field('Status',select('status',d.status,['Planned','Completed','Missed']))+field('Checkpoint',select('checkpoint',s.checkpoint,['None','CP4 · Compactness']))+field('Task',select('task',s.task,['None','Prove continuity','Sketch a proof']))+'</div>';
    if(v===2)body='<div class="cc-inlineform">'+field('Title',input('title',d.title))+field('Date',input('draft-date',d.date,'date'))+field('Start',input('draft-start',M.clock(d.start),'time'))+field('End',input('draft-end',fieldTime(d.end),'time'))+field('Path',select('draft-path',d.path,paths))+field('Status',select('status',d.status,['Planned','Completed','Missed']))+'</div>';
    if(v===3)body='<div class="cc-statusboard">'+[['Planned','calendar','Scheduled study time'],['Completed','check','Session finished'],['Missed','clock','Session did not run']].map(([k,ic,t])=>b(ico(c,ic,22)+'<strong>'+k+'</strong><small>'+t+'</small>','status',k,'cc-status'+(d.status===k?' on':''))).join('')+'</div>'+draftCard(c,s,'Current block');
    if(v===4)body='<div class="cc-link-map"><div class="cc-link-root">'+ico(c,'calendar',24)+'<strong>'+esc(d.title)+'</strong></div><div class="cc-link-children">'+field('Study path',select('draft-path',d.path,paths))+field('Checkpoint',select('checkpoint',s.checkpoint,['None','CP4 · Compactness']))+field('Study task',select('task',s.task,['None','Prove continuity','Read topology notes','Sketch a proof']))+'</div></div>';
    return datePage(c,s,'',section(concepts[13].variants[v].name,body+([2,3,4].includes(v)?localDayRuler(c,s,14):'')+buttons(c,s,'Save changes')+afterCommit(c,s)),artAside(c,s,14,v));
  }
  function initialDraft(s,id,v) {
    s.draft={...sourceBlock};
    if(id===7){const [title,path,duration]=v===4?studyTemplates[0]:['Prove continuity','Real Analysis',25];Object.assign(s.draft,{title,path,start:810,end:810+duration});s.template=0;}
    if(id===8){const source=currentSource(s);s.draft={...source,date:M.shiftDate(source.date,2)};if(v!==3)moveDraft(s,s.draft.date,825);}
    if(id===9){s.draft.end=960;}
    if(id===10){s.draft.date=M.shiftDate(BASE,7);}
    if(id===12){Object.assign(s,{weekdays:[0,3],recurrence:'Weekly',interval:1,termStart:BASE,endDate:'2026-12-14',exceptions:[],termPage:0,monthly:'ordinal',anchor:BASE,viewMonth:BASE});}
    if(id===13){s.scope=v===3?'future':'one';s.scopeStart=2;s.seriesHour=960;}
  }
  function getState(c,id) {
    const fresh=!c.state.coreVersion,s=defaultState(c);
    if(fresh){initialDraft(s,id,c.v);s.windowStart=BASE;}
    return s;
  }
  const renderers=[renderDay,renderThree,renderWeek,renderMonth,renderAgenda,renderJump,renderCreate,renderMove,renderResize,renderCopy,renderDelete,renderRepeat,renderScope,renderDetails];
  function renderCore(c,definition) {
    const s=getState(c,definition.id),v=c.v;
    const caption=definition.id<7?(definition.id===4?fd(s.viewMonth,{month:'long',year:'numeric'}):definition.id===2||definition.id===3||definition.id===5?fd(s.windowStart,{day:'numeric',month:'short'})+'–'+fd(M.shiftDate(s.windowStart,definition.id===2?2:6),{day:'numeric',month:'short',year:'numeric'}):fd(s.anchor,{weekday:'short',day:'numeric',month:'short',year:'numeric'}))+' · Asia/Kolkata':definition.id===13?'Real Analysis · Weekly series':fd(s.draft.date,{weekday:'short',day:'numeric',month:'short'})+' · '+s.draft.path;
    const browse=definition.id<=5;
    let body=renderers[definition.id-1](c,s,v);
    if(browse&&!body.includes('data-cc-grid')){
      const start=definition.id===3?M.weekStart(s.anchor):[2,5].includes(definition.id)?s.windowStart:s.anchor;
      const count=definition.id===2?3:[3,5].includes(definition.id)?7:1;
      body=allDayStrip(c,s,Array.from({length:count},(_,i)=>M.shiftDate(start,i)))+body;
    }
    let editorActions='';
    const actionStart=body.indexOf('<div class="cc-actions" data-core-editor-actions>');
    if(actionStart>=0){
      const end=body.indexOf('</div>',actionStart)+6;
      editorActions=body.slice(actionStart,end);
      body=body.slice(0,actionStart)+body.slice(end);
    }
    const subhead=browse?'':definition.id===6?b('Today','today','','cc-secondary'):
      '<div class="cc-editor-toolbar">'+b(ico(c,'calendar',15)+' View day','go-day','','cc-secondary')+editorActions+'</div>';
    const views=['Day','3 days','Week','Month','Agenda'];
    const switcher=browse?'<div class="cc-browse-toolbar"><nav class="cc-view-switch" aria-label="Calendar view">'+views.map((name,i)=>b(name,'view-switch',i+1,'cc-view-key'+(definition.id===i+1?' on':''),'aria-current="'+(definition.id===i+1?'page':'false')+'"')).join('')+'</nav><label class="cc-narrow-view"><span class="lc-sr">Calendar view</span><select data-field="browse-view">'+views.map((name,i)=>'<option value="'+(i+1)+'"'+(definition.id===i+1?' selected':'')+'>'+name+'</option>').join('')+'</select></label>'+dateControl(c,s)+'</div>':'';
    return '<div class="lc-page cc-page cc-id-'+definition.id+' cc-v-'+v+'" data-core-screen="'+definition.id+'">'+'<div class="cc-page-heading">'+c.ui.heading(definition.title,caption,'',subhead)+'<div class="cc-heading-art">'+plate(c,definition.id,v)+'</div></div>'+switcher+body+'</div>';

  }
  const copyJSON=x=>JSON.parse(JSON.stringify(x));
  function carryCalendarContext(c,targetId,targetV) {
    const id=Number(targetId),v=Number(targetV);
    if(v!==c.v||id<1||id>14||id===c.spec.id)return;
    const source=getState(c,c.spec.id),key=id+'-'+v;
    const dest=L.states.get(key)||{};
    getState({state:dest,v,spec:concepts[id-1]},id);
    const origin=c.spec.id<=6?source.anchor:(source.draft.date||source.anchor);
    dest.entries=copyJSON(source.entries);
    dest.allDayRecords=copyJSON(source.allDayRecords||[]);
    dest.created=Math.max(dest.created||0,source.created||0);
    dest.selected=source.selected;
    dest.anchor=origin;
    dest.dateInput=origin;
    dest.viewMonth=origin;
    dest.windowStart=(id===3)?M.weekStart(origin):origin;
    if(id===7)setDraftDate(dest.draft,origin);
    if(id===14){const chosen=source.entries.find(e=>e.id===source.selected)||(source.allDayRecords||[]).find(e=>e.id===source.selected);if(chosen){dest.draft={...chosen};dest.task=chosen.task||(chosen.id==='analysis'?'Prove continuity':'None');dest.checkpoint=chosen.checkpoint||(chosen.id==='analysis'?'CP4 · Compactness':'None');}}
    L.states.set(key,dest);
  }
  function goCore(c,id) {c.navigate(id,c.v);}
  function snapshot(s) {
    const keys=['entries','allDayRecords','draft','last','lastDetail','selected','anchor','viewMonth','dateInput','windowStart','history','deleteRecord','recurringSaved','scopeSaved','created','savedSignature'];
    return Object.fromEntries(keys.map(k=>[k,s[k]===undefined?null:copyJSON(s[k])]));
  }
  function restore(c,s) {
    if(!s.undoSnapshot){c.notify('No change to undo.');return;}
    const value=s.undoSnapshot,history=s.history||[];
    Object.assign(s,value,{undoSnapshot:null,last:'',lastDetail:''});
    s.history=history.concat([{kind:'Undo',title:value.deleteRecord?.title||value.draft?.title||'Calendar change',timestamp:Date.now()}]);
    changeWithFocus(c);c.notify('Previous calendar state restored.');
  }
  function recordChange(c,s,msg,detail,before) {
    s.undoSnapshot=before;s.last=msg;s.lastDetail=detail;
    changeWithFocus(c);c.notify(msg,()=>restore(c,s));
  }
  function pickDate(s,d,keepMonth=false) {
    try{M.weekday(d)}catch{return}
    s.anchor=d;s.dateInput=d;if(!keepMonth)s.viewMonth=d;
    const same=entries(s,d);s.selected=same.some(e=>e.id===s.selected)?s.selected:same[0]?.id||'';
  }
  function clampMinute(t,limit=1439) {return Math.min(limit,Math.max(0,Math.round(t)));}
  function moveDraft(s,date,start) {
    const dur=s.draft.end>s.draft.start?s.draft.end-s.draft.start:currentSource(s).end-currentSource(s).start;
    s.draft.date=date;s.draft.start=clampMinute(start,1440-dur);s.draft.end=s.draft.start+dur;
  }
  function updateField(c,s,id,key,value,checked) {
    const d=s.draft,time=M.minutes(value);
    if(key==='all-day'){d.allDay=checked;d.endDateExclusive=d.endDateExclusive&&d.endDateExclusive>d.date?d.endDateExclusive:M.shiftDate(d.date,1);d.availability=d.availability||'Free';}
    if(key==='range-start'&&value)setDraftDate(d,value);
    if(key==='range-through'&&value){if(value<d.date){c.notify('The last date must be on or after the first.');changeWithFocus(c);return;}d.endDateExclusive=M.shiftDate(value,1);}
    if(key==='range-availability')d.availability=value;
    if(key==='browse-view'){goCore(c,Number(value));return;}
    if(key==='title'){d.title=value;const copy=c.root.querySelector('.cc-draft-card h3');if(copy)copy.textContent=value||'Untitled block';return;}
    if(key==='sentence'){s.sentence=value;return;}
    if(key==='draft-date'&&value){try{M.weekday(value);d.date=value}catch{}}
    if(key==='date-input'&&value){s.dateInput=value;return;}
    if(key==='draft-start'&&Number.isFinite(time)){if([8,10,12].includes(id))moveDraft(s,d.date,time);else d.start=time;}
    if(key==='draft-end'&&Number.isFinite(time))d.end=time===0&&d.start>0?1440:time;
    if(key==='duration-range'){d.end=Math.min(1440,d.start+Number(value));}
    if(key==='draft-path')d.path=value;
    if(key==='block-kind'){d.kind=value.toLowerCase();d.path=d.kind==='study'?(paths.includes(d.path)?d.path:paths[0]):'Personal';}
    if(key==='status')d.status=value;
    if(key==='task')s.task=value;
    if(key==='checkpoint')s.checkpoint=value;
    if(key==='include-task')s.includeTask=checked;
    if(key==='include-checkpoint')s.includeCheckpoint=checked;
    if(key==='term-start'&&value){s.termStart=value;s.draft.date=value;s.termPage=0;}
    if(key==='end-date'&&value){s.endDate=value;s.termPage=0;}
    if(key==='frequency')s.recurrence=value;
    if(key==='series-time'&&Number.isFinite(time))s.seriesHour=Math.min(1389,time);
    changeWithFocus(c);
  }
  function validDraft(c,s) {
    const d=s.draft;
    if(!d.title||!d.title.trim()){c.notify('Enter a title for the block.');return false;}
    if(d.allDay){if(!d.date||!d.endDateExclusive||d.endDateExclusive<=d.date){c.notify('Choose a valid all-day date range.');return false;}return true;}
    if(!Number.isInteger(d.start)||!Number.isInteger(d.end)||d.start<0||d.end>1440||d.start>=d.end){c.notify('Choose an end time after the start time.');return false;}
    if(!d.date){c.notify('Choose a calendar date.');return false;}
    return true;
  }
  function updateRecord(s,e){const index=s.entries.findIndex(o=>o.id===e.id);if(index>=0)s.entries[index]={...e};else s.entries.push({...e});}
  function commit(c,s,id) {
    if(!validDraft(c,s))return;
    const signature=JSON.stringify([id,c.v,s.draft,s.copies,s.includeTask,s.includeCheckpoint,s.termStart,s.endDate,s.recurrence,s.interval,s.weekdays,s.monthly,s.exceptions,s.scope,s.scopeStart,s.seriesHour,s.task,s.checkpoint]);
    if(s.last&&s.savedSignature===signature){c.notify('This change is already saved in the calendar preview.');return;}
    const before=snapshot(s);
    s.savedSignature=signature;
    const d={...s.draft,title:s.draft.title.trim()},detail=fd(d.date)+' · '+span(d);
    if(d.allDay&&[7,14].includes(id)){
      const record={id:id===7?'all-day-'+(++s.created):d.id,title:d.title,date:d.date,endDateExclusive:d.endDateExclusive,allDay:true,availability:d.availability||'Free',path:d.path,kind:d.kind,status:d.status};
      s.allDayRecords=(s.allDayRecords||[]).filter(e=>e.id!==record.id).concat(record);s.selected=record.id;s.anchor=record.date;s.viewMonth=record.date;
      return recordChange(c,s,id===7?'All-day event created':'Date range saved',rangeLabel(record),before);
    }
    if(id===7){const e={...d,id:'block-'+(++s.created)};s.entries.push(e);s.selected=e.id;return recordChange(c,s,'Time block created',detail,before);}
    if(id===8||id===9||id===14){d.task=d.kind==='study'?s.task:'None';d.checkpoint=d.kind==='study'?s.checkpoint:'None';updateRecord(s,d);s.selected=d.id;return recordChange(c,s,id===8?'Block moved':id===9?'Duration saved':'Block details saved',detail,before);}
    if(id===10){const dateList=c.v===1?s.copies:[d.date];if(!dateList.length){c.notify('Choose at least one destination date.');return;}
      dateList.forEach(date=>s.entries.push({...d,date,id:'copy-'+(++s.created),task:s.includeTask?s.task:'None',checkpoint:s.includeCheckpoint?s.checkpoint:'None'}));
      return recordChange(c,s,dateList.length===1?'Independent copy created':dateList.length+' copies created',dateList.map(x=>fd(x)).join(' · '),before);}
    if(id===12){if(s.termStart>s.endDate){c.notify('Choose an end date on or after the beginning of the series.');return;}const ds=recurrenceDates(s,c.v);if(!ds.length){c.notify('Select a recurrence that produces at least one date.');return;}
      s.entries=s.entries.filter(e=>!e.id.startsWith('repeat-'));ds.forEach((date,i)=>s.entries.push({...d,id:'repeat-'+i,date}));s.recurringSaved=ds;
      return recordChange(c,s,'Repeat pattern saved',ds.length+' occurrences through '+fd(s.endDate),before);}
    if(id===13){const updated=series.filter((d,i)=>changedOccurrence(i,s));
      series.forEach((date,i)=>{const start=changedOccurrence(i,s)?s.seriesHour:(s.entries.find(e=>e.id==='series-'+i)?.start??900);updateRecord(s,{...sourceBlock,id:'series-'+i,date,start,end:start+50})});
      s.scopeSaved=[...updated];return recordChange(c,s,'Series updated',updated.length+' occurrences at '+M.clock(s.seriesHour),before);}
  }
  function timeEditorModal(c,s,draft,isNew=false) {
    const dateLabel=fd(draft.date,{weekday:'long',day:'numeric',month:'long'});
    const options=(list,selected)=>list.map(value=>'<option '+(selected===value?'selected':'')+'>'+esc(value)+'</option>').join('');
    const metadata='<div class="cc-fields"><label class="cc-field"><span>Type</span><select name="kind">'+options(['Study','Busy','Personal'],blockKindName(draft.kind))+'</select></label><label class="cc-field" data-path-field '+(draft.kind==='study'?'':'hidden')+'><span>Study path</span><select name="path">'+options(paths,paths.includes(draft.path)?draft.path:paths[0])+'</select></label><label class="cc-field"><span>Status</span><select name="status">'+options(['Planned','Completed','Missed'],draft.status||'Planned')+'</select></label></div>';
    const dialogHTML='<form class="cc-dialog" data-timing-form>'+tag(isNew?'New time block':blockKindName(draft.kind)+' block',tone(draft))+
      '<p>'+dateLabel+' · '+span(draft)+' · '+M.duration(draft.end-draft.start)+'</p>'+
      '<label class="cc-field"><span>Title</span><input required maxlength="120" name="title" value="'+esc(draft.title)+'"></label>'+
      '<div class="cc-fields"><label class="cc-field"><span>Date</span><input required name="date" type="date" value="'+esc(draft.date)+'"></label>'+
      '<label class="cc-field"><span>Start</span><input required name="start" type="time" value="'+M.clock(draft.start)+'"></label>'+
      '<label class="cc-field"><span>End</span><input required name="end" type="time" value="'+fieldTime(draft.end)+'"></label></div>'+metadata+
      '<p class="cc-dialog-alert" role="alert" hidden></p><div class="cc-actions"><button type="submit" class="cc-btn cc-primary">'+(isNew?'Create block':'Save changes')+'</button>'+
      '<button type="button" class="cc-btn cc-secondary" data-cancel-time>Cancel</button></div></form>';
    c.modal(isNew?'New time block':draft.title,dialogHTML,(dialog,close)=>{
      const form=dialog.querySelector('[data-timing-form]');
      form.querySelector('[data-cancel-time]').addEventListener('click',()=>close());
      form.elements.kind.addEventListener('change',()=>{form.querySelector('[data-path-field]').hidden=form.elements.kind.value!=='Study';});
      form.addEventListener('submit',event=>{
        event.preventDefault();const values=new c.win.FormData(form),name=String(values.get('title')||'').trim(),
          start=M.minutes(values.get('start')),endValue=M.minutes(values.get('end')),end=endValue===0&&start>0?1440:endValue,date=String(values.get('date')||'');
        if(!name||!date||!Number.isFinite(start)||!Number.isFinite(end)||end<=start){
          const err=form.querySelector('[role=alert]');err.hidden=false;err.textContent='Enter a title and an end time after the start time.';return;
        }
        const before=snapshot(s),kind=String(values.get('kind')||'Study').toLowerCase(),record={...draft,title:name,start,end,date,kind,path:kind==='study'?String(values.get('path')||paths[0]):'Personal',status:String(values.get('status')||'Planned'),id:isNew?'grid-'+(++s.created):draft.id};
        if(kind!=='study'){record.task='None';record.checkpoint='None';}
        updateRecord(s,record);s.selected=record.id;s.anchor=date;s.viewMonth=date;close();
        recordChange(c,s,isNew?'Time block created':'Block details saved',fd(date)+' · '+span(record),before);
      });
    });
  }
  function allDayModal(c,s,e){
    const form='<form class="cc-dialog" data-range-form>'+tag('All-day event','blue')+'<label class="cc-field"><span>Event title</span><input name="title" maxlength="120" required value="'+esc(e.title)+'"></label><div class="cc-fields"><label class="cc-field"><span>Starts on</span><input name="start" type="date" required value="'+e.date+'"></label><label class="cc-field"><span>Through</span><input name="through" type="date" required value="'+M.shiftDate(e.endDateExclusive,-1)+'"></label><label class="cc-field"><span>Show as</span><select name="availability">'+['Free','Busy'].map(v=>'<option '+(e.availability===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label></div><p>Both dates are included.</p><p role="alert" hidden></p><div class="cc-actions"><button type="submit" class="cc-btn cc-primary">Save changes</button><button type="button" class="cc-btn cc-secondary" data-cancel-range>Cancel</button></div></form>';
    c.modal(e.title,form,(dialog,close)=>{
      const f=dialog.querySelector('form');f.querySelector('[data-cancel-range]').addEventListener('click',()=>close());
      f.addEventListener('submit',event=>{
        event.preventDefault();const data=new c.win.FormData(f),title=String(data.get('title')||'').trim(),date=String(data.get('start')||''),through=String(data.get('through')||'');
        if(!title||!date||!through||through<date){const msg=f.querySelector('[role=alert]');msg.hidden=false;msg.textContent='Enter a title and a last date on or after the first.';return;}
        const before=snapshot(s),updated={...e,title,date,endDateExclusive:M.shiftDate(through,1),availability:String(data.get('availability'))};
        s.allDayRecords=s.allDayRecords.map(r=>r.id===e.id?updated:r);s.selected=e.id;s.anchor=date;s.viewMonth=date;close();recordChange(c,s,'Date range saved',rangeLabel(updated),before);
      });
    });
  }
  function modalEvent(c,s,e) {
    if(!e){c.notify('Choose a scheduled block first.');return;}
    timeEditorModal(c,s,e,false);
  }
  function askDelete(c,s,e) {
    if(!e)return;
    c.modal('Remove this block?','<div class="cc-dialog"><h3>'+esc(e.title)+'</h3><p>'+fd(e.date)+' · '+span(e)+'</p><p>You can restore this calendar block with Undo.</p><div class="cc-actions"><button type="button" class="cc-btn cc-secondary" data-keep>Keep block</button><button type="button" class="cc-btn cc-danger" data-remove>Remove block</button></div></div>',(dlg,close)=>{
      dlg.querySelector('[data-keep]').addEventListener('click',()=>close());dlg.querySelector('[data-remove]').addEventListener('click',()=>{close();const before=snapshot(s);s.deleteRecord={...e};s.entries=s.entries.filter(x=>x.id!==e.id);s.history.push({kind:'Removed',title:e.title,timestamp:Date.now()});const released=M.gaps(occupied(s,e.date),e.start,e.end).reduce((m,g)=>m+g.end-g.start,0);recordChange(c,s,'Block removed',M.duration(released)+' released on '+fd(e.date),before);});});
  }
  function parseSentence(c,s) {
    const raw=(s.sentence||'Prove continuity Monday at 13:30 for 25 min').trim(),time=/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b|\bat\s+(\d{1,2})(?::(\d{2}))?\b/i.exec(raw);
    const day=/\b(Mon(?:day)?|Tue(?:sday)?|Wed(?:nesday)?|Thu(?:rsday)?|Fri(?:day)?|Sat(?:urday)?|Sun(?:day)?)\b/i.exec(raw),dur=/\bfor\s+(\d+)\s*(min(?:ute)?s?|h(?:ou)?rs?|hours?)\b/i.exec(raw);
    if(!raw||!time){c.notify('Use a time such as “at 13:30” or “at 2 pm”.');return;}
    let hour=Number(time[1]||time[4]),min=Number(time[2]||time[5]||0);
    if(time[3])hour=hour%12+(time[3].toLowerCase()==='pm'?12:0);
    if(hour>23||min>59){c.notify('Enter a valid clock time.');return;}
    const offset=day?weekdays.findIndex(w=>w.toLowerCase()===day[1].slice(0,3).toLowerCase()):0,start=hour*60+min,duration=dur?Number(dur[1])*(dur[2].toLowerCase().startsWith('h')?60:1):25;
    if(duration<=0||start+duration>1440){c.notify('Choose a duration that fits on this date.');return;}
    const title=raw.slice(0,Math.min(...[time.index,day?.index,dur?.index].filter(Number.isFinite))).replace(/\s+at\s*$/i,'').trim();
    Object.assign(s.draft,{title:title||s.draft.title,date:M.shiftDate(BASE,Math.max(0,offset)),start,end:start+duration});c.redraw();c.notify('Parsed timing ready to review.');
  }
  function changeWithFocus(c) {
    const active=c.doc.activeElement;
    const key=active?.getAttribute('data-field');
    const a=active?.getAttribute('data-cc'),value=active?.getAttribute('data-val');
    c.redraw();
    let replacement;
    if(key)replacement=[...c.root.querySelectorAll('[data-field]')].find(node=>node.dataset.field===key);
    else if(a)replacement=[...c.root.querySelectorAll('[data-cc]')].find(node=>node.dataset.cc===a && node.dataset.val===value);
    if(!replacement&&a)replacement=c.root.querySelector('[data-cc=undo]')||c.root.querySelector('[data-cc=commit]');
    replacement?.focus({preventScroll:true});
  }
  function configureDateNavigation(c,s) {
    for(const grid of c.root.querySelectorAll('.cc-month')){
      const cells=[...grid.querySelectorAll('.cc-month-day')];
      let entry=cells.find(el=>el.dataset.cc==='destination-date'&&el.getAttribute('aria-pressed')==='true')||cells.find(el=>el.dataset.val===s.anchor)||cells.find(el=>el.classList.contains('today'))||cells[0];
      if(!entry)continue;
      for(const cell of cells)cell.tabIndex=cell===entry?0:-1;
      grid.setAttribute('role','group');grid.setAttribute('aria-label','Calendar dates, '+fd(s.viewMonth,{month:'long',year:'numeric'}));
      c.on(grid,'keydown',ev=>{
        const target=ev.target.closest('.cc-month-day');if(!target)return;
        let date=target.dataset.val,shift={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[ev.key];
        if(ev.key==='Home')shift=-M.weekday(date);if(ev.key==='End')shift=6-M.weekday(date);
        if(ev.key==='PageUp'||ev.key==='PageDown'){
          const dt=new Date(date+'T12:00:00Z'),original=dt.getUTCDate(),months=(ev.key==='PageUp'?-1:1)*(ev.shiftKey?12:1);
          dt.setUTCDate(1);dt.setUTCMonth(dt.getUTCMonth()+months);const end=new Date(Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth()+1,0)).getUTCDate();
          dt.setUTCDate(Math.min(original,end));date=dt.toISOString().slice(0,10);
        }else if(shift!==undefined){date=M.shiftDate(date,shift);}else return;
        ev.preventDefault();
        if(!cells.some(el=>el.dataset.val===date)||ev.key.startsWith('Page')){
          s.viewMonth=date;c.redraw();
          const newCells=[...c.root.querySelectorAll('.cc-month-day')];
          const next=newCells.find(el=>el.dataset.val===date);newCells.forEach(el=>el.tabIndex=el===next?0:-1);next?.focus({preventScroll:true});
        }else{entry=cells.find(el=>el.dataset.val===date);cells.forEach(el=>el.tabIndex=el===entry?0:-1);entry.focus({preventScroll:true});}
      });
    }
  }
  function bindCore(c,def) {
    const id=def.id,s=getState(c,id),root=c.root;
    c.on(root,'input',e=>{const k=e.target.dataset.field;if(k==='title'||k==='sentence'||k==='date-input')updateField(c,s,id,k,e.target.value,e.target.checked);});
    c.on(root,'change',e=>{const k=e.target.dataset.field;if(k)updateField(c,s,id,k,e.target.value,e.target.checked);});
    c.on(root,'keydown',e=>{const arc=e.target.closest('svg [role=button][data-cc]');if(arc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();arc.dispatchEvent(new c.win.MouseEvent('click',{bubbles:true}));}});
    c.on(root,'click',e=>{
      const btn=e.target.closest('[data-cc]');if(!btn||!root.contains(btn))return;
      if(s.suppressClick&&Date.now()-s.suppressClick<180&&btn.closest('[data-cc-grid]'))return;
      const a=btn.dataset.cc,val=btn.dataset.val;let redraw=true;
      if(a==='all-day-event'){const record=(s.allDayRecords||[]).find(x=>x.id===val);if(record){s.selected=record.id;allDayModal(c,s,record);}return;}
      if(a==='event'){const r=s.entries.find(x=>x.id===val);if(!r)return;s.selected=r.id;s.anchor=r.date;if(id===11)s.deleteRecord={...r};if(id<=5&&(c.device==='phone'||([3,4,5].includes(id)&&c.v!==0&&c.v!==1))){modalEvent(c,s,r);return;}}
      else if(a==='draft-inspect'){const field=c.root.querySelector('[data-field="draft-start"]');field?.focus();if(!field)c.notify('Use the date and time controls to adjust this draft.');return;}
      else if(a==='inspect'){modalEvent(c,s,s.entries.find(x=>x.id===val));return;}
      else if(a==='day'){pickDate(s,val);}
      else if(a==='today'){pickDate(s,BASE);s.windowStart=BASE;}
      else if(a==='shift'){const step=id===2?3:id===3||id===5?7:1;if(id===4){const t=new Date(s.viewMonth+'T12:00:00Z');t.setUTCDate(1);t.setUTCMonth(t.getUTCMonth()+Number(val));pickDate(s,t.toISOString().slice(0,10));}else{pickDate(s,M.shiftDate(s.anchor,step*Number(val)));s.windowStart=M.shiftDate(s.windowStart,step*Number(val));}}
      else if(a==='month-shift'){const z=new Date(s.viewMonth+'T12:00:00Z');z.setUTCDate(1);z.setUTCMonth(z.getUTCMonth()+Number(val));s.viewMonth=z.toISOString().slice(0,10);}
      else if(a==='pick-month'){s.viewMonth=val;}
      else if(a==='week-begin'){pickDate(s,val,true);}
      else if(a==='preview-date'){if(!s.dateInput)return;pickDate(s,s.dateInput);}
      else if(a==='jump-agenda'){s.showAgenda=true;c.notify('Showing the selected date’s agenda.');}
      else if(a==='go-day'){goCore(c,1);return;}
      else if(a==='view-switch'){if(Number(val)!==id)goCore(c,Number(val));return;}
      else if(a==='free'){const [date,st,en]=val.split('|'),length=Math.min(25,en-st);const label=fd(date)+' · '+M.clock(+st)+'–'+M.clock(+en);c.modal('Open interval','<div class="cc-dialog"><h3>'+label+'</h3><p>'+M.duration(en-st)+' available.</p><button type="button" class="cc-btn cc-primary" data-book-free>Place a '+length+'-minute study block</button></div>',(dlg,close)=>{dlg.querySelector('[data-book-free]').addEventListener('click',()=>{const before=snapshot(s),len=length,r={...sourceBlock,id:'free-'+(++s.created),date,start:+st,end:+st+len,title:'Study session'};s.entries.push(r);pickDate(s,date);s.selected=r.id;close();recordChange(c,s,'Study session placed',fd(date)+' · '+span(r),before);});});return;}
      else if(a==='length'){const length=Number(val);if(s.draft.start+length>1440){c.notify('This duration would extend past the selected date.');return;}s.draft.end=s.draft.start+length;}
      else if(a==='template'){const t=studyTemplates[+val];if(s.draft.start+t[2]>1440){c.notify('Choose an earlier start for this template.');return;}s.template=+val;Object.assign(s.draft,{title:t[0],path:t[1],end:s.draft.start+t[2]});}
      else if(a==='choose-gap'||a==='candidate'){const [date,st,en]=val.split('|');pickDate(s,date);if(a==='candidate'){moveDraft(s,date,+st);}else{const n=s.draft.end-s.draft.start;if(n>en-st){c.notify('This opening is shorter than the selected block.');return;}Object.assign(s.draft,{date,start:+st,end:+st+n});}}
      else if(a==='nudge-date'){s.draft.date=M.shiftDate(s.draft.date,+val);}
      else if(a==='nudge-time'){moveDraft(s,s.draft.date,s.draft.start+Number(val));}
      else if(a==='destination-date'){pickDate(s,val);s.draft.date=val;}
      else if(a==='fit'){s.draft.end=Number(val);}
      else if(a==='copy-date'){s.copies=s.copies.includes(val)?s.copies.filter(d=>d!==val):[...s.copies,val].sort();}
      else if(a==='offset-copy'){s.draft.date=M.shiftDate(BASE,7*Number(val));}
      else if(a==='ask-delete'){askDelete(c,s,s.entries.find(x=>x.id===val));return;}
      else if(a==='weekday'){s.weekdays=s.weekdays.includes(+val)?s.weekdays.filter(x=>x!==+val):[...s.weekdays,+val].sort();}
      else if(a==='monthly'){s.monthly=val;}
      else if(a==='monthly-anchor'){const length=Math.max(1,Math.round((Date.parse(s.endDate)-Date.parse(s.termStart))/86400000));pickDate(s,val);if(val>s.endDate)s.endDate=M.shiftDate(val,length);s.termStart=val;s.draft.date=val;}
      else if(a==='repeat-interval'){s.interval=Number(val);}
      else if(a==='term-occurrence'){s.exceptions=s.exceptions.includes(val)?s.exceptions.filter(d=>d!==val):s.exceptions.concat(val);}
      else if(a==='term-page'){s.termPage=(s.termPage||0)+Number(val);}
      else if(a==='scope'){s.scope=val;}
      else if(a==='occurrence'||a==='future-date'){s.scopeStart=+val;if(a==='future-date')s.scope='future';}
      else if(a==='status'){s.draft.status=val;}
      else if(a==='reset-draft'){initialDraft(s,id,c.v);s.last='';s.lastDetail='';}
      else if(a==='commit'){commit(c,s,id);return;}
      else if(a==='undo'){restore(c,s);return;}
      else if(a==='parse'){parseSentence(c,s);return;}
      else redraw=false;
      if(redraw)changeWithFocus(c);
    });
    configureDateNavigation(c,s);
    return bindDrag(c,s);
  }
  function bindDrag(c,s) {
    const plane=c.root.querySelector('[data-cc-grid]');
    if(!plane)return;
    const pageMode=plane.dataset.mode;
    const columns=[...plane.querySelectorAll('[data-grid-date]')];
    const lo=Number(plane.dataset.gridStart),hi=Number(plane.dataset.gridEnd);
    let drag=null;

    function slot(event) {
      const bounds=plane.getBoundingClientRect();
      const y=Math.max(0,Math.min(1,(event.clientY-bounds.top)/Math.max(1,bounds.height)));
      const column=columns.find(element=>{
        const r=element.getBoundingClientRect();
        return event.clientX>=r.left&&event.clientX<r.right;
      })||(event.clientX<columns[0].getBoundingClientRect().left?columns[0]:columns[columns.length-1]);
      const minutes=Math.round((lo+y*(hi-lo))/5)*5;
      return {column,date:column.dataset.gridDate,time:Math.max(lo,Math.min(hi,minutes))};
    }
    function withinPlane(event) {
      const a=columns[0].getBoundingClientRect(),b=columns[columns.length-1].getBoundingClientRect();
      return event.clientX>=a.left&&event.clientX<=b.right&&event.clientY>=a.top&&event.clientY<=a.bottom;
    }
    function clearDrag() {
      if(!drag)return;
      c.win.clearTimeout(drag.holdTimer);
      drag.target.classList.remove('cc-touch-held');
      drag.ghost.remove();
      plane.classList.remove('is-dragging','is-touch-armed','is-outside');
      drag=null;
    }
    function updatePreview(event) {
      if(!drag)return;
      const inside=withinPlane(event);
      plane.classList.toggle('is-outside',!inside);
      if(!inside){drag.ghost.hidden=true;return;}
      drag.ghost.hidden=false;
      const location=slot(event),source=drag.source;
      let start,end,date=location.date;
      if(drag.kind==='create'){
        start=Math.min(drag.anchor,location.time,hi-5);
        end=Math.min(hi,Math.max(start+5,drag.anchor,location.time));
      }else if(drag.kind==='resize'){
        date=source.date;
        start=drag.edge==='start'?Math.min(location.time,source.end-5):source.start;
        end=drag.edge==='start'?source.end:Math.max(location.time,source.start+5);
      }else{
        const duration=source.end-source.start;
        start=Math.max(lo,Math.min(hi-duration,location.time-drag.offset));
        end=start+duration;
      }
      drag.value={date,start,end};
      const column=columns.find(element=>element.dataset.gridDate===date)||location.column;
      column.append(drag.ghost);
      drag.ghost.style.top=(start-lo)/(hi-lo)*100+'%';
      drag.ghost.style.height=(end-start)/(hi-lo)*100+'%';
      drag.ghost.textContent=M.clock(start)+'–'+M.clock(end);
      plane.classList.add('is-dragging');
    }
    c.on(plane,'pointerdown',event=>{
      if(event.button!==0||!event.isPrimary)return;
      const handle=event.target.closest('[data-cc-grab]');
      const eventButton=event.target.closest('.cc-grid-event');
      if(pageMode==='create'&&eventButton)return;
      if(pageMode!=='view'&&pageMode!=='create'&&(!handle||(pageMode==='resize'&&handle.dataset.ccGrab==='body')))return;
      if(!event.target.closest('.cc-date-column'))return;
      const location=slot(event);
      const edge=handle?.dataset.ccGrab||'body';
      const kind=pageMode==='view'?(eventButton?(edge==='body'?'move':'resize'):'create'):pageMode;
      const occurrence=eventButton?s.entries.find(r=>r.id===eventButton.dataset.val):null;
      const source=event.target.closest('[data-cc-draft]')?s.draft:(occurrence||currentSource(s));
      const ghost=c.doc.createElement('div');
      ghost.className='cc-drag-ghost';
      clearDrag();
      const touch=event.pointerType==='touch',hold=touch&&kind!=='resize';
      drag={kind,source:{...source},edge,anchor:location.time,touch,armed:!hold,
        target:eventButton||event.target.closest('[data-cc-draft]')||location.column,
        offset:Math.min(source.end-source.start,Math.max(0,location.time-source.start)),
        pointerId:event.pointerId,x:event.clientX,y:event.clientY,ghost,value:null,holdTimer:0};
      if(hold){
        const current=drag;
        current.holdTimer=c.win.setTimeout(()=>{
          if(drag!==current||!plane.isConnected)return;
          current.armed=true;
          current.target.classList.add('cc-touch-held');
          plane.classList.add('is-touch-armed');
        },320);
      }else if(pageMode!=='view'||touch){
        plane.setPointerCapture?.(event.pointerId);
        event.preventDefault();
      }
    });
    c.on(plane,'pointermove',event=>{
      if(!drag||event.pointerId!==drag.pointerId)return;
      const distance=Math.hypot(event.clientX-drag.x,event.clientY-drag.y);
      if(!drag.armed){
        if(distance>7)clearDrag();
        return;
      }
      if(distance<5&&!drag.value)return;
      if(!plane.hasPointerCapture?.(event.pointerId))plane.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      updatePreview(event);
    });
    c.on(plane,'touchmove',event=>{
      if(drag?.touch&&drag.armed&&event.cancelable)event.preventDefault();
    },{passive:false});
    c.on(plane,'contextmenu',event=>{if(drag?.touch&&drag.armed)event.preventDefault();});
    c.on(plane,'pointerup',event=>{
      if(!drag||event.pointerId!==drag.pointerId)return;
      if(!withinPlane(event)){s.suppressClick=Date.now();clearDrag();return;}
      const result=drag.value,kind=drag.kind,source=drag.source,location=slot(event);
      if(drag.touch&&drag.armed&&kind!=='create')s.suppressClick=Date.now();
      clearDrag();
      if(result){
        s.suppressClick=Date.now();
        if(pageMode==='view'){
          if(kind==='create'){
            timeEditorModal(c,s,{...sourceBlock,...result,title:'',status:'Planned'},true);
          }else{
            const before=snapshot(s),record={...source,...result};
            updateRecord(s,record);s.selected=record.id;s.anchor=record.date;s.viewMonth=record.date;
            recordChange(c,s,kind==='resize'?'Duration saved':'Block moved',fd(record.date)+' · '+span(record),before);
          }
        }else{
          Object.assign(s.draft,result);c.redraw();
        }
      }else if(kind==='create'){
        const start=Math.min(location.time,hi-25),range={date:location.date,start,end:start+25};
        if(pageMode==='view')timeEditorModal(c,s,{...sourceBlock,...range,title:'',status:'Planned'},true);
        else{Object.assign(s.draft,range);c.redraw();}
      }
    });
    c.on(plane,'pointercancel',clearDrag);
    c.on(c.doc,'keydown',event=>{if(event.key==='Escape'&&drag){s.suppressClick=Date.now();clearDrag();}});
    return clearDrag;
  }
  for(const def of concepts)L.register({...def,render:ctx=>renderCore(ctx,def),bind:ctx=>bindCore(ctx,def),beforeNavigate:carryCalendarContext});
})(globalThis.LemmaCalendar10);
