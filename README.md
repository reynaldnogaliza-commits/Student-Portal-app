# StudentPortal

A fully static student management web app — no PHP, no server, no database required.  
All data is stored in the browser via **localStorage** and **sessionStorage**.

## Features
- Login & Registration system
- Add, View, Edit, Delete students
- Photo upload (stored as base64)
- Search/filter students
- Fully responsive (mobile-friendly)
- **PWA** — installable on Android & iOS

---

## Folder Structure

```
studentportal/
├── index.html          ← Login / Register page
├── students.html       ← Main dashboard
├── css/
│   └── style.css
├── js/
│   ├── db.js           ← localStorage data layer
│   ├── auth.js         ← login/register logic
│   └── students.js     ← CRUD & table rendering
├── icons/
│   ├── icon-192.png    ← Add your own icon (192×192)
│   └── icon-512.png    ← Add your own icon (512×512)
├── manifest.json       ← PWA manifest
├── sw.js               ← Service worker (offline support)
└── README.md
```

---

## Deploy to GitHub Pages

1. Push all files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Set source to **main branch / root**.
4. Your app will be live at `https://<username>.github.io/<repo>/`

---

## Install as App (PWA)

### Android (Chrome)
1. Open the site in Chrome.
2. Tap the **⋮ menu → Add to Home Screen**.
3. Tap **Install**.

### iOS (Safari)
1. Open the site in Safari.
2. Tap the **Share** button → **Add to Home Screen**.
3. Tap **Add**.

---

## Default Login

| Username | Password    |
|----------|-------------|
| reynald  | reynald123  |

---

## Icons
Place your icons in the `icons/` folder:
- `icon-192.png` — 192×192 px
- `icon-512.png` — 512×512 px
