# Aisle

A shopping list organised two ways: **by store** (you are in the shop, show me what to buy here) and **by project** (show me what one job still needs, grouped by shop).

It is a web app that installs to the phone's Home Screen and works with no internet. There is no account and no server. Your lists are saved on the phone.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `sw.js` | Service worker. Saves the app on the phone so it opens offline. Never updates the app by itself |
| `version.json` | The current version number and the list of files that make up the app. Read only when "Check for update" is tapped |
| `manifest.webmanifest` | Name, colours and icons used when installing |
| `icons/` | Home Screen icons |
| `vendor/` | Leaflet for the location picker (BSD), qrcode-generator for making QR codes (MIT, notice in the file) and jsQR for reading them (Apache 2.0). Licence files included |
| `fonts/` | Inter and Fraunces, stored locally so nothing loads from the internet (SIL Open Font License, licence files included) |

## Put it online with GitHub Pages

The app needs to be opened once from an `https://` address so the phone can install it. GitHub Pages does that for free.

1. Create a repository (for example `aisle`) and put these files in its root.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
3. After a minute the app is at `https://YOUR-USERNAME.github.io/aisle/`.

Only the app's code is in the repository. Your shopping lists never leave your phone.

## Install on the phone

**iPhone:** open the address in Safari → Share → **Add to Home Screen**.
**Android:** open the address in Chrome → menu → **Install app** / **Add to Home screen**.

Open it once while online. After that it works without internet, including from a cold start.

## Location

The app asks where you are when it opens. Nothing is sent anywhere: distances are worked out on the phone, and it works without internet.

- **Set each shop's location once.** Open the shop and tap **Set location**. You can do it while you are there (**I'm here now**), in advance (**Pick on a map**), or by choosing **Same place as another shop**.
- **Shopping centres.** Shops that share a place are shown together on the start screen. Tap the bar to pick which list to open.
- **Arrival distance.** A shop counts as "here" within 200 m. Change it to 100 m or 400 m under **Settings**.
- **The map is the one part that needs internet.** It loads map images for the area you view from OpenStreetMap. Everything else about location works offline.
- **Start screen.** Shows the shop you are at, or the nearest one, and opens its list with one tap.
- **Project route.** A project lists its shops in the shortest order to visit them from where you are. Distances are straight lines, not roads.
- A web app only gets your position while it is open, so it cannot pop up by itself when you arrive.
- Turn it off under **Settings** (the gear on the start screen).

## Shop map (aisles)

A shop's map is a list of its aisles in the order you walk past them. It is made by you, once per shop: open the shop, tap the gear, then **Aisles**.

- **Make it.** Add aisles as you walk through, or tap **Start with a typical supermarket** and move them into the right order with the arrows.
- **What you get.** The shop's list is grouped by aisle in walking order, and a bar at the top shows the next aisle and how many items are there.
- **Where items go.** For the typical-supermarket aisles the app makes a first guess (English and Swedish words). Anything else shows under "Not placed yet" with an **Aisle?** button. Each placement is remembered for that shop.
- **If the shop rearranges.** Move the aisles on the map. Items follow.
- **Without a map** the list still learns: it remembers the order you tick things off and sorts the list that way. **Reorder** sets it by hand.

The phone cannot tell which aisle you are standing in, since GPS is not accurate enough indoors. "Next aisle" follows what you have ticked off.

## Floor plan

A shop with aisles can also have a drawn plan: gear on the shop, then **Floor plan**.

