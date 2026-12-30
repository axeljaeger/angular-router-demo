// Copies marked regions of the real source into a JSON file, so the
// code shown in the app is the code that runs.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('src/generated/excerpts.json', root);

const NATIVE = {
  inputs: [['lessons/inputs.ts', 'routes'], ['lessons/inputs.ts', 'component']],
  filters: [['lessons/filters.ts', 'component']],
  tabs: [['lessons/tabs.ts', 'routes'], ['lessons/tabs.ts', 'tabs'], ['lessons/tabs.ts', 'tab']],
  panel: [['lessons/panel.ts', 'routes'], ['lessons/panel.ts', 'layout'], ['lessons/panel.ts', 'aside']],
  urls: [['lessons/urls.ts', 'routes'], ['lessons/urls.ts', 'matcher']],
  access: [['lessons/access.ts', 'routes'], ['lessons/access.ts', 'guards'], ['lessons/access.ts', 'sign-out']],
  unsaved: [['lessons/unsaved.ts', 'routes'], ['lessons/unsaved.ts', 'component']],
  resolve: [
    ['lessons/resolve.ts', 'routes'],
    ['lessons/resolve.ts', 'resolver'],
    ['lessons/resolve.ts', 'component'],
    ['routing/failed-navigation.ts', 'failed-navigation'],
    ['shell/app.ts', 'progress'],
    ['shell/app.html', 'progress'],
  ],
  resources: [['lessons/resources.ts', 'routes'], ['lessons/resources.ts', 'component']],
  errors: [['lessons/errors.ts', 'routes'], ['lessons/errors.ts', 'error-component']],
  lazy: [['lessons/lazy.ts', 'routes'], ['routing/preload-marked.ts', 'preload-marked']],
  scope: [['lessons/scope.ts', 'routes'], ['lessons/scope.ts', 'store']],
  reuse: [['lessons/reuse.ts', 'routes'], ['routing/keep-alive.strategy.ts', 'keep-alive']],
  transitions: [
    ['lessons/transitions.ts', 'list'],
    ['lessons/transitions.ts', 'detail'],
    ['routing/transitions.ts', 'prepare-transition'],
    ['../styles.css', 'transitions'],
  ],
  scroll: [['app.config.ts', 'provide-router'], ['lessons/scroll.ts', 'component']],
  titles: [
    ['lessons/titles.ts', 'routes'],
    ['routing/site-title.strategy.ts', 'title-strategy'],
    ['lessons/titles.ts', 'breadcrumbs'],
  ],
  testing: [['app.routes.spec.ts', 'harness']],
};

const excerpts = { config: await excerpt('src/app/app.config.ts', 'provide-router'), byHand: {}, native: {} };
for (const [id, regions] of Object.entries(NATIVE)) {
  excerpts.byHand[id] = await excerpt('src/handmade/examples.ts', id);
  excerpts.native[id] = await Promise.all(
    regions.map(([file, region]) => excerpt(new URL(`src/app/${file}`, root).pathname.slice(root.pathname.length), region)),
  );
}

const content = `${JSON.stringify(excerpts, null, 2)}\n`;
await mkdir(new URL('.', output), { recursive: true });
if ((await readFile(output, 'utf8').catch(() => '')) !== content) await writeFile(output, content);

async function excerpt(file, region) {
  const source = await readFile(new URL(file, root), 'utf8');
  const marker = (name) => String.raw`^[ \t]*(?://|/\*|<!--) #${name} ${region}(?: \*/| -->)?$`;
  const match = source.match(new RegExp(`${marker('region')}\\n(.*?)${marker('endregion')}`, 'ms'));
  if (!match) throw new Error(`Region "${region}" not found in ${file}`);
  return { file, code: dedent(withoutI18n(match[1])) };
}

/** Translation ids distract from the router. */
function withoutI18n(code) {
  return code.replace(/ i18n(-[\w-]+)?="[^"]*"/g, '').replace(/\$localize`:@@[^:]+:([^`]*)`/g, "'$1'");
}

function dedent(code) {
  const lines = code.trimEnd().split('\n');
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return lines.map((line) => line.slice(indent)).join('\n');
}
