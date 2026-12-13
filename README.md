# Docker React demo

The React 16 app uses Vite for development and production builds and Vitest with jsdom for tests. The tooling replaces Create React App. The original JSX stays in `src/*.js`.

## Local development

Use Node 24.20.0 and Yarn Classic 1.22.22, the versions used to verify this project. Install from the lockfile with the same command as the Dockerfiles.

```sh
npx --yes --ignore-scripts yarn@1.22.22 install --frozen-lockfile --ignore-scripts --non-interactive
```

- `npm start` serves the app at [localhost on port 3000](http://localhost:3000).
- `npm test` watches for changes. Use `npm test -- --run` for a single run.
- `npm run build` writes the production site to `build/`. The production image copies it to `/usr/share/nginx/html`.

The HTML entry point is `index.html`. Static files stay in `public/`. Edit `vite.config.mjs` directly to change the tooling configuration.
