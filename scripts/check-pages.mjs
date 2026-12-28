// Validate the exact public file set before any Pages artifact is uploaded.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gunzipSync } from 'node:zlib';

const root = 'dist';
const expected = new Set(['index.html', 'models/studio.hdr']);
for (const model of ['overview.glb', 'studies.glb']) {
  expected.add('models/' + model);
  expected.add('models/' + model + '.gz.bin');
}

const outputs = new Set(['index.js', 'index.css', 'Scene.js']);
const html = readFileSync(join(root, 'index.html'), 'utf8');
for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  const path = relative(root, join(entry.parentPath, entry.name)).replaceAll('\\', '/');
  if (entry.isDirectory() && ['assets', 'models'].includes(path)) continue;
  assert(entry.isFile(), 'Unexpected directory or link ' + path);
  if (expected.delete(path)) continue;
  const match = /^assets\/(index|Scene)-[\w-]+\.(js|css)$/.exec(path);
  assert(match && outputs.delete(match[1] + '.' + match[2]), 'Unexpected public file ' + path);
  if (match[1] === 'index') assert(html.includes('/Laptop-Hardware-Explorer/' + path), 'Wrong base for ' + path);
  assert(!readFileSync(join(root, path), 'utf8').includes('window.offlineModels ='), 'Offline payload detected');
}
assert.equal(expected.size + outputs.size, 0, 'Missing required release files');
for (const name of ['overview.glb', 'studies.glb', 'studio.hdr']) {
  const source = readFileSync(join('public/models', name));
  const output = join(root, 'models', name);
  assert(source.equals(readFileSync(output)), 'Public asset changed ' + name);
  if (name.endsWith('.glb')) {
    const compressed = readFileSync(output + '.gz.bin');
    assert(compressed.length < source.length && gunzipSync(compressed).equals(source), 'Invalid compressed model ' + name);
    console.log(name, source.length, 'bytes compressed to', compressed.length);
  }
}
console.log('Pages file set verified.');
