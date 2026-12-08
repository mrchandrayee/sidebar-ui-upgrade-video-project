# Sidebar UI Upgrade — Runnable Project

Recreation of the uploaded **SIDEBAR UI UPGRADE** video using plain HTML, CSS and JavaScript.

## Video UI reproduced

### Basic Sidebar UI
- Header with Menu label and hamburger icon.
- Dashboard, Users, Projects, Analytics, Messages, Settings and Logout.
- Dark active item and message badge (12).
- Hover and active navigation states.

### Premium Sidebar UI
- Purple CodeWithAV brand mark and title.
- Dashboard, Users, Projects, Analytics, Messages, Settings and Logout.
- Purple gradient active item and purple message badge (12).
- Expandable Projects submenu: Active, Recent and Archive.
- Profile card with Alex Carter / UI/UX Designer.
- Profile menu click feedback.

Both sidebars are interactive independently. Clicking an item changes the active highlight and updates the selected-page status. Projects expands/collapses its submenu.

## Readable source fragment visible in video

The HTML panel shows the sidebar structure with an active list item, anchor, home icon and Dashboard label:

```html
<aside class="sidebar">
  <ul>
    <li class="active">
      <a href="#">
        <i class="fa-solid fa-house"></i>
        <span>Dashboard</span>
      </a>
    </li>
    <li>
      <a href="#">
        <i class="fa-solid fa-users"></i>
        <span>Users</span>
      </a>
    </li>
  </ul>
</aside>
```

The visible CSS fragment includes:

```css
.sidebar li a {
  height: 48px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  border-radius: 14px;
  color: #202020;
  transition: .3s;
}
```

The recording's code panels are small, so only legible parts are transcribed. The rest of the source is reconstructed to reproduce the visible layout, active states, submenu and profile card. This is not a byte-for-byte extraction of the creator's full original source.

## Run

No dependencies or build step required. Extract the ZIP and open `index.html` in a modern browser.

Optional server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
sidebar-ui-upgrade-video-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
