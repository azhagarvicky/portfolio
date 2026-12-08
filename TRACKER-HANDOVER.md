# Tracker — handover

A Jira-style project and task tracker, built as one static page (plain HTML, CSS and JavaScript, no build step, no server).

| | |
|---|---|
| **Live on UAT** | https://uat.azhagar.com/tracker/ |
| **Production** | https://azhagar.com/tracker/ (after `./release.sh`) |
| **Source** | `azhagarvicky/portfolio` → `tracker/` folder |
| **Origin** | Rebuilt from the earlier single-file *WorkTrack* page (`worktrack-final.html`) |
| **Status** | Working; tested on desktop and phone (390 px) in Chromium |

---

## 1. What it does

### Views (left sidebar)
- **Board** — four columns: **To Do · In Progress · In Review · Done**.
  - Drag a card to another column to change its status (mouse: click-drag; phone: press and hold ~0.3 s, then drag).
  - Each task card shows type icon, key (e.g. `PW-4`), due date, priority, assignee initials, red **⚑ blocker** and amber **Overdue** tags.
  - **Tasks with subtasks** show a breakdown inside the card: total subtasks and % done, a colour-coded progress bar, **done / pending / blocked** counts, and every subtask with its status. Clicking a subtask opens it.
  - Card edge: **red** = open blocker on the task or a subtask, **green** = all subtasks done.
  - Subtasks do not get their own cards (they live inside the parent), unless **Only subtasks** is on or a filter hides the parent.
- **List** — table of every issue: Key, Summary, Status (editable dropdown), Assignee, Priority, Due, Flags. Click a column header to sort. Subtasks sit indented under their parent.
- **Dashboard** — tiles (issues, % done, blocked, overdue), status bar, open work per assignee, **blocker follow-ups** sorted by next follow-up date, and items **due in the next 7 days**.

### Issue detail (click any card or row)
- Summary, Description, Remarks
- Side panel: Status, Assignee, Priority, Type, Start date, Due date, Completed date, Parent (for subtasks), created / updated time
- **Subtasks**: list with status dropdowns, progress bar, add a subtask inline
- **Blockers**: description, responsible person, Open/Resolved, raised date, last follow-up, next follow-up, resolved date, resolution remarks. Resolving sets the resolved date to today.
- **Comments** and **History** tabs — every change is logged automatically (status changes, field edits, blockers added/resolved, subtasks added)
- Copy link (`/tracker/#PW-4` opens that issue directly), Delete (also deletes its subtasks)

### Issue types
| Type | Icon | Use it for |
|---|---|---|
| Story | green bookmark | A feature or bigger piece of work, usually split into subtasks |
| Task | blue tick | A single piece of work |
| Bug | red circle | Something broken to fix |
| Subtask | purple squares | A step inside a Story/Task; counts toward the parent's % |

Priorities: Highest, High, Medium, Low, Lowest.

### Filters and shortcuts
- Search box (key, title, assignee, description, parent title)
- Assignee avatars (click to filter, multi-select), Type, Priority, **Blocked**, **Overdue**, **Only subtasks**, Clear filters
- Keyboard: `/` = search, `c` = create issue, `Esc` = close the issue panel

### Projects and data
- Several projects, each with its own key (`PW`, `PF`, …) and issue numbering. Switch with the dropdown at the top; **New project** in the sidebar.
- **Export JSON** / **Import JSON** to back up or move data between devices.
- **Reset sample data** restores the two sample projects.

---

## 2. Important limits

- **Data lives only in the visitor's browser** (`localStorage`, key `tracker-v1`). Nothing is sent to a server.
  - Not shared between people or devices. Clearing browser data deletes it. Use Export JSON for backups.
  - Every visitor to the public page gets their own copy of the sample data.
- No login, no users/permissions; the activity log always says "You".
- No notifications, no attachments, no sprints/epics, no due-date reminders.
- The sample data is illustrative. People's names were replaced with roles (Dev team, QA, Product, Design) because the page is public.

---

## 3. Files

```
tracker/
  index.html   page structure: top bar, sidebar, filters, the three views, two <dialog>s (issue, create)
  style.css    all styles; light + dark (follows the device setting); responsive at 1100 / 900 / 640 px
  script.js    all logic (~600 lines, no libraries)
  og.jpg       1200×630 preview image used for link previews and the Projects card
```

