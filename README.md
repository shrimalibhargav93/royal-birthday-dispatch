# The Royal Birthday Dispatch

A small, mobile-first birthday website built with React and Vite.

## Requirements

- **Node.js `^20.19.0` or `>=22.12.0`** (any 20.x release from 20.19.0 up, or 22.12.0 and newer).
  Vite 8 and `@vitejs/plugin-react` 6 refuse to run on older releases, such as 20.18 or 22.11.
- npm 10 or newer (it comes with Node)

Check your version with `node -v`.

## Run it (macOS / zsh)

```zsh
npm install
npm run dev
```

Open the "Local" address that is printed (normally http://localhost:5173).
To test on your phone, open the "Network" address on the same Wi-Fi.

## Other commands

```zsh
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Where things live

- `src/data/birthdayContent.js` is where the screen list and all the wording live.
- `src/styles/theme.css` holds the colours, fonts, spacing and motion tokens.
- `src/components/` has one component per screen, plus small shared pieces.
