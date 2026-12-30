import { Location } from '@angular/common';
import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, type Routes, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { HutService } from '../app/huts/hut-service';
import { findHut } from '../app/huts/huts';
import { Rest } from '../app/lessons/scroll/rest';
import { Session } from '../app/lessons/access/session';
import accessRoutes from './access/access.routes';
import { ActiveDemo } from './active/active-demo';
import addressRoutes from './address/address.routes';
import { CrashHandler } from './errors/crash-handler';
import { CrashPage } from './errors/crash-page';
import { KnownHut } from './errors/known-hut';
import { HutSearch } from './filters/hut-search';
import { TourPlan } from './format/tour-plan';
import { LazyDemo } from './lazy/lazy-demo';
import { HutCompare } from './lists/hut-compare';
import { HutTable } from './matrix/hut-table';
import { PanelLayout } from './panel/panel-layout';
import { ResolvedHut } from './resolve/resolved-hut';
import { HutWeather } from './resources/hut-weather';
import { ProgressDemo } from './progress/progress-demo';
import { VisitedHut } from './progress/visited-hut';
import { ReuseDemo } from './reuse/reuse-demo';
import { Booking } from './scope/booking';
import { BookingFrame } from './scope/booking-frame';
import { LongRoute } from './scroll/long-route';
import { PickRoom } from './state/pick-room';
import { Reserved } from './state/reserved';
import { HutTabs } from './tabs/hut-tabs';
import { HutTitle } from './titles/hut-title';
import { Trail } from './titles/trail';
import { HutLarge } from './transitions/hut-large';
import { GuestBookEntry } from './unsaved/guest-book-entry';
import urlsRoutes from './urls/urls.routes';

const routes: Routes = [
  { path: 'access', children: accessRoutes },
  { path: 'active', component: ActiveDemo, children: [{ path: '**', component: Rest }] },
  { path: 'address', children: addressRoutes },
  { path: 'crashed', component: CrashPage },
  { path: 'errors/hut/:hutId', component: KnownHut },
  { path: 'format', component: TourPlan },
  { path: 'filters', component: HutSearch },
  { path: 'lazy', component: LazyDemo },
  { path: 'lists', component: HutCompare },
  { path: 'matrix', component: HutTable },
  { path: 'panel', component: PanelLayout },
  { path: 'resolve/:hutId', component: ResolvedHut },
  { path: 'resources/:hutId', component: HutWeather },
  { path: 'progress', component: ProgressDemo, children: [{ path: ':hutId', component: VisitedHut }] },
  { path: 'reuse', component: ReuseDemo },
  { path: 'scope', component: BookingFrame },
  { path: 'scroll', component: LongRoute },
  { path: 'state', component: PickRoom },
  { path: 'state/reserved', component: Reserved },
  { path: 'tabs/:hutId', component: HutTabs },
  { path: 'titles/hut/:hutId', component: HutTitle },
  { path: 'transitions/:hutId', component: HutLarge },
  { path: 'unsaved', component: GuestBookEntry },
  { path: 'urls', children: urlsRoutes },
];

// The comparison is only fair if the hand-written side works, too.
describe('hand-written code', () => {
  beforeEach(() => {
    localStorage.clear();
    const service = {
      load: async (id: string) => findHut(id) ?? Promise.reject(new Error('gone')),
      weather: async () => ({ celsius: 7, wind: 20, measuredAt: new Date() }),
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: HutService, useValue: service },
        { provide: ErrorHandler, useExisting: CrashHandler },
      ],
    });
  });

  it.each([
    ['/errors/hut/gamsegg', 'Gamsegg'],
    ['/errors/hut/atlantis', 'We do not know this hut'],
    ['/active/huts-for-sale', 'Karwinkel'],
    ['/address/hut/gamsegg', 'The full page'],
    ['/format?stage=gamsegg,silberkar', 'Silberkar'],
    ['/progress/gamsegg', 'Altitude'],
    ['/state', 'Reserve two nights'],
    ['/state/reserved', 'Nothing was handed over'],
    ['/filters', 'Nebelstein'],
    ['/lazy', 'Knots'],
    ['/lists?huts=gamsegg,silberkar', 'Silberkar'],
    ['/matrix?options=%7B%22beds%22:50%7D', 'Gamsegg'],
    ['/matrix?options=broken', 'Nebelstein'],
    ['/panel', 'Nebelstein'],
    ['/resolve/gamsegg', 'Gamsegg'],
    ['/resolve/atlantis', 'could not be loaded'],
    ['/resources/gamsegg', '7 °C'],
    ['/reuse', 'What are you taking along?'],
    ['/scroll', 'Take a break here'],
    ['/tabs/karwinkel', 'hours from the valley'],
    ['/transitions/gamsegg', 'Gamsegg'],
    ['/unsaved', 'Keep writing'],
    ['/urls/47.44,10.87', 'Gamsegg'],
  ])('shows %s', async (url, text) => {
    const harness = await RouterTestingHarness.create(url);
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain(text);
  });

  it('redirects an old address, also when the page is already open', async () => {
    const harness = await RouterTestingHarness.create('/urls/47.44,10.87');
    await harness.navigateByUrl('/urls/hut.php?id=silberkar');
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/urls/hut/silberkar');
    expect(harness.routeNativeElement?.textContent).toContain('Silberkar');
  });

  it('shows another address than the loaded page', async () => {
    const harness = await RouterTestingHarness.create('/address');
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('button')!.click();
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain('Preview above the list');
    expect(TestBed.inject(Location).path()).toBe('/address/hut/nebelstein');
    await harness.navigateByUrl('/address/summit').catch(() => undefined);
    await vi.waitFor(() => expect(TestBed.inject(Location).path()).toBe('/address/summit'));
    expect(harness.routeNativeElement?.textContent).toContain('Closed until spring');
  });

  it('sends visitors to the login', async () => {
    const harness = await RouterTestingHarness.create('/access/cash-book');
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/access/login?returnTo=%2Faccess%2Fcash-book');
    expect(TestBed.inject(Session).role()).toBe('visitor');
  });

  it('swaps the whole page after a crash and keeps the address', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const harness = await RouterTestingHarness.create('/errors/hut/gamsegg');
    TestBed.inject(ErrorHandler).handleError(new Error('no lift today'));
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain('no lift today');
    expect(TestBed.inject(Location).path()).toBe('/errors/hut/gamsegg');
  });

  it('resets the booking and sets titles', async () => {
    const harness = await RouterTestingHarness.create('/scope');
    TestBed.inject(Booking).nights.set(5);
    await harness.navigateByUrl('/titles/hut/karwinkel');
    await harness.fixture.whenStable();
    expect(TestBed.inject(Booking).nights()).toBe(1);
    expect(document.title).toBe('Karwinkel · Waypost');
    expect(TestBed.inject(Trail).crumbs().map((crumb) => crumb.title)).toEqual(['Huts', 'Karwinkel']);
  });
});
