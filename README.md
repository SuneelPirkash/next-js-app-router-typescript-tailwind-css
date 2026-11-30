# RathiSoft Innovation Site

A Next.js project (App Router, TypeScript) written from the plan in `docs/PLAN.md`.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## What is and is not here

- One route per screen of `docs/SCREEN_MAP.md`, under `app/`. Shared parts are in `components/`.
- Screens NOT generated (the build reached its output limit): /services/[slug] (Service Detail).
- Forms validate in the browser and send nothing. There are no API routes, database, authentication, payment or hosting in this project: those are not implemented.
- Places marked "to be provided" need real content from the client.
- Nothing here has been deployed. Run `npm run build` to check it compiles on your machine.
- `preview/` holds the static HTML preview of the same site.
