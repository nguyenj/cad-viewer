import { cpSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('index.html', 'dist/index.html');
cpSync('node_modules/occt-import-js/dist', 'dist/vendor/occt', { recursive: true });

const three = 'node_modules/three';
const vendor = 'dist/vendor/three';
cpSync(`${three}/LICENSE`, `${vendor}/LICENSE`);
for (const file of ['three.module.min.js', 'three.core.min.js']) {
  cpSync(`${three}/build/${file}`, `${vendor}/${file}`);
}

// Keep the add-on directory structure for relative imports and decoder URLs.
const addons = [
  'controls/OrbitControls.js',
  'environments/RoomEnvironment.js',
  'loaders/STLLoader.js',
  'loaders/GLTFLoader.js',
  'utils/BufferGeometryUtils.js', // imported by GLTFLoader
  'loaders/DRACOLoader.js',
  'libs/draco/gltf/draco_decoder.js',
  'libs/draco/gltf/draco_decoder.wasm',
  'libs/draco/gltf/draco_wasm_wrapper.js',
  'libs/meshopt_decoder.module.js',
];
for (const file of addons) {
  cpSync(`${three}/examples/jsm/${file}`, `${vendor}/jsm/${file}`);
}
