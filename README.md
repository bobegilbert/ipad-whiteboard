# Bob's Whiteboard

Bob's Whiteboard is a web app, so it runs on an iPad and on a Mac. Draw with a pencil, a finger or a mouse, and present on a Mac.
Open https://bobegilbert.github.io/ipad-whiteboard/ in a browser:
- **iPad:** in Safari, tap **Share**, then **Add to Home Screen**, to run it full screen like an app.
- **Mac:** use it in Safari or Chrome, or in Safari choose **File → Add to Dock** to get it as its own app.

**••• More → Speaker script (PDF)** opens the presenter script (what to tap and what to say in each scenario) to keep on a second screen.

Each device and each browser keeps its own boards. Use **More → Back up all boards** and **Restore from backup** on the other device or browser to move boards between them. Custom shapes from library.json appear everywhere.

Everything is in `index.html`; `sw.js` adds offline support. This guide covers version **v35**.
**Boards → bottom line** shows the version you're running.

---

## Toolbar

The toolbar starts on the left. Drag its grip to move it, or tap the grip to pin it to an edge. **More → Hide toolbar** hides it,
and the button in the bottom-right corner brings it back.

| Button | What it does |
|---|---|
| Select (V) | Select, move and resize. Tap it again to choose **One at a time** or **Multiple** selection |
| Pencil (P) | Freehand drawing with Apple Pencil (palm rejection on). Tap it again for color, weight, line style and arrows |
| Eraser (E) | Erases whole strokes and objects |
| Square (R), Circle (O), Line (L) | Shapes and straight lines |
| Text (T) | Text. Tap it again for size, **bold**, *italic* and bulleted lines |
| Custom shapes | Your PNG icon library (see below) |
| Color / weight | Color, line weight, solid or dashed, arrowheads |
| Undo / Redo | |
| Traffic flows | Builds an animated traffic-flow diagram (see below) |
| ⇄ (B) | Switches between the Risks and Solution boards of a pair, or to the last board you used |
| Boards | All boards: open, rename, duplicate, delete, pair |
| Full screen | Full screen |
| ••• More | Background, Snap & align, toolbar edge, Save a version, Risks / Solution, PNG export, backup and restore, zoom to fit, Present on Mac, clear board |

Pinch with two fingers to zoom, and drag with two fingers to pan.

## Drawing and lines

- **Lines go under objects.** Freehand and straight lines are drawn behind icons, labels and text, so they never cross an object.
- **Arrowheads.** In the pencil or line-weight options, choose **Arrows: None / End / Both**. Applies to new lines and to selected lines.
  An arrow that ends on an icon stops at the icon's edge.
- **Dashed lines.** Choose **Line style: Dashed**.

## Custom shapes (icons)

- Import PNGs into three named sections. Name the sections in the picker.
- **Reorder** icons by dragging them within a section or to another section.
- Give each icon a **label**. The label is shown under the icon on the board, and you can edit it there too (select the icon → Label).
- Transparent and white borders are trimmed, so icons and labels line up by what's actually visible.
- **Size matching.** A newly placed icon takes the height of the icon next to it, so the icons and their labels are the same size.
  Once you resize an icon by hand, it keeps that size.

## Selecting

- Select an object to move, resize (corner handle), duplicate, bring to front, delete, or label it.
- **Multiple** selection mode (tap Select again): select several objects, then move, delete or duplicate them together.
  Duplicates stay selected, so you can drag them straight into place.
- **Don't snap** (selection bar, grid boards): that object is placed exactly where you drop it. Tap **Snap** to turn snapping back on.

## Grid, snap and align

On grid boards (the default background), with **More → Snap & align** on:
- icons and shapes snap to the grid;
- objects placed side by side line up along their tops and are spaced evenly;
- objects stacked in a column line up along their left edges and are spaced evenly.

Text never snaps, so you can place it anywhere.

## Board title

Each board can have a **title** and **subtitle** in a handwritten style (Caveat font). The eraser and Clear board don't remove them.
A new board starts with the previous board's title.

## Boards

- **Boards** lists every board, with its name, date, and buttons to rename, duplicate and delete.
- New boards are saved the moment you create them.
- **Risks / Solution pairs:**
  - On a board, tap **Pair as Risks / Solution**. Then tap the board that holds its solution, or make a copy as the Solution.
  - If your boards are named like `1-challenge` / `1-solution`, tap **Pair by name** to pair them all at once.
  - Each pair has its own row in Boards, headed "Scenario N: title" (N and the title come from the session in the board title). An orange **RISKS** or green **SOLUTION** tag sits under the board title,
    including on the Mac viewer.
  - **⇄** always switches within the pair. **Unlink pair** undoes the pairing.
  - **Copy to Solution:** on a Risks board in Boards, tap the duplicate icon, then **Copy to Solution** (tap twice). The Solution board gets
    the same drawing and title, the pair stays linked, and its earlier drawing is kept under Saved versions. Typed Risks bullets aren't copied.
- **Saved versions:** tap **Save version** in Boards (or ••• More > Save a version) to keep a copy of the board as it is now.
  Saved copies are listed under **Saved versions** at the bottom of Boards, apart from your boards. **Recall** puts a version back
  on its board (Undo returns what was there, and that state is also kept as "Before last recall"). If its board was deleted,
  it opens as a new board. Versions are kept on this device and included in backups.
- **Board defaults:** on any board in Boards, tap **Make default** to store the board as it is now as its default.
  **Reset to default** (tap twice) puts that board back, and **Reset all to default** at the top does every board that has one.
  What was there before a reset is kept under Saved versions as "Before last reset". Defaults are included in backups.
