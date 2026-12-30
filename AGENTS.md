# Agent instructions

This app shows that the Angular Router already solves what teams tend to build by hand.

- Use the native mechanism wherever one exists, also in the shell. Check the typings of the installed `@angular/router` before writing a helper.
- A chapter consists of a file in `src/app/lessons`, an entry in `lessons.ts`, a route in `app.routes.ts`, a `#region` in `src/handmade/examples.ts` and an entry in `scripts/generate-excerpts.mjs`.
- Mark APIs in developer preview with `preview: true`.
- Every text needs an id and a German translation. Run `pnpm extract-i18n`, then `pnpm check:i18n`.
- Test real routes with `RouterTestingHarness`, never with mocks of the router.
