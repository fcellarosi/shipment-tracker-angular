# Shipment Tracker

A logistics dashboard built with Angular 22: a filterable shipment list, a clustered map of the UAE and a form to create shipments. The whole UI can switch between **Angular Material** and **NG-ZORRO** at runtime.

**Live demo:** https://fcellarosi.github.io/shipment-tracker-angular/

Customers and shipments are invented. There is no backend: data comes from a JSON file, and shipments you create last until you reload the page.

## Features

- Search by ID, reference, customer or city, combined with a status filter
- Leaflet map with marker clustering, always in sync with the filtered list
- Reactive form with field-level and cross-field validation
- Demo sign-in with a route guard that returns you to the page you asked for
- UI library switch, remembered in `localStorage`

## Technical choices

- **Signals for state, RxJS for events.** The search box uses `debounceTime` and `switchMap`, because it is a stream over time. The result becomes a signal with `toSignal`, and templates only read signals.
- **One logic, two UIs.** `ShipmentList` and `ShipmentForm` own the data, the form controls and the validation. The Material and NG-ZORRO components only receive inputs and draw them.
- **Lazy-loaded routes.** Each page is a separate chunk, so Leaflet is not downloaded until the list opens.
- **Only the NG-ZORRO styles in use.** Importing them per component instead of the full stylesheet cut the initial bundle from about 980 kB to 675 kB (uncompressed).
- **Safe by default.** Map popups are built with `textContent`, since customer names are user input, and the login page only accepts internal return URLs.

## Run it

Requires Node 24.

```bash
npm ci
npm start      # http://localhost:4200
npm test
```

## Deployment

Every push to `main` runs the tests and the production build on GitHub Actions, then publishes to GitHub Pages. If a test fails, nothing is published.
