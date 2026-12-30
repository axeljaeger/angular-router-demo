// Copies the source into a JSON file, so the code shown in the app is the code
// that runs. Leaves out imports, translation ids and test ids, wraps the lines
// for two columns and highlights the syntax.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, posix } from 'node:path';
import prettier from 'prettier';
import { createCssVariablesTheme, createHighlighter } from 'shiki';
import ts from 'typescript';
import { CHAPTERS } from './chapters.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('src/generated/excerpts.json', root);
const CONFIG = 'src/app/app.config.ts';

const LANGUAGES = { '.ts': 'angular-ts', '.html': 'angular-html', '.css': 'css' };
const PARSERS = { '.ts': 'typescript', '.html': 'angular', '.css': 'css' };

const highlighter = await createHighlighter({
  themes: [createCssVariablesTheme({ name: 'classes', variablePrefix: '' })],
  langs: Object.values(LANGUAGES),
});

const chapters = {};
for (const [id, { both = [], rows }] of Object.entries(CHAPTERS)) {
  chapters[id] = {
    both: await excerpts(both.map(inApp)),
    rows: await Promise.all(
      rows.map(async ([byHand, native]) => ({
        byHand: await excerpts(byHand.map((file) => `src/handmade/${id}/${file}`)),
        native: await excerpts(native.map(inApp)),
      })),
    ),
  };
}

const config = await excerpt(`${CONFIG}#provide-router`);
const content = `${JSON.stringify({ config, chapters }, null, 2)}\n`;
await mkdir(new URL('.', output), { recursive: true });
if ((await readFile(output, 'utf8').catch(() => '')) !== content) await writeFile(output, content);

function inApp(file) {
  return posix.join('src/app', file);
}

function excerpts(references) {
  return Promise.all(references.map(excerpt));
}

/** "file" for a whole file, "file#name" for a region or for one feature of the router configuration. */
async function excerpt(reference) {
  const [file, name] = reference.split('#');
  const extension = extname(file);
  const source = await readFile(new URL(file, root), 'utf8');
  const isFeature = file === CONFIG && name !== 'provide-router';
  let code = isFeature ? feature(source, name) : name ? region(source, name, file) : source;
  if (extension === '.ts') code = withoutImports(code);
  code = withoutIds(code);
  // Members of a class and arguments of a call cannot be parsed on their own.
  if (!name || isFeature || extension !== '.ts' || file.endsWith('.spec.ts')) {
    code = await prettier.format(code, {
      parser: PARSERS[extension],
      printWidth: 66,
      singleQuote: true,
      htmlWhitespaceSensitivity: 'ignore',
    });
  }
  return { file, kind: kindOf(file, source), html: highlight(code.trim().replace(isFeature ? /;$/ : '', ''), LANGUAGES[extension]) };
}

function kindOf(file, source) {
  if (file === CONFIG) return 'config';
  if (file.endsWith('.routes.ts')) return 'routes';
  if (file.endsWith('.spec.ts')) return 'test';
  if (file.endsWith('.html')) return 'template';
  if (file.endsWith('.css')) return 'styles';
  if (source.includes('@Component(')) return 'component';
  return source.includes('@Service(') ? 'service' : 'function';
}

function region(source, name, file) {
  const marker = (word) => String.raw`^[ \t]*(?://|/\*|<!--) #${word} ${name}(?: \*/| -->)?$`;
  const match = source.match(new RegExp(`${marker('region')}\\n(.*?)${marker('endregion')}`, 'ms'));
  if (!match) throw new Error(`Region "${name}" not found in ${file}`);
  return dedent(match[1]);
}

/** One argument of provideRouter() or one provider, with its comment and its surroundings. */
function feature(source, name) {
  const tree = ts.createSourceFile(CONFIG, source, ts.ScriptTarget.Latest, true);
  let found;
  const visit = (node) => {
    const isArgument = ts.isCallExpression(node) && node.expression.getText() === name;
    const isProvider =
      ts.isObjectLiteralExpression(node) &&
      node.properties.some((property) => property.name?.getText() === 'provide' && property.initializer?.getText() === name);
    if (isArgument || isProvider) found = { node, isArgument };
    else ts.forEachChild(node, visit);
  };
  visit(tree);
  if (!found) throw new Error(`"${name}" not found in ${CONFIG}`);

  const lines = dedent(' '.repeat(100) + '\n' + indentOf(source, found.node) + found.node.getFullText().trim())
    .split('\n')
    .slice(1);
  if (!found.isArgument) return `providers: [\n  // …\n${indent(lines)},\n]`;
  return `provideRouter(\n  routes,\n${indent(lines)},\n  // …\n)`;
}

function indentOf(source, node) {
  return source.slice(source.lastIndexOf('\n', node.getStart()) + 1, node.getStart()).match(/^\s*/)[0];
}

function indent(lines) {
  return lines.map((line) => `  ${line}`).join('\n');
}

function withoutImports(code) {
  return code.replace(/^import [^;]*;\n/gm, '');
}

/** Translation ids and test ids distract from the router. */
function withoutIds(code) {
  return code
    .replace(/ i18n(-[\w-]+)?="[^"]*"/g, '')
    .replace(/ (data-testid|\[attr\.data-testid\])="[^"]*"/g, '')
    .replace(/<ng-container>([^<]*)<\/ng-container>/g, '$1')
    .replace(/\$localize`:@@[^:]+:([^`]*)`/g, "'$1'");
}

function dedent(code) {
  const lines = code.trimEnd().split('\n');
  const width = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return lines.map((line) => line.slice(width)).join('\n');
}

/** Classes instead of inline styles, which Angular would remove. */
function highlight(code, lang) {
  const { tokens } = highlighter.codeToTokens(code, { lang, theme: 'classes' });
  return tokens
    .map((line) => {
      const parts = [];
      for (const { content, color = '' } of line) {
        const name = color.match(/token-([\w-]+)/)?.[1] ?? '';
        const last = parts.at(-1);
        if (last && (last.name === name || !content.trim())) last.content += content;
        else parts.push({ name, content });
      }
      return parts
        .map(({ name, content }) => (name ? `<span class="token-${name}">${escape(content)}</span>` : escape(content)))
        .join('');
    })
    .join('\n');
}

function escape(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
