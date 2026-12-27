# SaveBloom

SaveBloom is a simple, browser-based **365-day savings challenge** tracker. Pick a day's number (1–365), and that amount in Bangladeshi Taka (৳) is marked as saved. Over the year, you build up to **৳ 66,795** — one small win at a time.

All progress is saved automatically in the browser using `localStorage`, so there is no backend or account required.

**Live demo:** https://savebloom.vercel.app/

## Preview

<p align="center">
  <img src="design/dashboard.png" alt="Dashboard on desktop" width="15%" />
  <img src="design/history.png" alt="History on desktop" width="15%" />
  <img src="design/dashboardRes.png" alt="Dashboard on mobile" width="2%" />
  <img src="design/historyRes.png" alt="History on mobile" width="10%" />
</p>

## Features

- **365-day saving grid** — tap any available day to mark that amount (৳1–৳365) as saved. Completed days are disabled.
- **Savings overview** — see total saved, days completed, average saved per day, and a progress bar for the challenge.
- **Savings history** — view completed days in newest-first or oldest-first order, with the option to undo individual entries.
- **Quick undo** — undo the most recent entry or reset the entire challenge (with confirmation).
- **Responsive layout** — works on desktop and mobile, with a sidebar on larger screens and a bottom nav on smaller ones.
- **Persistent progress** — data is stored in `localStorage` under the key `savebloom`.
- **Custom dialog** — add custom dialog for reset all button using useRef() to show the popup/alert.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for icons
- [sonner](https://sonner.emilkowal.ski/) for alert

## Getting Started

### Prerequisites

- Node.js (version compatible with Vite 8)
- npm

### Installation

```bash
git clone https://github.com/armaneousuf/savebloom.git
cd savebloom
npm install
```

### Run locally

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
savebloom/
├── design/                 # UI design screenshots
├── public/                 # Static assets (favicon)
├── src/
│   ├── components/
│   │   ├── DayGrid.jsx           # 365-day selectable grid
│   │   ├── Layout.jsx            # App shell (sidebar + mobile header + mobile nav)
│   │   ├── MobileHeader.jsx      # Brand header for small screens
│   │   ├── MobileNav.jsx         # Bottom navigation for small screens
│   │   ├── SavingsOverview.jsx   # Total saved, stats, progress bar
│   │   └── Sidebar.jsx           # Desktop navigation
│   ├── pages/
│   │   ├── Dashboard.jsx         # Overview tab
│   │   └── History.jsx           # Completed days history
│   ├── utils/
│   │   ├── footerYear.js
│   │   └── greeting.js
│   ├── App.jsx              # State, localStorage, tab routing
│   ├── index.css            # Tailwind theme and global styles
│   └── main.jsx             # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## How It Works

1. On the **Dashboard**, choose any day number from 1 to 365. The selected number is added to your saved days, meaning you've saved that amount in Taka.
2. Your **total saved**, **days completed**, **average per day**, and **progress percentage** update immediately.
3. Open the **History** page to review saved days, sort them newest/oldest first, or remove an entry.
4. Use **Reset** to clear all progress. You'll be asked to confirm first.

The first unselected day is highlighted as "Today" in the grid.

## Notes

- There is no authentication or cloud sync — clearing your browser's site data will erase your progress.
- Challenge target is calculated as `1 + 2 + ... + 365 = ৳ 66,795`.
- Designed with the Bangladeshi Taka (৳) in mind.
