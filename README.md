# CAD Viewer

Open STEP, IGES, BREP, STL, GLB, and glTF models in a WebGL 2 browser. For glTF with external buffers or textures, select the model and its supporting files together.

## Run locally

Use Node.js 24 and pnpm 12. From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000/. Rebuild after editing the source. For deployment, serve the contents of `dist/` over HTTP or HTTPS with `.wasm` served as `application/wasm`.

`pnpm test` rebuilds the site, loads its Three.js modules, and checks the decoder assets. When adding an add-on, include its dependencies in `build.mjs` as well.

## Deploy on Cloudflare Workers

`wrangler.jsonc` configures `cad-viewer` as a static-assets-only Worker. Model parsing runs in the browser. In the Worker's **Settings → Build**, use:

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Build command | `pnpm build` |
| Deploy command | `pnpm dlx wrangler@4 deploy` |

Wrangler reads `dist/` from the configuration. No separate output directory setting or Worker script is needed.

With the repository connected under **Settings → Build** and `main` as the production branch, each push to `main` builds and deploys the site. If pushes stop deploying, check that page for a lost Git connection.

To check the configuration locally without publishing, run `pnpm build` followed by `pnpm dlx wrangler@4 deploy --dry-run`.

## Controls

Drag to orbit, right-drag to pan, and scroll to zoom. Press **O** to open a file, **F** to fit, **V** for views, **E** for edges, **S** for a section cut, **M** to measure, **U** to switch units, and **H** to hide or show the controls. **Escape** steps back out of the active tool.

## Units

Sizes and measurements are shown in inches by default. The **in** / **mm** button switches between inches and millimetres, and the browser remembers the choice.

STEP and IGES files are converted from the unit they declare, and glTF is always in metres. STL and BREP files do not record a unit and are assumed to be in inches.
