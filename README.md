# Whiteboard

A minimalist whiteboard for iPad. Open the GitHub Pages site in Safari, tap Share, then **Add to Home Screen** to install it as a full-screen app.

Boards and custom shapes are saved on the device (IndexedDB). Use **••• > Back up all boards** to save a backup file, and **Restore from backup** to bring it back.

Everything is in `index.html`; `sw.js` adds offline support.

## Keeping your shapes across updates

iPadOS can clear a Home Screen app's storage, for example when its icon is removed and added again.
To make your custom shapes come back on their own, open the shape picker, tap **Edit**, then
**Save shapes as app library**, and put the saved `library.json` in the root of this repository.
On every start the app adds any library shapes that are missing on the device. Shapes you
removed stay removed. Note: files in a public repository can be seen by anyone.

## Present on a Mac at full width

Mirroring an iPad always keeps the iPad's own screen shape. To fill a 16:9 screen instead:
on the iPad, open **More → Present on Mac → Start presenting**. On the Mac, open
`https://bobegilbert.github.io/ipad-whiteboard/viewer.html` and type the 6-character code once.
The Mac window follows the iPad live (drawing, shapes, text, pan and zoom); double-click or press F for full screen.
The link goes directly between the two devices, using the free PeerJS service (peerjs.com) to find each other.
`peerjs.min.js` is PeerJS 1.5.5 (MIT license).

The board title uses the Caveat font (SIL Open Font License), embedded in index.html.

GIF export uses gifenc 1.0.3 (MIT license, Matt DesLauriers), embedded in index.html.
