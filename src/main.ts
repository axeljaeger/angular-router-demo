import { selectLocale } from './locale';

// The app is imported only after the translations are in place, so that no
// $localize call can run too early, not even one at module level.
selectLocale()
  .then(async (selection) => (await import('./bootstrap')).bootstrap(selection))
  .catch((error: unknown) => console.error(error));
