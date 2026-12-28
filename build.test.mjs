import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';

const page = new URL('./dist/index.html', import.meta.url);
const html = readFileSync(page, 'utf8');
const { imports } = JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]);

// Resolve even nested imports against the built site, not node_modules.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'three' || specifier.startsWith('three/')) {
      const path = specifier === 'three' ? imports.three
        : specifier.replace('three/addons/', imports['three/addons/']);
      return nextResolve(new URL(path, page).href, context);
    }
    return nextResolve(specifier, context);
  },
});

test('static and lazy viewer imports load from dist', async () => {
  const modules = html.matchAll(/(?:from |import\()'([^']+)'/g);
  for (const [, name] of modules) await import(name);
  const { MeshoptDecoder } = await import('three/addons/libs/meshopt_decoder.module.js');
  await MeshoptDecoder.ready;
});

test('CAD and Draco decoder assets are available', () => {
  const draco = 'vendor/three/jsm/libs/draco/gltf/';
  for (const path of [
    'vendor/occt/occt-import-js.js', 'vendor/occt/occt-import-js.wasm',
    draco + 'draco_decoder.js', draco + 'draco_wasm_wrapper.js', draco + 'draco_decoder.wasm',
  ]) {
    const bytes = readFileSync(new URL(path, page));
    assert.ok(bytes.length, path);
    if (path.endsWith('.wasm')) assert.ok(WebAssembly.validate(bytes), path);
  }
});
