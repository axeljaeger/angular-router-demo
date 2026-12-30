// GitHub Pages cannot rewrite unknown paths to index.html. It serves 404.html
// for them instead, so a copy of the app there makes every route work when it
// is opened directly. Those answers carry the status 404, which browsers
// ignore but link previews may not. The start pages and chapters therefore get
// a real file each.
import { cp, mkdir, readFile } from 'node:fs/promises';

const dist = new URL('../dist/browser/', import.meta.url);
const routes = await readFile(new URL('../src/app/app.routes.ts', import.meta.url), 'utf8');
const chapters = [...routes.matchAll(/^ {2}chapter\('([\w-]+)'/gm)].map((match) => match[1]);
if (chapters.length === 0) throw new Error('No chapters found in app.routes.ts');

const index = new URL('index.html', dist);
await cp(index, new URL('404.html', dist));
for (const locale of ['en', 'de']) {
  for (const path of ['', ...chapters.map((chapter) => `${chapter}/`)]) {
    const folder = new URL(`${locale}/${path}`, dist);
    await mkdir(folder, { recursive: true });
    await cp(index, new URL('index.html', folder));
  }
}
