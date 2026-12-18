# Whiteboard

A minimalist whiteboard for iPad, built to draw on the iPad and present to a Mac. It runs as a full-screen Home Screen web app:
open https://bobegilbert.github.io/ipad-whiteboard/ in Safari, tap **Share**, then **Add to Home Screen**.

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
| Stories | Opens one of the three ready-made story whiteboards (see below) |
| Boards | All boards: open, rename, duplicate, delete, plus quick-launch buttons for the stories |
| Full screen | Full screen |
| ••• More | Background, Snap & align, toolbar edge, PNG export, backup and restore, zoom to fit, Present on Mac, clear board |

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
- The three story boards also have quick-launch buttons at the top of Boards.

## Stories

Three ready-made whiteboards, one for each slide of the whiteboard guide (whiteboards.pptx):

1. **One Prompt, Five Risks Closed** (8 steps): the analyst's prompt, left to right through NewEdge.
2. **One Coding Agent, Every Tool Call** (7 steps): every MCP tool call through Skylight.
3. **One Bank Chatbot, One Gateway** (7 steps): the bank's chatbot behind Skylight AI Gateway in its own VPC.

- Tap **Stories** (the book icon) or a quick-launch button in Boards. The board opens at step 1 and fits the screen.
- The presenter bar at the bottom shows the step, a cue from the slide's speaker notes (with its timing), and
  **◀**, **Next ▶** and **Show all**. The → / Space and ← keys work too. Each step draws in, in the slide's drawing order.
- The cue and the bar show only on the iPad. The Mac viewer shows the board, step by step.
- A story is a normal board: you can draw on it, and your changes are kept. **Reset** in the Stories menu
  (tap twice) rebuilds it from the template.

## Traffic flows

Tap **Traffic flows**, then choose a flow. The app finds the right icons by their labels and adds the hub icon if it's missing.
It then builds the diagram one step at a time:
- the dashed lines for each step draw in, blue for the request and green for the response;
- the step number appears on the diagram, then its bullet appears;
- the next step follows 10 seconds later.

Tap the button again during the build to show everything at once. Tap it after moving icons to redraw the flow. Undo removes it.

| Flow | Place on the board | Steps |
|---|---|---|
| **AI Gateway** | App and/or agent on the left, LLM on the right | Based on [Netskope AI Gateway docs](https://docs.netskope.com/en/ai-gateway-overview) |
| **Agentic Reverse Proxy** | Agent + MCP server on the left and on the right | Based on the beta description (routed URL, DLP, threat protection, logging) |
| **NG-SWG** | Netskope Client at the bottom, GenAI App / AI in SaaS at the top, NewEdge in between | Traffic steering → forward proxy → policy → app → response; steps listed to the right of the diagram |

## Present on a Mac at full width

Mirroring an iPad keeps the iPad's own screen shape. To fill a 16:9 screen instead:
1. On the iPad, open **More → Present on Mac → Start presenting**.
2. On the Mac, open `https://bobegilbert.github.io/ipad-whiteboard/viewer.html` and type the 6-character code once.

The Mac window follows the iPad live: drawing, shapes, text, pan and zoom, traffic-flow builds and story steps.
Double-click or press F for full screen. The link goes directly between the two devices. They find each other through the free
PeerJS service (peerjs.com). `peerjs.min.js` is PeerJS 1.5.5 (MIT license).

## Saving, backups and updates

- Boards and shapes are saved on the iPad (IndexedDB), plus a spare copy of each board in case a save fails.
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
