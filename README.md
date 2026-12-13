# Block 20 mm – Allenamento dita

Web app (PWA) per l'allenamento delle dita con il block (no-hang) su tacca da 20 mm: piano di 12 settimane, timer guidato con bip e vibrazione, test del massimale e storico. Funziona offline dopo la prima apertura.

- `index.html`: tutta l'app. Il piano (`PLAN`), le sedute extra (`EXTRA`) e i tempi (`T`) sono in cima allo script.
- `sw.js`: service worker per l'uso offline. Se modifichi i file, cambia `CACHE` (es. `block20-v2`) per forzare l'aggiornamento sui telefoni.
- `manifest.webmanifest` e icone: installazione come app.

Pubblicata con GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).
