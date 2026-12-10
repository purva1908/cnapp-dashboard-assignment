# CNAPP Dashboard — Frontend Assignment

A responsive React dashboard inspired by the supplied reference. It supports category-based widgets, adding and removing widgets, searching across the widget library, and managing category membership.

## Tech stack
- React 18 + Vite
- Zustand for local state management
- Zustand `persist` middleware + `localStorage` so changes survive refresh
- Lucide React icons
- CSS Grid and responsive CSS

## Features
1. Dashboard categories are driven by configuration in `src/data.js`.
2. Each category stores an array of widget IDs; widget details are stored in a separate object.
3. **Add Widget** opens a form for a widget name and text and adds it to the selected category.
4. The × icon removes a widget from that category (it does not delete the widget from the library).
5. **Manage** opens the widget library. Check or uncheck widgets to add/remove them from a category.
6. Global search filters widgets by title and text across all categories.
7. Reset restores the starter dashboard. Browser storage persists changes until reset or cleared.

## Run locally
Prerequisite: Node.js 18 or newer and npm.

```bash
# 1. Extract the zip and open the project folder
cd cnapp-dashboard-assignment

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  data.js                    # initial JSON-like dashboard configuration
  App.jsx                    # dashboard UI and modal components
  main.jsx                   # React entry point
  styles.css                 # responsive styling
  store/
    useDashboardStore.js     # Zustand store and local persistence
```

## Design / implementation notes
- The category/widget configuration is intentionally normalized: categories reference widget IDs, while widget objects live in a shared widget map. This avoids duplicating widget data when the same widget is assigned to multiple categories.
- Removing a widget from a category only removes its association. The widget remains in the library and can be re-added through **Manage**.
- New widgets use a simple text presentation, as requested for the assignment. The starter widgets include lightweight donut, bar, and empty-state visual treatments to resemble the reference.