### Where things are in `script.js`
| Section | What's there |
|---|---|
| constants | `STORE` (storage key), `STATUSES`, `TYPES`, `PRIORITIES`, avatar `COLORS` |
| `sample()` | the sample projects and issues (dates are relative to today, so they never go stale) |
| state | load/save `db`, filter state `F`, sort state, helpers: `kids()`, `openBlocks()`, `isLate()`, `progress()` |
| `renderChrome()` | top bar, sidebar, filter chips |
| `subSummary()` + `cardHTML()` + `renderBoard()` | board cards and the subtask breakdown |
| `renderList()` | list/table view |
| `renderDash()` | dashboard |
| `renderIssue()` + listeners | issue detail dialog, field edits, blockers, subtasks, comments |
| create dialog | `openCreate()` and the `close` handler |
| drag & drop | pointer events: `pointerdown` → `start()` / `move()` → `endDrag()` |
| bottom | filters, project switcher, export/import/reset, keyboard shortcuts, `#KEY` deep links |

### Data model (what Export JSON produces)
```jsonc
{
  "projects": [{ "id": "p1", "key": "PW", "name": "Product work", "counter": 14 }],
  "current": "p1",            // selected project id
  "view": "board",            // board | list | dash
  "issues": [{
    "id": "…", "projectId": "p1", "key": "PW-4",
    "parentId": "…" | null,   // set for subtasks
    "type": "Task|Story|Bug|Subtask",
    "title": "", "description": "", "remarks": "",
    "status": "todo|progress|review|done",
    "priority": "Highest|High|Medium|Low|Lowest",
    "assignee": "",
    "start": "YYYY-MM-DD", "due": "YYYY-MM-DD", "completed": "YYYY-MM-DD",
    "blockers": [{
      "id": "…", "description": "", "owner": "", "status": "Open|Resolved",
      "raised": "", "last": "", "next": "", "resolved": "", "remarks": ""
    }],
    "log": [{ "at": "ISO time", "text": "changed status from To Do to Done", "comment": "optional" }],
    "created": "ISO time", "updated": "ISO time"
  }]
}
```
Rules: "Blocked" = any blocker with status `Open` (on the issue or, for parents, on its subtasks). "Overdue" = due date before today and status not Done. Parent % = done subtasks ÷ all subtasks.

---

## 4. How it is wired into the portfolio site

- **Footer** (`index.html`, Projects column): link "Project tracker" → `tracker/`
- **Projects panel** (`index.html`, `<dialog id="projects">`): a card with `tracker/og.jpg` → `tracker/`
- **Build** (`build.sh`): `tracker/` is listed in `STATIC_PAGES`, so it is copied into the site, its `style.css`/`script.js` get a `?v=<commit>` cache-buster, it gets the UAT badge + `noindex` on UAT, and it is listed in the production sitemap.

### Deploy
- Every merge/push to `main` deploys to **UAT** automatically (GitHub Actions `uat.yml` → GitHub Pages), about a minute.
- Production only changes when you run `./release.sh` (releases what is on UAT).

### Run locally
Open `tracker/index.html` directly in a browser, or from the repo root:
```bash
python3 -m http.server 5173
```
then go to http://localhost:5173/tracker/

---

## 5. Moving it to its own project

The folder is self-contained, so to start a new repo/site from it:
1. Copy the four files in `tracker/` into the new project (they only use relative paths).
2. Change in `index.html`: the `<title>`, the `canonical` / `og:url` / `og:image` URLs, and the "← azhagar.com" back link (`href="../"`).
3. To keep existing data, Export JSON from the old page and Import it on the new one (localStorage is per website address, so data does **not** move by itself).
4. Optionally remove the footer link, Projects card and `STATIC_PAGES` entry from the portfolio.

---

## 6. Ideas for next steps

Ordered roughly by value:
1. **Shared data / sync** — store issues in a backend (e.g. Supabase, Firebase, or a small API + SQLite) so a team sees the same board; add sign-in.
2. **Simplify types** — optionally keep only Task + Subtask if Story/Bug aren't needed.
3. **Reminders** — highlight or email blocker follow-ups due today.
4. **Sprints / epics** — group stories under an epic; sprint board with a date range.
5. **Labels/components** and saved filters.
6. **Attachments and @mentions** in comments.
7. **Excel/CSV export** for status reports (the WorkTrack origin was spreadsheet-driven).
8. **Drag to reorder** within a column (order is currently by creation).

---

## 7. History

| PR | What |
|---|---|
| [azhagarvicky/portfolio#1](https://github.com/azhagarvicky/portfolio/pull/1) | Tracker page at `/tracker/`, footer link, Projects card, build entry (plus the promo videos in `promo/`) |
| [azhagarvicky/portfolio#2](https://github.com/azhagarvicky/portfolio/pull/2) | Subtask breakdown on board cards (coloured progress, done/pending/blocked counts, per-subtask status) |
