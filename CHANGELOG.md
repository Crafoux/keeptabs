# Changelog

Every version of Keep Tabs, newest first. Versions follow
[Semantic Versioning](https://semver.org).

## 1.0.0 — 2026-12-01

First public version.

### Save a window

- Click the Keep Tabs icon to save every tab of the current window to a file.
  You choose its name and folder in the "Save as" dialog, which starts on the
  Desktop.
- Without a name, the file is named after its number of tabs, the date and the
  time.
- Lazy loading, on by default: after a restore, only the selected tab loads
  right away, and the others when you open them.
- Warnings before saving: tabs showing a file from your computer, and tabs
  whose address cannot be reopened. Private windows cannot be saved.

### Restore a window

- Double-click the file: Keep Tabs recreates the window with the same tabs in
  the same order, pinned tabs, tab groups (name, color, collapsed), the
  selected tab, and the size, position and state of the window.
- The tab of the file closes once everything is restored. Otherwise it lists
  the tabs that could not be reopened, and why.
- A file tab reopened by the browser does not restore the window a second time
  without asking.

### Session file

- A single HTML file, readable without Keep Tabs: it lists the saved tabs as
  links, grouped as in the window, with a link to install Keep Tabs.
- Written in the language of the save, with no network request.

### Also

- Welcome page after installation.
- English and French.
- No account, no server, no tracking: see the [privacy policy](PRIVACY.md).

### Known limitations

- Chrome keeps closed tab groups itself ("saved tab groups"): each restore
  creates new groups, so they can appear more than once there.
- Tabs showing a file from your computer only reopen when "Allow access to file
  URLs" is turned on in the details of Keep Tabs.