- **Draw it.** Pick Entrance, Checkout or an aisle, then tap or drag on the grid. Leave the walkways empty. Add rows and columns one at a time, on any side, up to 24 wide and 40 long. The plan always opens with the whole of it on screen, however big it is, so a new row or column is visible at once. Tap **+** for bigger squares when you need to draw details; a small copy of the plan then appears under it with a frame around the part you see, and tapping or dragging on that copy moves the view. You can also slide the plan with two fingers, pinch to change the size of the squares, or pick **Scroll** to slide with one finger. Drawing to the edge of a zoomed-in plan moves it along. **Show the whole plan** goes back.
- **Shop with it.** The **Map** button on the shop's list opens the plan with a dotted route from where you are, past every aisle that still has items (in the aisles' walking order), to the checkout. The route stays on the walkways. The next aisle is highlighted and its items are listed under the map, ready to tick off.
- **My aisle order or Shortest walk.** Two buttons under the map choose how the route is made, per shop. *My aisle order* follows the aisles as you numbered them. *Shortest walk* works out the order with the fewest squares to walk, from where you are to the checkout, and says how many squares it saves; the shop's list then shows the aisles in that order too. Up to nine aisles with items left it is the true shortest order on the plan; with more it is a very good one, and never longer than your own order.
- **Zoom.** Pinch the map, or use − and +, to zoom in; slide to move around it. **Show the whole map** goes back. Zoom and position stay while you tick things off.
- **Where you are** is taken from the last thing you ticked off, or the entrance at the start of a trip. The phone does not sense your position indoors.
- Tap any aisle on the map to see its items. Items with no aisle, or in an aisle that is not drawn, stay in the list and are counted under the map.

## Shop settings, bought items, history, undo

- The gear on a shop opens **Shop settings**: rename the shop, its aisles, its floor plan, its location, delete.
- **Bought items fold away.** Ticked items collapse into one line, "3 in the cart". Open it to see them, **Remove bought items**, or **Put all back on the list** for the next trip. A project works the same way.
- **History.** Everything ticked off is remembered. **Bought here before** in a shop shows that shop's history, and **Recently bought** on the Shops screen shows all of it. The **+** on a row puts the item back on its shop's list.
- Ticking off, deleting an item, removing bought items and putting them back show **Undo** for a few seconds.
- In the app's **Settings**, the location options are folded under one button.

## Sharing a list

There is no server, so nothing syncs by itself. Two phones bring each other up to date by sending updates, in either direction. In a shop or project, tap **Send this list** / **Send this project**:

- **Send an update (AirDrop, Messages…).** A link with the list packed inside it, handed to the phone's share sheet. For someone who also uses Aisle.
- **Show a QR code.** The same update for someone next to you. They scan it with **Add a list → Scan a QR code**, or with their phone's camera.
- **Send as plain text.** Readable by anyone. On the other side it only adds the items that are left to buy.

**What an update does**

- It covers only the shop (or the project's items) you sent. Nothing else on the other phone is touched.
- The other phone sees a summary first, for example "Willys: 1 new, 1 bought, 1 changed, 1 removed", and then taps **Update my lists**.
- If the shop does not exist there, the app asks: create it, put the items in an existing shop, or leave it out. A new shop also gets the sender's aisles, floor plan and location.
- For each item the later change wins. Every item remembers when it last changed, and removed items are remembered for 60 days, so an old update cannot undo newer changes.
- **Undo** is offered after an update.

**Browser and Home Screen**

A link opens in the browser, which keeps its lists separately from an Aisle on the Home Screen. The page says so and offers **Copy the link**; pasting that link into **Add a list** in the Home Screen app opens the same update there.

Plain text that names a shop the phone does not have asks before creating it.

## Appearance

**Settings → Appearance** has Auto, Light and Dark. Auto follows the phone's own light or dark setting.

## Releasing a new version

1. Change the app files.
2. Raise the version number in two places so they match: `APP_VERSION` in `index.html` and `"version"` in `version.json`.
3. If a file was added, add it to `"files"` in `version.json`.
4. Push to `main` and to `gh-pages` (the live app is served from `gh-pages`).

Phones keep their current version until someone taps **Check for update**.

## Good to know

- **Always open it from the Home Screen icon.** The icon has its own saved data, separate from Safari.
- **Back up now and then.** Settings → Export backup. Removing the icon from the Home Screen removes the saved lists, and a backup file is the only way to get them back or move them to another phone.
- **Updating the app.** The copy on the phone never changes by itself. Open **Settings** (the gear on the start screen) and tap **Check for update**. If there is a newer version it is downloaded and the app restarts; saved lists are not affected.

## Checking that offline works

1. Open the app from the Home Screen once with internet.
2. Turn on Airplane Mode.
3. Close the app fully and open it again. It should open normally with all lists.
