import { Location } from '@angular/common';
import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, type Routes, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { HutService } from '../app/huts/hut-service';
import { findHut } from '../app/huts/huts';
import { Session } from '../app/lessons/access/session';
import accessRoutes from './access/access.routes';
import { CrashHandler } from './errors/crash-handler';
import { CrashPage } from './errors/crash-page';
import { KnownHut } from './errors/known-hut';
import { HutSearch } from './filters/hut-search';
import { LazyDemo } from './lazy/lazy-demo';
import { HutCompare } from './lists/hut-compare';
import { HutTable } from './matrix/hut-table';
import { PanelLayout } from './panel/panel-layout';
import { ResolvedHut } from './resolve/resolved-hut';
import { HutWeather } from './resources/hut-weather';
import { ReuseDemo } from './reuse/reuse-demo';
import { Booking } from './scope/booking';
import { BookingFrame } from './scope/booking-frame';
import { LongRoute } from './scroll/long-route';
import { HutTabs } from './tabs/hut-tabs';
import { HutTitle } from './titles/hut-title';
import { Trail } from './titles/trail';
import { HutLarge } from './transitions/hut-large';
import { GuestBookEntry } from './unsaved/guest-book-entry';
import urlsRoutes from './urls/urls.routes';

const routes: Routes = [
  { path: 'access', children: accessRoutes },
  { path: 'crashed', component: CrashPage },
  { path: 'errors/hut/:hutId', component: KnownHut },
  { path: 'filters', component: HutSearch },
  { path: 'lazy', component: LazyDemo },
  { path: 'lists', component: HutCompare },
  { path: 'matrix', component: HutTable },
  { path: 'panel', component: PanelLayout },
  { path: 'resolve/:hutId', component: ResolvedHut },
  { path: 'resources/:hutId', component: HutWeather },
  { path: 'reuse', component: ReuseDemo },
  { path: 'scope', component: BookingFrame },
  { path: 'scroll', component: LongRoute },
  { path: 'tabs', component: HutTabs },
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
    ['/tabs', 'hours from the valley'],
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
