export type LessonId =
  | 'inputs'
  | 'filters'
  | 'tabs'
  | 'panel'
  | 'urls'
  | 'access'
  | 'unsaved'
  | 'resolve'
  | 'resources'
  | 'errors'
  | 'lazy'
  | 'scope'
  | 'reuse'
  | 'transitions'
  | 'scroll'
  | 'titles'
  | 'testing';

export interface Lesson {
  id: LessonId;
  /** Label in the navigation. */
  short: string;
  title: string;
  /** What teams tend to build, in a few words. */
  insteadOf: string;
  byHand: string;
  native: string;
  /** Missing for chapters without a demo. */
  tryIt?: string;
  limits?: string;
  preview?: boolean;
  /** Exported names, or "Route.x" for a property of a route. The most important one first. */
  apis: string[];
}

export const LESSON_GROUPS: { title: string; lessons: Lesson[] }[] = [
  {
    title: $localize`:@@group.url:The URL holds the state`,
    lessons: [
      {
        id: 'inputs',
        short: $localize`:@@inputs.short:Params as inputs`,
        title: $localize`:@@inputs.title:Read URL parameters`,
        insteadOf: $localize`:@@inputs.insteadOf:subscribe to paramMap in every page`,
        byHand: $localize`:@@inputs.byHand:Every page subscribes to ActivatedRoute, copies values into fields and has to unsubscribe.`,
        native: $localize`:@@inputs.native:The router sets path params, query params and route data as inputs of the page. The page does not know that a router exists.`,
        tryIt: $localize`:@@inputs.try:Switch huts and units. The page component stays the same, only its inputs change.`,
        apis: ['withComponentInputBinding'],
      },
      {
        id: 'filters',
        short: $localize`:@@filters.short:Filters`,
        title: $localize`:@@filters.title:Keep filters and sorting`,
        insteadOf: $localize`:@@filters.insteadOf:filter service with local storage`,
        byHand: $localize`:@@filters.byHand:A service holds the filter and syncs it to storage. Links cannot be shared, and the back button ignores it.`,
        native: $localize`:@@filters.native:The query params are the state. Merging keeps the other filters, and replaceUrl avoids a history entry per key stroke.`,
        tryIt: $localize`:@@filters.try:Type something, sort, then reload the browser tab or copy the address into a new one.`,
        apis: ['QueryParamsHandling', 'Router', 'RouterLink'],
      },
      {
        id: 'tabs',
        short: $localize`:@@tabs.short:Tabs`,
        title: $localize`:@@tabs.title:Build tabs`,
        insteadOf: $localize`:@@tabs.insteadOf:activeTab field and a switch`,
        byHand: $localize`:@@tabs.byHand:A field stores the active tab, the template compares it for every tab, and a reload jumps back to the first one.`,
        native: $localize`:@@tabs.native:Tabs are child routes. RouterLinkActive marks the link, also for screen readers, and the outlet hands data to the tab.`,
        tryIt: $localize`:@@tabs.try:Switch tabs, then use the arrows in the frame to go back.`,
        apis: ['RouterLinkActive', 'ROUTER_OUTLET_DATA', 'Route.children'],
      },
      {
        id: 'panel',
        short: $localize`:@@panel.short:Side panel`,
        title: $localize`:@@panel.title:Open a side panel`,
        insteadOf: $localize`:@@panel.insteadOf:panel service with isOpen`,
        byHand: $localize`:@@panel.byHand:A global service knows whether the panel is open and what it shows. The back button closes the page instead of the panel.`,
        native: $localize`:@@panel.native:A named outlet has its own place in the URL. Page and panel navigate independently of each other.`,
        tryIt: $localize`:@@panel.try:Open a hut, then switch between list and profiles. The panel stays open. Back closes it.`,
        apis: ['RouterOutlet', 'Route.outlet'],
      },
      {
        id: 'urls',
        short: $localize`:@@urls.short:Special URLs`,
        title: $localize`:@@urls.title:Handle unusual and old URLs`,
        insteadOf: $localize`:@@urls.insteadOf:parse location.pathname yourself`,
        byHand: $localize`:@@urls.byHand:A component takes the URL apart with regular expressions and navigates away again when it finds an old address.`,
        native: $localize`:@@urls.native:A matcher decides whether a route fits and hands over params. A redirect can be a function and see the query params.`,
        tryIt: $localize`:@@urls.try:Follow the three links and compare the address with the link target in the router report below.`,
        apis: ['UrlMatcher', 'RedirectFunction', 'Route.redirectTo'],
      },
    ],
  },
  {
    title: $localize`:@@group.access:Coming and going`,
    lessons: [
      {
        id: 'access',
        short: $localize`:@@access.short:Access`,
        title: $localize`:@@access.title:Protect pages`,
        insteadOf: $localize`:@@access.insteadOf:check the login in ngOnInit`,
        byHand: $localize`:@@access.byHand:The page checks the login itself. It is already created by then, flashes up and has started its requests.`,
        native: $localize`:@@access.native:canActivate stops the navigation before the page exists. canMatch picks between two routes with the same path, and lazy code of the other one is never loaded.`,
        tryIt: $localize`:@@access.try:Open the cash book as a visitor and sign in. Then compare the front desk before and after signing out.`,
        limits: $localize`:@@access.limits:A guard is no security boundary. The server has to check every request itself.`,
        apis: ['CanActivateFn', 'CanMatchFn', 'RedirectCommand'],
      },
      {
        id: 'unsaved',
        short: $localize`:@@unsaved.short:Unsaved input`,
        title: $localize`:@@unsaved.title:Warn about unsaved input`,
        insteadOf: $localize`:@@unsaved.insteadOf:a check on every link`,
        byHand: $localize`:@@unsaved.byHand:Every button that leaves the form asks first. The browser's back button and the main menu are forgotten.`,
        native: $localize`:@@unsaved.native:canDeactivate covers every way out within the app. It may wait for a dialog, and a refused step back leaves the history intact.`,
        tryIt: $localize`:@@unsaved.try:Write something, then try to leave: with the button, the arrows in the frame or the chapter list.`,
        limits: $localize`:@@unsaved.limits:Closing or reloading the tab bypasses the router. That still needs the browser's beforeunload event.`,
        apis: ['CanDeactivateFn', 'RouterConfigOptions'],
      },
    ],
  },
  {
    title: $localize`:@@group.data:Data and errors`,
    lessons: [
      {
        id: 'resolve',
        short: $localize`:@@resolve.short:Load first`,
        title: $localize`:@@resolve.title:Load data before the page`,
        insteadOf: $localize`:@@resolve.insteadOf:loading and error flags in every page`,
        byHand: $localize`:@@resolve.byHand:Each page starts empty, manages flags for loading and errors and has to discard late answers after a quick change.`,
        native: $localize`:@@resolve.native:A resolver loads during the navigation. Outdated navigations are cancelled, errors go to one central handler, and one signal drives the progress bar.`,
        tryIt: $localize`:@@resolve.try:Click two huts in quick succession, then the one that fails. Watch the yellow bar at the top edge.`,
        apis: ['ResolveFn', 'withNavigationErrorHandler', 'Router', 'RunGuardsAndResolvers'],
      },
      {
        id: 'resources',
        short: $localize`:@@resources.short:Load alongside`,
        title: $localize`:@@resources.title:Show the page while slow data loads`,
        insteadOf: $localize`:@@resources.insteadOf:start requests in the page, one after the other`,
        byHand: $localize`:@@resources.byHand:The page exists first and only then starts to load. The second request waits for the first one.`,
        native: $localize`:@@resources.native:The route starts all resources at once. It waits for the important ones, the others arrive as signals and can be reloaded one by one.`,
        tryIt: $localize`:@@resources.try:Pick a hut. The page appears before the weather. Measure again without a navigation.`,
        preview: true,
        apis: ['withRouterResources', 'nonBlocking', 'Route.resources'],
      },
      {
        id: 'errors',
        short: $localize`:@@errors.short:Error pages`,
        title: $localize`:@@errors.title:Contain crashes and dead ends`,
        insteadOf: $localize`:@@errors.insteadOf:try/catch and a redirect to /404`,
        byHand: $localize`:@@errors.byHand:A global ErrorHandler redirects to an error page. The address the user wanted is lost.`,
        native: $localize`:@@errors.native:canMatch lets unknown ids fall through to the wildcard route. If a page crashes, its outlet shows the error component and the rest keeps running.`,
        tryIt: $localize`:@@errors.try:Open all four pages. The address always stays the one you asked for.`,
        preview: true,
        apis: ['withErrorBoundaries', 'Route.errorComponent', 'Route.canMatch'],
      },
    ],
  },
  {
    title: $localize`:@@group.lifetime:Loading and lifetime`,
    lessons: [
      {
        id: 'lazy',
        short: $localize`:@@lazy.short:Lazy loading`,
        title: $localize`:@@lazy.title:Load code when it is needed`,
        insteadOf: $localize`:@@lazy.insteadOf:import() and ViewContainerRef`,
        byHand: $localize`:@@lazy.byHand:A wrapper imports the component, creates it in a container and handles repeated clicks itself.`,
        native: $localize`:@@lazy.native:One line per route. A preloading strategy decides what is fetched in the background after a navigation.`,
        tryIt: $localize`:@@lazy.try:The first page is loaded before you click. The second one waits for you.`,
        apis: ['Route.loadComponent', 'Route.loadChildren', 'PreloadingStrategy', 'withPreloading'],
      },
      {
        id: 'scope',
        short: $localize`:@@scope.short:Wizards`,
        title: $localize`:@@scope.title:Share state between the steps of a wizard`,
        insteadOf: $localize`:@@scope.insteadOf:root service with reset()`,
        byHand: $localize`:@@scope.byHand:A global service outlives the wizard. Whoever forgets reset() finds the data of the last booking.`,
        native: $localize`:@@scope.native:Services in the providers of a route exist for this route and its children. When the user leaves, the router destroys them.`,
        tryIt: $localize`:@@scope.try:Fill in the steps, look at the summary, cancel and start again.`,
        apis: ['Route.providers', 'withAutoCleanupInjectors'],
      },
      {
        id: 'reuse',
        short: $localize`:@@reuse.short:Keep pages alive`,
        title: $localize`:@@reuse.title:Come back to a page as you left it`,
        insteadOf: $localize`:@@reuse.insteadOf:hide pages with display: none`,
        byHand: $localize`:@@reuse.byHand:All pages stay in the DOM and only one is visible. They keep running, and the URL does not know about them.`,
        native: $localize`:@@reuse.native:A reuse strategy keeps selected pages, including everything typed into them, and attaches them again later.`,
        tryIt: $localize`:@@reuse.try:Type into both lists and switch back and forth. Visit another chapter in between.`,
        limits: $localize`:@@reuse.limits:Kept pages use memory and do not reload their data. Mark only the few that need it.`,
        apis: ['RouteReuseStrategy', 'BaseRouteReuseStrategy'],
      },
    ],
  },
  {
    title: $localize`:@@group.around:Around the page`,
    lessons: [
      {
        id: 'transitions',
        short: $localize`:@@transitions.short:Transitions`,
        title: $localize`:@@transitions.title:Animate page changes`,
        insteadOf: $localize`:@@transitions.insteadOf:delay navigation with setTimeout`,
        byHand: $localize`:@@transitions.byHand:The old page fades out, a timer waits, then the navigation starts. Every click takes longer.`,
        native: $localize`:@@transitions.native:The browser animates between both pages. Elements with the same name move to their new place, and info on the link carries the direction.`,
        tryIt: $localize`:@@transitions.try:Open a profile and leaf through the huts in both directions.`,
        limits: $localize`:@@transitions.limits:Browsers without view transitions simply switch pages. The same happens here if your system asks for reduced motion.`,
        apis: ['withViewTransitions', 'ViewTransitionInfo'],
      },
      {
        id: 'scroll',
        short: $localize`:@@scroll.short:Scrolling`,
        title: $localize`:@@scroll.title:Restore the scroll position`,
        insteadOf: $localize`:@@scroll.insteadOf:window.scrollTo(0, 0) after each navigation`,
        byHand: $localize`:@@scroll.byHand:A subscription scrolls up after every navigation. After going back, users have to find their place again.`,
        native: $localize`:@@scroll.native:New pages start at the top, back returns to the old position, and fragments scroll to their element. Single links can opt out.`,
        tryIt: $localize`:@@scroll.try:Jump to a hut, take a break there and come back with the back button.`,
        apis: ['withInMemoryScrolling', 'NavigationBehaviorOptions'],
      },
      {
        id: 'titles',
        short: $localize`:@@titles.short:Titles and breadcrumbs`,
        title: $localize`:@@titles.title:Set page titles and breadcrumbs`,
        insteadOf: $localize`:@@titles.insteadOf:setTitle() in every page`,
        byHand: $localize`:@@titles.byHand:Every page sets its title and its breadcrumbs. One forgotten call and the old title stays.`,
        native: $localize`:@@titles.native:The title belongs to the route and may be computed. A strategy adds the site name, and breadcrumbs come from the same titles.`,
        tryIt: $localize`:@@titles.try:Go two levels deep and watch the title and the breadcrumbs.`,
        apis: ['Route.title', 'TitleStrategy'],
      },
      {
        id: 'testing',
        short: $localize`:@@testing.short:Tests`,
        title: $localize`:@@testing.title:Test routes`,
        insteadOf: $localize`:@@testing.insteadOf:mocks of Router and ActivatedRoute`,
        byHand: $localize`:@@testing.byHand:Mocks imitate the router. The test stays green even if path, guard and input no longer fit together.`,
        native: $localize`:@@testing.native:The harness navigates with the real router and the real routes. Guards, redirects and inputs are tested along the way.`,
        apis: ['testing/RouterTestingHarness'],
      },
    ],
  },
];

export const LESSONS: Lesson[] = LESSON_GROUPS.flatMap((group) => group.lessons);

export function apiUrl(name: string): string {
  const api = 'https://angular.dev/api/router/';
  return api + (name.startsWith('Route.') ? name.replace('.', '#') : name);
}

/** Without the folder that only the documentation needs. */
export function apiLabel(name: string): string {
  return name.replace('testing/', '');
}
