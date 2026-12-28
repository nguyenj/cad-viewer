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

## Controls

Drag to orbit, right-drag to pan, and scroll to zoom. Press **O** to open a file, **F** to fit, **V** for views, **E** for edges, **S** for a section cut, **M** to measure, and **H** to hide or show the controls. **Escape** steps back out of the active tool.
