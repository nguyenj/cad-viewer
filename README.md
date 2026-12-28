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

## Deploy on Cloudflare

The viewer needs only static hosting. Model parsing runs in the browser.

For **Cloudflare Pages**, connect the repository and use:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Root directory | Repository root |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Build environment variable | `PNPM_VERSION=12.15.0` |

The `.node-version` file selects Node.js 24. Publish the entire `dist` directory, including `vendor/` for the local JS and WebAssembly decoders.

For **Workers Static Assets** instead, run `pnpm build` and then `pnpm dlx wrangler@4 deploy --name cad-viewer --assets ./dist` from an authenticated terminal. Replace `cad-viewer` with your Worker name. No Worker script is required.

## Controls

Drag to orbit, right-drag to pan, and scroll to zoom. Press **O** to open a file, **F** to fit, **V** for views, **E** for edges, **S** for a section cut, **M** to measure, and **H** to hide or show the controls. **Escape** steps back out of the active tool.
