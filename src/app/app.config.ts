import { type ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  RouteReuseStrategy,
  TitleStrategy,
  UrlSerializer,
  provideRouter,
  withAutoCleanupInjectors,
  withComponentInputBinding,
  withErrorBoundaries,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withPreloading,
  withRouterConfig,
  withRouterResources,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { FailedNavigation } from './routing/failed-navigation';
import { KeepAliveStrategy } from './routing/keep-alive.strategy';
import { PreloadMarked } from './routing/preload-marked';
import { ShortLists } from './routing/short-lists.serializer';
import { SiteTitleStrategy } from './routing/site-title.strategy';
import { prepareTransition } from './routing/transitions';
import { DefaultErrorPage } from './shell/default-error-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // #region provide-router
    provideRouter(
      routes,
      // Params, query params and data arrive as inputs.
      withComponentInputBinding(),
      // Back restores the scroll position, #fragments are scrolled to.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      // Lazy routes marked with data.preload are fetched in the background.
      withPreloading(PreloadMarked),
      // Route changes run inside document.startViewTransition().
      withViewTransitions({ onViewTransitionCreated: prepareTransition }),
      // One place for everything that goes wrong during a navigation.
      withNavigationErrorHandler((failure) => inject(FailedNavigation).report(failure)),
      withRouterConfig({
        // A cancelled "back" returns to the right history entry.
        canceledNavigationResolution: 'computed',
        resolveNavigationPromiseOnError: true,
      }),
      // Services of a route are destroyed when the route is left.
      withAutoCleanupInjectors(),
      // Developer preview: signal resources and error components per route.
      withRouterResources(),
      withErrorBoundaries({ defaultErrorComponent: DefaultErrorPage }),
    ),
    { provide: TitleStrategy, useClass: SiteTitleStrategy },
    { provide: RouteReuseStrategy, useClass: KeepAliveStrategy },
    { provide: UrlSerializer, useClass: ShortLists },
    // #endregion provide-router
  ],
};
