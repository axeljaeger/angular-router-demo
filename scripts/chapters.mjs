// Which files a chapter shows. Files in one row stand next to each other:
// left the ones from src/handmade/<chapter>, right the ones from src/app.
// "both" lists files from src/app that are the same in both versions.
const CONFIG = 'app.config.ts';

export const CHAPTERS = {
  inputs: {
    both: ['lessons/inputs/inputs.routes.ts'],
    rows: [
      [['hut-page.html'], ['lessons/inputs/hut-page.html']],
      [['hut-page.ts'], ['lessons/inputs/hut-page.ts', `${CONFIG}#withComponentInputBinding`]],
    ],
  },
  filters: {
    both: ['lessons/filters/filters.routes.ts'],
    rows: [
      [['hut-search.html'], ['lessons/filters/hut-search.html']],
      [['hut-search.ts', 'filter-store.ts'], ['lessons/filters/hut-search.ts', `${CONFIG}#withComponentInputBinding`]],
    ],
  },
  lists: {
    both: ['lessons/lists/lists.routes.ts'],
    rows: [
      [['hut-compare.html'], ['lessons/lists/hut-compare.html']],
      [['hut-compare.ts'], ['lessons/lists/hut-compare.ts']],
    ],
  },
  matrix: {
    both: ['lessons/matrix/matrix.routes.ts'],
    rows: [
      [['hut-table.html'], ['lessons/matrix/hut-table.html']],
      [['hut-table.ts'], ['lessons/matrix/hut-table.ts']],
      [['hut-details.html'], ['lessons/matrix/hut-details.html']],
    ],
  },
  format: {
    both: ['lessons/format/format.routes.ts'],
    rows: [
      [['tour-plan.html'], ['lessons/format/tour-plan.html']],
      [['tour-plan.ts'], ['lessons/format/tour-plan.ts']],
      [['list-param.ts'], ['routing/short-lists.serializer.ts', `${CONFIG}#UrlSerializer`]],
    ],
  },
  tabs: {
    rows: [
      [['hut-tabs.html'], ['lessons/tabs/hut-tabs.html']],
      [['hut-tabs.ts'], ['lessons/tabs/hut-tabs.ts']],
      [['way-tab.ts'], ['lessons/tabs/way-tab.ts']],
      [['beds-tab.ts'], ['lessons/tabs/beds-tab.ts']],
      [[], ['lessons/tabs/tabs.routes.ts']],
    ],
  },
  panel: {
    rows: [
      [['panel-layout.html'], ['lessons/panel/panel-layout.html']],
      [['panel-layout.ts'], ['lessons/panel/panel-layout.ts']],
      [['panel-list.html'], ['lessons/panel/panel-list.html']],
      [['panel-list.ts'], ['lessons/panel/panel-list.ts']],
      [['panel-state.ts'], ['lessons/panel/hut-aside.html', 'lessons/panel/hut-aside.ts']],
      [[], ['lessons/panel/panel.routes.ts']],
    ],
  },
  urls: {
    rows: [
      [['urls.routes.ts'], ['lessons/urls/urls.routes.ts']],
      [['catch-all-page.html'], ['lessons/urls/nearest-hut.html']],
      [['catch-all-page.ts'], ['lessons/urls/nearest-hut.ts', 'lessons/urls/coordinates.ts']],
    ],
  },
  address: {
    rows: [
      [['address.routes.ts'], ['lessons/address/address.routes.ts']],
      [['hut-gallery.html'], ['lessons/address/hut-gallery.html']],
      [['hut-gallery.ts'], ['lessons/address/hut-gallery.ts']],
      [['masked-navigation.ts'], []],
    ],
  },
  access: {
    rows: [
      [['access.routes.ts'], ['lessons/access/access.routes.ts']],
      [['cash-book.ts'], ['lessons/access/cash-book.ts', 'lessons/access/guards.ts']],
      [['front-desk.ts'], ['lessons/access/warden-desk.ts', 'lessons/access/visitor-desk.ts']],
      [['login.ts'], ['lessons/access/login.ts']],
    ],
  },
  unsaved: {
    rows: [
      [['guest-book-entry.html'], ['lessons/unsaved/guest-book-entry.html']],
      [['guest-book-entry.ts'], ['lessons/unsaved/guest-book-entry.ts']],
      [[], ['lessons/unsaved/unsaved.routes.ts', `${CONFIG}#withRouterConfig`]],
    ],
  },
  state: {
    both: ['lessons/state/state.routes.ts'],
    rows: [
      [['pick-room.html'], ['lessons/state/pick-room.html']],
      [['pick-room.ts'], ['lessons/state/pick-room.ts']],
      [['reserved.html'], ['lessons/state/reserved.html']],
      [['reserved.ts'], ['lessons/state/reserved.ts']],
      [['handover.ts'], []],
    ],
  },
  resolve: {
    rows: [
      [['resolved-hut.html'], ['lessons/resolve/resolved-hut.html']],
      [['resolved-hut.ts'], ['lessons/resolve/resolved-hut.ts', 'lessons/resolve/resolvers.ts']],
      [[], ['lessons/resolve/resolve.routes.ts']],
      [[], ['routing/failed-navigation.ts', `${CONFIG}#withNavigationErrorHandler`]],
    ],
  },
  resources: {
    rows: [
      [['hut-weather.html'], ['lessons/resources/hut-weather.html']],
      [['hut-weather.ts'], ['lessons/resources/hut-weather.ts']],
      [[], ['lessons/resources/resources.routes.ts', `${CONFIG}#withRouterResources`]],
    ],
  },
  errors: {
    rows: [
      [['known-hut.ts'], ['lessons/errors/known-hut.ts', 'lessons/errors/unknown-hut.ts']],
      [['crash-page.html'], ['lessons/errors/lift-error.html']],
      [['crash-page.ts'], ['lessons/errors/lift-error.ts']],
      [['crash-handler.ts'], ['lessons/errors/errors.routes.ts', `${CONFIG}#withErrorBoundaries`]],
    ],
  },
  lazy: {
    rows: [
      [['lazy-demo.html'], ['lessons/lazy/lazy-demo.html']],
      [['lazy-demo.ts'], ['lessons/lazy/lazy-demo.ts']],
      [[], ['lessons/lazy/lazy.routes.ts', 'lessons/lazy/plugins.ts', 'routing/preload-marked.ts', `${CONFIG}#withPreloading`]],
    ],
  },
  scope: {
    both: ['lessons/scope/booking-frame.html'],
    rows: [
      [['booking-frame.ts'], ['lessons/scope/booking-frame.ts']],
      [['booking.ts'], ['lessons/scope/booking.ts']],
      [[], ['lessons/scope/scope.routes.ts', `${CONFIG}#withAutoCleanupInjectors`]],
    ],
  },
  reuse: {
    rows: [
      [['reuse-demo.html'], ['lessons/reuse/reuse-demo.html']],
      [['reuse-demo.ts'], ['lessons/reuse/reuse-demo.ts']],
      [[], ['lessons/reuse/reuse.routes.ts', 'routing/keep-alive.strategy.ts', `${CONFIG}#RouteReuseStrategy`]],
    ],
  },
  active: {
    both: ['lessons/active/active.routes.ts'],
    rows: [
      [['active-demo.html'], ['lessons/active/active-demo.html']],
      [['active-demo.ts'], ['lessons/active/active-demo.ts']],
    ],
  },
  progress: {
    rows: [
      [['progress-demo.html'], ['lessons/progress/progress-demo.html']],
      [['progress-demo.ts'], ['lessons/progress/progress-demo.ts']],
      [['visited-hut.ts'], ['lessons/progress/visited-hut.ts', 'lessons/progress/progress.routes.ts']],
      [['activity.ts'], ['lessons/progress/page-views.ts']],
    ],
  },
  transitions: {
    both: ['../styles.css#transitions'],
    rows: [
      [['hut-large.html'], ['lessons/transitions/hut-large.html']],
      [['hut-large.ts'], ['lessons/transitions/hut-large.ts']],
      [['animated-navigation.ts'], ['routing/transitions.ts', `${CONFIG}#withViewTransitions`]],
      [[], ['lessons/transitions/transitions.routes.ts']],
    ],
  },
  scroll: {
    both: ['lessons/scroll/scroll.routes.ts'],
    rows: [
      [['long-route.html'], ['lessons/scroll/long-route.html']],
      [['long-route.ts'], ['lessons/scroll/long-route.ts']],
      [['scroll-memory.ts'], [`${CONFIG}#withInMemoryScrolling`]],
    ],
  },
  titles: {
    both: ['lessons/titles/breadcrumbs.html'],
    rows: [
      [['breadcrumbs.ts', 'trail.ts'], ['lessons/titles/breadcrumbs.ts']],
      [['hut-title.ts'], ['lessons/titles/title-hint.ts', 'lessons/titles/titles.routes.ts']],
      [[], ['routing/site-title.strategy.ts', `${CONFIG}#TitleStrategy`]],
    ],
  },
  testing: {
    rows: [[['hut-page.spec.ts#mocks'], ['app.routes.spec.ts#harness']]],
  },
};
