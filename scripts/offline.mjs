// Bundle a local copy for hardware tests without Node or a network on the laptop.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { build } from 'vite';

const { output } = await build({
  define: { 'import.meta.env.VITE_OFFLINE': JSON.stringify('true') },
  build: { write: false, rolldownOptions: { output: { codeSplitting: false } } },
});
const scripts = output.filter(item => item.type === 'chunk');
const styles = output.filter(item => item.fileName.endsWith('.css'));
if (scripts.length !== 1 || styles.length !== 1) throw Error('Expected one script and stylesheet');
const models = {};
for (const file of ['overview.glb', 'studies.glb', 'studio.hdr']) {
  models[file] = 'data:application/octet-stream;base64,' + await readFile('public/models/' + file, 'base64');
}
// An optional private JPEG is embedded only in the explicitly requested local copy.
const photo = process.argv[2] ? await readFile(process.argv[2], 'base64') : '';
const html = `<!doctype html>
<html lang="en"><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Inside My Laptop · Offline</title>
<style>${styles[0].source}</style>
<div id="root"></div>
<script type="module">
window.offlineModels = ${JSON.stringify(models)};
const portrait = '${photo}';
if (portrait) {
  const bytes = Uint8Array.from(atob(portrait), c => c.charCodeAt(0));
  window.offlinePortrait = new File([bytes], 'portrait.jpg', { type: 'image/jpeg' });
}
location.hash = '/viewer';
${scripts[0].code.replace(/<\/script/gi, '<\\/script')}
</script></html>`;
await mkdir('dist', { recursive: true });
await writeFile(photo ? 'E41-55-private.html' : 'dist/E41-55.html', html);
