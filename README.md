# Waypost: what the Angular Router already does for you

A demo app for the native features of the Angular Router. Each of the 17 chapters takes something teams tend to build themselves, shows typical hand-written code, runs the native solution live and shows its source.

The app speaks English and German.

## Quickstart

You need Node.js 24 (22.22.3 or later also works) and pnpm.

```sh
pnpm install
pnpm dev
```

Open http://localhost:4200. There is no backend. A service with an artificial delay stands in for one.

## Chapters

| Chapter | Instead of | Native |
| --- | --- | --- |
| Params as inputs | subscribing to `paramMap` | `withComponentInputBinding` |
| Filters | filter service with local storage | query params, `queryParamsHandling`, `replaceUrl` |
| Tabs | `activeTab` field | child routes, `RouterLinkActive`, `routerOutletData` |
| Side panel | panel service with `isOpen` | named outlets |
| Special URLs | parsing `location.pathname` | `UrlMatcher`, `redirectTo` as a function |
| Access | login check in `ngOnInit` | `canActivate`, `canMatch`, `RedirectCommand` |
| Unsaved input | a check on every link | `canDeactivate`, `canceledNavigationResolution` |
| Load first | loading and error flags | `resolve`, `withNavigationErrorHandler`, `currentNavigation` |
| Load alongside (preview) | requests one after the other | `withRouterResources`, `nonBlocking` |
| Error pages (preview) | redirect to `/404` | `errorComponent`, `withErrorBoundaries`, wildcard route |
| Lazy loading | `import()` and `ViewContainerRef` | `loadComponent`, `loadChildren`, `PreloadingStrategy` |
| Wizards | root service with `reset()` | route `providers`, `withAutoCleanupInjectors` |
| Keep pages alive | hidden pages in the DOM | `RouteReuseStrategy` |
| Transitions | `setTimeout` before navigating | `withViewTransitions`, `info` |
| Scrolling | `window.scrollTo(0, 0)` | `withInMemoryScrolling` |
| Titles and breadcrumbs | `setTitle()` in every page | `title`, `TitleStrategy` |
| Tests | mocks of `Router` | `RouterTestingHarness` |

"Preview" marks APIs that Angular 22.3 ships as developer preview.

The language in the URL (`/de/...`) is native too: `APP_BASE_HREF` keeps it out of all routes, see `src/bootstrap.ts`.

Not shown: hash URLs, `UrlHandlingStrategy`, blocking or disabled initial navigation, server rendering and the experimental integration with the browser's Navigation API.

## Deployment

Every push to `main` that passes all checks is published to https://axeljaeger.github.io/angular-router-demo/ by the `deploy` job in `.github/workflows/ci.yml`. It needs "GitHub Actions" as the source under Settings > Pages.

GitHub Pages cannot rewrite unknown paths. `scripts/prepare-pages.mjs` therefore adds a `404.html` and one `index.html` per language and chapter.

## Structure

| Path | Content |
| --- | --- |
| `src/app/app.config.ts` | The complete router setup. |
| `src/app/lessons` | One file per chapter with its routes and components. `lessons.ts` holds the texts. |
| `src/app/routing` | Strategies and handlers that `app.config.ts` uses. |
| `src/app/shell` | Page layout, chapter page, demo frame and the recording of router events. |
| `src/handmade` | The hand-written counterparts. Type-checked, but never part of the app. |
| `scripts/generate-excerpts.mjs` | Copies marked `#region`s of the source into the app, so the code shown is the code that runs. It only leaves out translation ids. |

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the app with reload. |
| `pnpm build` | Builds to `dist/browser`. The web server has to answer unknown paths with `index.html`. |
| `pnpm start` | Serves the production build locally. |
| `pnpm typecheck` | Checks app, templates, hand-written examples and tests. |
| `pnpm test` | Tests the real routes with `RouterTestingHarness`. |
| `pnpm e2e` | Runs browser tests against the production build. Needs `pnpm exec playwright install chromium` once. |
| `pnpm extract-i18n` | Updates the English source catalog. |
| `pnpm check:i18n` | Finds missing, unused and outdated translations and differing placeholders. |

Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an installed Chromium instead of the one Playwright downloads.

A related demo shows [shared Zod validation with Angular and NestJS](https://github.com/axeljaeger/angular-nestjs-zod-demo).