- **Session titles:** Edit title has **Session 1 / 2 / 3** buttons that fill in each session's title and subtitle.
- **Typed Risks / Solution bullets:**
  - Add them in **••• More > Risks / Solution**, one bullet per line (Risks and Solution for the current pair).
  - Each session has default bullets, used when a board has none of its own (the board's session is found from its title).
    **Fill with defaults for Session 1 / 2 / 3** in the Bullets config loads them for editing.
  - Tap the **RISKS** or **SOLUTION** tag under the title. Each tap types the next bullet letter by letter (a group heading comes with its first bullet). The next bullet waits until you tap again; after the last one, more taps leave the whole list on screen. The list starts fresh only when the board has no typed list, or on the first tap after the app opens. This also shows on the Mac viewer.
  - Both lists (Risks and Solution) go on the left of the drawing; the view zooms out if needed to show the whole list.
  - A line ending in `:` (for example `Discover:`) is a group heading; the lines under it are its bullets.
  - The Solutions of all three scenarios (Discover / Govern / Protect) go on the right instead, with a callout from the traffic they act on:
    User (or Netskope Client) to GenAI App for Scenario 1, Agent to MCP Server for Scenario 2, AI Gateway to the LLM for Scenario 3.
  - Tap the tag while it types to show everything at once; tap it again later to retype it (the old list is replaced). Undo removes it.

## Traffic flows

Tap **Traffic flows**, then choose a flow (each is labeled with its scenario: NG-SWG is Scenario 1, Agentic Broker and Agentic Reverse Proxy Scenario 2, AI Gateway Scenario 3). The app finds the right icons by their labels and adds the hub icon if it's missing.
It then builds the diagram one step at a time:
- the dashed lines for each step draw in, blue for the request and green for the response;
- the step number appears on the diagram, then its bullet appears;
- the next step waits until you tap or click the steps list; after the last step, more taps leave the whole flow on screen.

The steps are listed at the top left of the diagram (the Solution list goes on the right). The icons and the view stay exactly where they are: only the lines, numbers and steps are added, and the steps' text gets smaller if that's what it takes to fit on screen (with too little room on the left, the list goes on the right or below). Change their wording in **••• More > Risks / Solution** under Session 1 (NG-SWG), Session 2 Broker (Agentic Broker), Session 2 Proxy (Agentic Reverse Proxy)
or Session 3 (AI Gateway), one step per line;
an empty line keeps the default); new flows use your text.

Tap the button again during the build to show everything at once. Tap it after moving icons to redraw the flow. Undo removes it.

| Flow | Place on the board | Steps |
|---|---|---|
| **NG-SWG** | Netskope Client at the bottom, NewEdge in the middle, GenAI App at the top (AI in SaaS is optional) | 5 steps: traffic steering → forward proxy decrypts and identifies the app → inspection and policy (threat protection, AI Guardrails, DLP) on the trip to the app and back → response to the user → logging |
| **Agentic Broker** (Network AI) | Netskope Client where the user / Local AI is (the line starts at Local AI), Network AI above, NewEdge in the middle (the Agentic Broker is attached to it automatically if it isn't there), MCP server and/or LLM above | 5 steps: Client steers the agent's MCP traffic → Agentic Broker identifies agent, MCP server and tool → calls and responses inspected, policy applied (agent action control, DLP, threat protection, AI Guardrails) → response back through the Client → logging |
| **Agentic Reverse Proxy** (Cloud-Initiated AI) | Cloud-Initiated AI and NewEdge (proxy attached; added on a free side if missing): the flow runs only between those two, steps 2 to 5 sit on NewEdge; older agent / MCP layouts still work | Based on the beta description (routed URL, DLP, threat protection, logging) |
| **AI Gateway** | App and/or agent on the left, LLM on the right | 4 steps: app/agent sends to the gateway → token auth, access policy, rate limits → prompt and response inspected and protections applied (access control, DLP, threat protection, AI Guardrails) → logging. Based on [Netskope AI Gateway docs](https://docs.netskope.com/en/ai-gateway-overview) |

## Present on a Mac at full width

Mirroring an iPad keeps the iPad's own screen shape (this is for presenting from an iPad). To fill a 16:9 screen instead:
1. On the iPad, open **More → Present on Mac → Start presenting**.
2. On the Mac, open `https://bobegilbert.github.io/ipad-whiteboard/viewer.html` and type the 6-character code once.

The Mac window follows the iPad live: drawing, shapes, text, pan and zoom, traffic-flow builds and the Risks / Solution tag.
Double-click or press F for full screen. The link goes directly between the two devices. They find each other through the free
PeerJS service (peerjs.com). `peerjs.min.js` is PeerJS 1.5.5 (MIT license).

## Saving, backups and updates

- Boards and shapes are saved on the device, in the browser (IndexedDB), plus a spare copy of each board in case a save fails.
  **The Home Screen app and a Safari tab keep separate boards.** Boards shows which one you're in and how many boards it holds.
- iPadOS deletes a Home Screen app's data if its icon is removed and added again. Use **More → Back up all boards** to save
  a backup file, and **Restore from backup** to bring it back.
- **Updates:** when a new version is out, a blue **Update to vX** button appears at the bottom of the screen. Tap it to update.

### Keeping your shapes across updates

To make your custom shapes, labels, sections and default boards come back on their own:
1. Open the shape picker and tap **Edit → Save shapes as app library**.
2. Put the saved `library.json` in the root of this repository.

On every start, the app adds any library items that are missing on the device. Items you removed stay removed.
Note: files in a public repository can be seen by anyone.

## Also in the claude.ai version

The same app runs as a Claude artifact. There, boards and shapes also sync to your Claude account.

---

The board title uses the Caveat font (SIL Open Font License), embedded in `index.html`.
