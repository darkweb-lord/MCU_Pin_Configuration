# STM32H743 Pin Configuration — React migration

This is a Vite + React migration workspace for the existing STM32H743 Family PinMap tool.

## Current migration stage

The React application provides a React-owned shell and loads the original, self-contained pin tool from `public/legacy/STM32H743_Family_PinMap.html` in a same-origin iframe. This compatibility step deliberately preserves the existing pin database, diagrams, package selection, search, assignment checks, and export workflows while the UI is migrated in stages.

**Important:** this is a React migration scaffold, not yet a full component-by-component rewrite of the legacy tool. The interactive pin tool itself remains legacy HTML/JavaScript inside the iframe. The next stage is to extract the verified MCU data into JSON and port the interface into React components.

## Requirements

- Node.js LTS and npm for development/build.
- No backend server is required to serve the production build.
- After dependencies are installed once, the built static files can be hosted online or served locally.
- Google Fonts in the legacy page currently reference an online CDN; offline use of those fonts requires bundling the font files locally. The rest of the page is retained from the original source.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The static production output is in `dist/`. Host that directory on GitHub Pages or any static host. To use the offline build, copy the built files to the user's machine and open them through a local static server; browsers may restrict some resources when an HTML file is opened directly via `file://`.

## Source

The legacy source was copied from the repository's existing `STM32/Pin Configuration/STM32H743_Family_PinMap.html`. Do not edit or remove the original file as part of this migration.
