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
