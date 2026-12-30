export type LessonId =
  | 'inputs'
  | 'filters'
  | 'lists'
  | 'matrix'
  | 'format'
  | 'tabs'
  | 'panel'
  | 'urls'
  | 'address'
  | 'access'
  | 'unsaved'
  | 'state'
  | 'resolve'
  | 'resources'
  | 'errors'
  | 'lazy'
  | 'scope'
  | 'reuse'
  | 'active'
  | 'progress'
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
        byHand: $localize`:@@inputs.byHand:Every page subscribes to ActivatedRoute and copies the values into signals. Its tests have to provide an ActivatedRoute, too.`,
        native: $localize`:@@inputs.native:The router sets path params, query params and route data as inputs of the page. The routes stay the same, only one switch in the router configuration is needed.`,
        tryIt: $localize`:@@inputs.try:Switch huts and units. The page component stays the same, only its inputs change.`,
        apis: ['withComponentInputBinding'],
      },
      {
        id: 'filters',
        short: $localize`:@@filters.short:Filters`,
        title: $localize`:@@filters.title:Keep filters and sorting`,
        insteadOf: $localize`:@@filters.insteadOf:filter service with local storage`,
        byHand: $localize`:@@filters.byHand:A service holds the filter in signals and syncs it to storage. Links cannot be shared, and the back button ignores it.`,
        native: $localize`:@@filters.native:The query params are the state. Merging keeps the other filters, and replaceUrl avoids a history entry per key stroke.`,
        tryIt: $localize`:@@filters.try:Type something, sort, then reload the browser tab or copy the address into a new one.`,
        apis: ['QueryParamsHandling', 'Router', 'RouterLink'],
      },
      {
        id: 'lists',
        short: $localize`:@@lists.short:Lists`,
        title: $localize`:@@lists.title:Keep a list in the URL`,
        insteadOf: $localize`:@@lists.insteadOf:join(',') and split(',')`,
        byHand: $localize`:@@lists.byHand:The list becomes one text with commas and is taken apart again. That works until a value contains a comma itself.`,
        native: $localize`:@@lists.native:An array in queryParams becomes one param per value: hut=a&hut=b. Special characters are escaped, and an empty array removes the param.`,
        tryIt: $localize`:@@lists.try:Select a single hut and look at the value from the URL. Then reload the browser tab: the array has turned into a plain string.`,
        limits: $localize`:@@lists.limits:A URL cannot tell a single value from a list with one entry. After a link inside the app the input still gets the array, but after a reload or from a shared link it gets a string. Handle both, as shown here, or use queryParamMap.getAll(), which always returns an array.`,
        apis: ['Params', 'ParamMap', 'RouterLink'],
      },
      {
        id: 'matrix',
        short: $localize`:@@matrix.short:Objects`,
        title: $localize`:@@matrix.title:Keep an object in the URL`,
        insteadOf: $localize`:@@matrix.insteadOf:JSON.stringify() into a query param`,
        byHand: $localize`:@@matrix.byHand:The options are packed into one query param as JSON. The address is hard to read, broken JSON has to be caught, and every link on the way has to pass the param on.`,
        native: $localize`:@@matrix.native:An object after a path segment becomes its matrix params: huts;sort=altitude;beds=30. They belong to this segment, so relative links to a hut and back keep them.`,
        tryIt: $localize`:@@matrix.try:Sort and filter, open a hut and go back to the list. Watch where the options are in the address.`,
        limits: $localize`:@@matrix.limits:The object has to be flat, and every value arrives as text. An array would become one text with commas, so lists belong in repeated query params.`,
        apis: ['Params', 'UrlSegment', 'RouterLink'],
      },
      {
        id: 'format',
        short: $localize`:@@format.short:URL format`,
        title: $localize`:@@format.title:Give the URL your own format`,
        insteadOf: $localize`:@@format.insteadOf:convert params in every component`,
        byHand: $localize`:@@format.byHand:Two small helpers turn the list into text and back. Every link and every page has to use them, and whoever forgets one gets the raw text.`,
        native: $localize`:@@format.native:A UrlSerializer translates between address and router in one place. Links pass arrays and pages get arrays, as if the format were built in.`,
        tryIt: $localize`:@@format.try:Pick several stages and watch the address. Then edit it in your browser.`,
        limits: $localize`:@@format.limits:There is one serializer for the whole app. This one only touches params it knows by name, and their values must not contain commas. As in the chapter about lists, a single value arrives as a string.`,
        apis: ['UrlSerializer', 'DefaultUrlSerializer', 'UrlTree'],
      },
      {
        id: 'tabs',
        short: $localize`:@@tabs.short:Tabs`,
        title: $localize`:@@tabs.title:Build tabs`,
        insteadOf: $localize`:@@tabs.insteadOf:tab signal and a @switch`,
        byHand: $localize`:@@tabs.byHand:A signal stores the active tab, the template compares it for every tab, and a reload jumps back to the first one.`,
        native: $localize`:@@tabs.native:Tabs are child routes. RouterLinkActive marks the link, also for screen readers. A tab gets the params of its parent route as inputs, and other data through the outlet.`,
        tryIt: $localize`:@@tabs.try:Switch tabs, then use the arrows in the frame to go back.`,
        limits: $localize`:@@tabs.limits:Until Angular 21, a tab only got the params of its parent route with paramsInheritanceStrategy: 'always'. Since version 22 this is the default.`,
        apis: ['RouterLinkActive', 'ROUTER_OUTLET_DATA', 'Route.children'],
      },
      {
        id: 'panel',
        short: $localize`:@@panel.short:Side panel`,
        title: $localize`:@@panel.title:Open a side panel`,
        insteadOf: $localize`:@@panel.insteadOf:panel service with open() and close()`,
        byHand: $localize`:@@panel.byHand:A global service knows whether the panel is open and what it shows. The back button closes the page instead of the panel.`,
        native: $localize`:@@panel.native:A named outlet has its own place in the URL. Page and panel navigate independently of each other.`,
        tryIt: $localize`:@@panel.try:Open a hut, then switch between list and profiles. The panel stays open. Back closes it.`,
        apis: ['RouterOutlet', 'Route.outlet'],
      },
      {
        id: 'urls',
        short: $localize`:@@urls.short:Special URLs`,
        title: $localize`:@@urls.title:Handle unusual and old URLs`,
        insteadOf: $localize`:@@urls.insteadOf:take the URL apart in a catch-all page`,
        byHand: $localize`:@@urls.byHand:A catch-all page takes the URL apart with a regular expression and navigates away again when it finds an old address.`,
        native: $localize`:@@urls.native:A matcher decides whether a route fits and hands over params. A redirect can be a function and see the query params.`,
        tryIt: $localize`:@@urls.try:Follow the three links and compare the address with the link target in the router report below.`,
        apis: ['UrlMatcher', 'RedirectFunction', 'Route.redirectTo'],
      },
      {
        id: 'address',
        short: $localize`:@@address.short:Different address`,
        title: $localize`:@@address.title:Show a different address than the loaded page`,
        insteadOf: $localize`:@@address.insteadOf:Location.go() after the navigation`,
        byHand: $localize`:@@address.byHand:The navigation hides its address and a second call sets the desired one. The router does not know this history entry, so back opens another page than before.`,
        native: $localize`:@@address.native:browserUrl separates what is loaded from what the address bar shows. It works on links and in redirects of guards, and back leads to the right page again.`,
        tryIt: $localize`:@@address.try:Open a preview, then copy the address into a new tab: there it is the full page. After that try the closed summit.`,
        limits: $localize`:@@address.limits:The router does not check whether address and page belong together. The shown address needs a route that others can open.`,
        apis: ['NavigationBehaviorOptions', 'RedirectCommand', 'RouterLink'],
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
        insteadOf: $localize`:@@access.insteadOf:check the login in every page`,
        byHand: $localize`:@@access.byHand:The page checks the login itself. By then its code is loaded and the page is created. Every protected page repeats the check.`,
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
      {
        id: 'state',
        short: $localize`:@@state.short:Handing over data`,
        title: $localize`:@@state.title:Hand data to the next page`,
        insteadOf: $localize`:@@state.insteadOf:service that carries values to the next page`,
        byHand: $localize`:@@state.byHand:A global service keeps the last value. After a reload it is empty, and going back shows the latest value instead of the one from back then.`,
        native: $localize`:@@state.native:state on the link belongs to the history entry. It survives a reload, and back and forward bring the matching value.`,
        tryIt: $localize`:@@state.try:Reserve one hut, go back and reserve another. Then step back and forward, and reload the browser tab.`,
        limits: $localize`:@@state.limits:The state is not part of the address. A shared link does not have it, so the page needs an answer for that. It can hold data, but no functions.`,
        apis: ['NavigationBehaviorOptions', 'RouterLink'],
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
        insteadOf: $localize`:@@resolve.insteadOf:loading and error states in every page`,
        byHand: $localize`:@@resolve.byHand:resource() takes care of loading and late answers. But each page still starts empty and brings its own loading and error states.`,
        native: $localize`:@@resolve.native:A resolver loads during the navigation. Outdated navigations are cancelled, and errors go to one central handler. The route says which changes need new data.`,
        tryIt: $localize`:@@resolve.try:Click two huts in quick succession, then the one that fails. Switch the unit: the time of loading stays the same.`,
        apis: ['ResolveFn', 'withNavigationErrorHandler', 'Router', 'RunGuardsAndResolvers'],
      },
      {
        id: 'resources',
        short: $localize`:@@resources.short:Load alongside`,
        title: $localize`:@@resources.title:Show the page while slow data loads`,
        insteadOf: $localize`:@@resources.insteadOf:start all requests in the page`,
        byHand: $localize`:@@resources.byHand:The page has to be loaded and created before the first request starts. It handles the missing hut and the missing weather itself.`,
        native: $localize`:@@resources.native:The route starts all resources at once. It waits for the important ones, the others arrive as signals and can be reloaded one by one.`,
        tryIt: $localize`:@@resources.try:Pick a hut. The page appears before the weather. Measure again without a navigation.`,
        preview: true,
        apis: ['withRouterResources', 'nonBlocking', 'Route.resources'],
      },
      {
        id: 'errors',
        short: $localize`:@@errors.short:Error pages`,
        title: $localize`:@@errors.title:Contain crashes and dead ends`,
        insteadOf: $localize`:@@errors.insteadOf:global ErrorHandler and an error page`,
        byHand: $localize`:@@errors.byHand:A global ErrorHandler replaces the whole page, even if only a small part crashed. Pages with an id in the URL check for unknown ids themselves.`,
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
        insteadOf: $localize`:@@lazy.insteadOf:import() and NgComponentOutlet`,
        byHand: $localize`:@@lazy.byHand:The component imports the pages itself, ignores outdated clicks and starts the preloading. The URL does not know which page is open.`,
        native: $localize`:@@lazy.native:One line per route. A preloading strategy decides what is fetched in the background after a navigation. resetConfig() adds routes that were unknown at build time.`,
        tryIt: $localize`:@@lazy.try:The first page is loaded before you click. The second one waits for you. The plugin adds a third one.`,
        limits: $localize`:@@lazy.limits:Routes from resetConfig() are gone after a reload. Real plugins have to be registered before the first navigation. To show or hide known pages, canMatch is enough.`,
        apis: ['Route.loadComponent', 'Route.loadChildren', 'PreloadingStrategy', 'withPreloading'],
      },
      {
        id: 'scope',
        short: $localize`:@@scope.short:Wizards`,
        title: $localize`:@@scope.title:Share state between the steps of a wizard`,
        insteadOf: $localize`:@@scope.insteadOf:root service with reset()`,
        byHand: $localize`:@@scope.byHand:A global service outlives the wizard. Somebody has to reset it when the wizard is left, field by field.`,
        native: $localize`:@@scope.native:Services in the providers of a route exist for this route and its children. When the user leaves, the router destroys them.`,
        tryIt: $localize`:@@scope.try:Fill in the steps, look at the summary, cancel and start again.`,
        limits: $localize`:@@scope.limits:If only components need the service, the providers of the frame component work as well. A route also shares it with its guards and resolvers.`,
        apis: ['Route.providers', 'withAutoCleanupInjectors'],
      },
      {
        id: 'reuse',
        short: $localize`:@@reuse.short:Keep pages alive`,
        title: $localize`:@@reuse.title:Come back to a page as you left it`,
        insteadOf: $localize`:@@reuse.insteadOf:hide pages with [hidden]`,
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
        id: 'active',
        short: $localize`:@@active.short:Where am I?`,
        title: $localize`:@@active.title:Know which part of the app is open`,
        insteadOf: $localize`:@@active.insteadOf:router.url.startsWith()`,
        byHand: $localize`:@@active.byHand:The code compares texts. That also matches addresses that merely start the same, and an exact comparison breaks with the first query param.`,
        native: $localize`:@@active.native:isActive() returns a signal and compares path segments. Options say whether subpages, query params, matrix params and the fragment count.`,
        tryIt: $localize`:@@active.try:Open a hut, then the huts for sale. The submenu knows the difference.`,
        apis: ['isActive', 'IsActiveMatchOptions'],
      },
      {
        id: 'progress',
        short: $localize`:@@progress.short:Progress and visits`,
        title: $localize`:@@progress.title:Show progress and count page views`,
        insteadOf: $localize`:@@progress.insteadOf:loading service and a call in every page`,
        byHand: $localize`:@@progress.byHand:Every page reports its requests and its visit. A forgotten call goes unnoticed, and pages that were left while loading are counted as well.`,
        native: $localize`:@@progress.native:The router knows both. currentNavigation is a signal that is set while a navigation runs, and NavigationEnd only comes for pages that were reached.`,
        tryIt: $localize`:@@progress.try:Click two huts in quick succession. Only the second one is counted. The yellow bar at the top edge uses the same signal.`,
        apis: ['Router', 'Navigation', 'NavigationEnd'],
      },
      {
        id: 'transitions',
        short: $localize`:@@transitions.short:Transitions`,
        title: $localize`:@@transitions.title:Animate page changes`,
        insteadOf: $localize`:@@transitions.insteadOf:call startViewTransition() yourself`,
        byHand: $localize`:@@transitions.byHand:A service wraps the navigation. Plain links and the back button bypass it, and the old page is frozen while the new one loads.`,
        native: $localize`:@@transitions.native:The browser animates between both pages. Elements with the same name move to their new place, and info on the link carries the direction.`,
        tryIt: $localize`:@@transitions.try:Open a profile and leaf through the huts in both directions.`,
        limits: $localize`:@@transitions.limits:Browsers without view transitions simply switch pages. The same happens here if your system asks for reduced motion.`,
        apis: ['withViewTransitions', 'ViewTransitionInfo'],
      },
      {
        id: 'scroll',
        short: $localize`:@@scroll.short:Scrolling`,
        title: $localize`:@@scroll.title:Restore the scroll position`,
        insteadOf: $localize`:@@scroll.insteadOf:remember scroll positions yourself`,
        byHand: $localize`:@@scroll.byHand:A service remembers one position per URL. If a page occurs twice in the history, both entries share it. Jumps to a hut are not in the URL.`,
        native: $localize`:@@scroll.native:New pages start at the top, back returns to the old position, and fragments scroll to their element. Single links can opt out.`,
        tryIt: $localize`:@@scroll.try:Jump to a hut, take a break there and come back with the back button.`,
        apis: ['withInMemoryScrolling', 'NavigationBehaviorOptions'],
      },
      {
        id: 'titles',
        short: $localize`:@@titles.short:Titles and breadcrumbs`,
        title: $localize`:@@titles.title:Set page titles and breadcrumbs`,
        insteadOf: $localize`:@@titles.insteadOf:setTitle() in every page`,
        byHand: $localize`:@@titles.byHand:Every page sets its title and has to know its parents for the breadcrumbs. One forgotten call and the old title stays.`,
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
