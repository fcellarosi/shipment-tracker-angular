# Shipment Tracker

A logistics dashboard built with Angular 22: a filterable shipment list, a clustered map of the UAE and a form to create shipments. The whole UI can switch between **Angular Material** and **NG-ZORRO** at runtime.

**Live demo:** https://fcellarosi.github.io/shipment-tracker-angular/

![Shipment list and map in Angular Material, with the route of the selected shipment](docs/material.jpg)

The same page after switching to NG-ZORRO:

![The same shipment list and map in NG-ZORRO](docs/ng-zorro.jpg)

Customers and shipments are invented. There is no backend: data comes from a JSON file with ETAs relative to today, so the demo never looks out of date, and shipments you create last until you reload the page.

## Features

- Search by ID, reference, customer or city, combined with a status filter
- Status totals that double as filters and as the map legend
- Leaflet map with marker clustering, next to the list and always in sync with it
- Select a shipment, in the list or on the map, to see its route: solid for the distance covered, dashed for what is left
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
