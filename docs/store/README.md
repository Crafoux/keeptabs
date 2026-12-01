# Store assets

What the Chrome Web Store listing and the extension show of Keep Tabs, and the
sources they are made from.

The texts to fill in the developer dashboard are in [listing.md](listing.md).

## Extension ID

Keep Tabs is `gkgggcojfcdmkbmljeopmeodiacapnfl` on the Chrome Web Store. A session
file only hands its data to the extension whose ID it contains, so every build
of Keep Tabs must have this ID: the `key` field of `src/manifest.json` is the
public key of the store item, from which the browser computes the ID.
`tests/manifest.test.js` checks that they match.

The key is public: it is shown in the developer dashboard (Package, View public
key) and is in every installed copy of Keep Tabs. The private key that signs
the published extension stays with the Chrome Web Store.

Packages uploaded to the existing store item may keep the `key`. If the
dashboard ever refuses one because of it, remove the field from the uploaded
copy only.

## Icon

A folder with a tab behind it and an arrow down: the tabs of the window are
put away, to be taken out later. White on the blue of the Keep Tabs buttons
(`#0b57d0`), so that it reads on light and dark toolbars alike.

| File | Source | Used for |
|---|---|---|
| `src/icons/icon-16.png`, `icon-32.png` | `icon-small.svg` | Toolbar button and extensions menu (32 px on high-density screens). |
| `src/icons/icon-48.png` | `icon.svg` | `chrome://extensions`. |
| `src/icons/icon-128.png` | `icon.svg` | Installation dialog and Chrome Web Store. |

`icon.svg` keeps a transparent margin of 16 px out of 128, as the Chrome Web
Store asks. At 16 and 32 px this margin would leave too few pixels for the
drawing, so `icon-small.svg` is the same drawing without the margin, with a
thicker arrow.

The PNG files are exported from the SVG files at their exact size, with a
transparent background. After changing a source, export every size again and
check the 16 px icon in the toolbar, on a light and a dark theme.

## Screenshots

`screenshots/en/` and `screenshots/fr/` hold the four store screenshots, in
1280×800, with the same caption in each language:

1. `1-save.png`: the save form, open on a window.
2. `2-restore.png`: the same window, restored with its pinned tab and groups.
3. `3-fallback.png`: a session file opened without Keep Tabs.
4. `4-welcome.png`: the welcome page, with its privacy section.

They show a demo window, "Trip to Lisbon" ("Voyage à Lisbonne"), whose pages
are fake ones served on `localhost`, in a browser profile made for the
screenshots: no real browsing, bookmark or other extension appears in them.
Each capture is framed with its caption on a light blue background.

`screenshots/promo-small.png` is the small promo tile (440×280).

Take the screenshots again when the popup, the session file or the welcome
page changes visibly.
