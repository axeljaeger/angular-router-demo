import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { appConfig } from './app.config';
import { HutService } from './huts/hut-service';
import { findHut } from './huts/huts';
import { Session } from './lessons/access/session';
import { FailedNavigation } from './routing/failed-navigation';

describe('routes', () => {
  // #region harness
  beforeEach(() => {
    // The providers of the real app, not a copy of them.
    TestBed.configureTestingModule({ providers: appConfig.providers });
  });

  it('binds params and query params to inputs', async () => {
    const harness = await RouterTestingHarness.create('/inputs/nebelstein?unit=ft');
    expect(harness.routeNativeElement?.textContent).toContain('6,037 ft');
    await harness.navigateByUrl('/inputs/nebelstein');
    expect(harness.routeNativeElement?.textContent).toContain('1,840 m');
  });

  it('sends visitors to the login and brings them back afterwards', async () => {
    const harness = await RouterTestingHarness.create('/access/cash-book');
    const router = TestBed.inject(Router);
    expect(router.url).toBe('/access/login?returnTo=%2Faccess%2Fcash-book');

    TestBed.inject(Session).role.set('warden');
    await harness.navigateByUrl('/access/cash-book');
    expect(router.url).toBe('/access/cash-book');
    expect(harness.routeNativeElement?.textContent).toContain('Cash book');
  });
  // #endregion harness

  it('picks a route by role although the path is the same', async () => {
    const harness = await RouterTestingHarness.create('/access/desk');
    expect(harness.routeNativeElement?.textContent).toContain('visitor view');

    TestBed.inject(Session).role.set('warden');
    await TestBed.inject(Router).navigateByUrl('/access/desk', { onSameUrlNavigation: 'reload' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('warden view');
  });

  it.each([
    ['/urls/47.44,10.87', '/urls/47.44,10.87', 'Gamsegg'],
    ['/urls/hut.php?id=silberkar', '/urls/hut/silberkar', 'Silberkar'],
    ['/urls/hut.php?id=gone', '/urls', 'Pick a link'],
    ['/errors/hut/atlantis', '/errors/hut/atlantis', 'We do not know this hut'],
    ['/errors/hut/gamsegg', '/errors/hut/gamsegg', 'Gamsegg'],
    ['/inputs', '/inputs/nebelstein', 'Nebelstein'],
    ['/nowhere/at/all', '/nowhere/at/all', 'No path leads here'],
  ])('resolves %s to %s', async (requested, expected, text) => {
    const harness = await RouterTestingHarness.create(requested);
    expect(TestBed.inject(Router).url).toBe(expected);
    expect(harness.routeNativeElement?.textContent).toContain(text);
  });

  it.each([
    ['/lists', 'undefined', 0],
    ['/lists?hut=gamsegg', '"gamsegg"', 1],
    ['/lists?hut=gamsegg&hut=silberkar', '["gamsegg","silberkar"]', 2],
  ])('reads the list in %s as %s', async (url, value, count) => {
    const harness = await RouterTestingHarness.create(url);
    const shown = harness.routeNativeElement?.querySelector('[data-testid=value]')?.textContent;
    expect(shown?.replace(/\s/g, '')).toBe(value);
    expect(harness.routeNativeElement?.querySelectorAll('app-hut-facts')).toHaveLength(count);
  });

  it('keeps matrix params on the way to a child and back', async () => {
    const harness = await RouterTestingHarness.create('/matrix/huts;sort=altitude;beds=30');
    const names = () => [...harness.routeNativeElement!.querySelectorAll('.rows a')].map((link) => link.textContent);
    expect(names()).toEqual(['Murmelboden', 'Nebelstein', 'Gamsegg']);
    harness.routeNativeElement!.querySelector<HTMLAnchorElement>('.rows a')!.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/matrix/huts;sort=altitude;beds=30/murmelboden');
    harness.routeNativeElement!.querySelector<HTMLAnchorElement>('a.button')!.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/matrix/huts;sort=altitude;beds=30');
  });

  it('writes the stages with commas and reads them as an array', async () => {
    const harness = await RouterTestingHarness.create('/format?stage=gamsegg');
    const stages = () => [...harness.routeNativeElement!.querySelectorAll('[data-testid=stages] li')].map((stage) => stage.textContent);
    expect(stages()).toEqual(['Gamsegg']);
    const link = [...harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('.picks a')].find(
      ({ textContent }) => textContent === 'Silberkar',
    )!;
    link.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/format?stage=gamsegg,silberkar');
    expect(stages()).toEqual(['Gamsegg', 'Silberkar']);
  });

  it('hands data to the next page', async () => {
    const harness = await RouterTestingHarness.create('/state');
    harness.routeNativeElement!.querySelector<HTMLAnchorElement>('.rows a')!.click();
    await harness.fixture.whenStable();
    const reservation = harness.routeNativeElement?.querySelector('[data-testid=reservation]');
    expect(reservation?.textContent).toBe('Reserved: Nebelstein, nights: 2');
  });

  it('keeps the requested address when a guard redirects', async () => {
    const harness = await RouterTestingHarness.create('/address/summit');
    expect(harness.routeNativeElement?.textContent).toContain('Closed until spring');
    expect(TestBed.inject(Location).path()).toBe('/address/summit');
  });

  it.each([
    ['/active/huts', true, true],
    ['/active/huts?sort=name', true, true],
    ['/active/huts/gamsegg', true, false],
    ['/active/huts-for-sale', false, false],
  ])('knows the active part in %s', async (url, inHuts, onOverview) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.querySelector('[data-testid=submenu]') !== null).toBe(inHuts);
    expect(harness.routeNativeElement?.querySelector('.frame-body')?.textContent?.includes('from the submenu')).toBe(onOverview);
  });

  it('passes params of the parent route to a tab', async () => {
    const harness = await RouterTestingHarness.create('/tabs/silberkar/beds');
    expect(harness.routeNativeElement?.textContent).toContain('18 beds');
  });

  it('loads again for another hut, but not for another unit', async () => {
    const load = vi.fn(async (id: string) => findHut(id)!);
    TestBed.overrideProvider(HutService, { useValue: { load } });
    const harness = await RouterTestingHarness.create('/resolve/gamsegg');
    await harness.navigateByUrl('/resolve/gamsegg?unit=ft');
    expect(harness.routeNativeElement?.textContent).toContain('5,315 ft');
    expect(load).toHaveBeenCalledTimes(1);
    await harness.navigateByUrl('/resolve/silberkar');
    expect(load).toHaveBeenCalledTimes(2);
    await TestBed.inject(Router).navigateByUrl('/resolve/silberkar', { onSameUrlNavigation: 'reload' });
    expect(load).toHaveBeenCalledTimes(3);
  });

  it('opens a page that was added later', async () => {
    const harness = await RouterTestingHarness.create('/lazy');
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('.frame-body button')!.click();
    await harness.navigateByUrl('/lazy/marmots');
    expect(harness.routeNativeElement?.textContent).toContain('They whistle');
    await harness.navigateByUrl('/lazy/knots');
    expect(harness.routeNativeElement?.textContent).toContain('Figure eight');
  });

  it('computes the title from the params', async () => {
    const harness = await RouterTestingHarness.create('/titles/hut/karwinkel');
    expect(TestBed.inject(Title).getTitle()).toBe('Karwinkel · Waypost');
    await harness.navigateByUrl('/titles/hut/karwinkel/arrival');
    expect(TestBed.inject(Title).getTitle()).toBe('Arrival · Waypost');
    const crumbs = harness.routeNativeElement!.querySelectorAll('.breadcrumbs a');
    expect([...crumbs].map((crumb) => crumb.textContent)).toEqual([
      'Set page titles and breadcrumbs',
      'Karwinkel',
      'Arrival',
    ]);
  });

  it('reports a failed resolver and stays on the page', async () => {
    const load = vi.fn(async (id: string) => {
      const hut = findHut(id);
      if (!hut) throw new Error('gone');
      return hut;
    });
    TestBed.overrideProvider(HutService, { useValue: { load } });
    const harness = await RouterTestingHarness.create('/resolve/gamsegg');
    await harness.navigateByUrl('/resolve/avalanche');
    expect(TestBed.inject(Router).url).toBe('/resolve/gamsegg');
    expect(TestBed.inject(FailedNavigation).current()).toEqual({ url: '/resolve/avalanche', message: 'gone' });
  });

  it('shows the error component of the route, or the default one', async () => {
    const harness = await RouterTestingHarness.create('/errors/lift');
    expect(harness.routeNativeElement?.textContent).toContain('The lift is out of order');
    await harness.navigateByUrl('/errors/lift-default');
    expect(harness.routeNativeElement?.textContent).toContain('This page crashed');
  });
});
