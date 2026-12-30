// What teams tend to write by hand. This code is type-checked and shown next
// to the native solution, but the app never imports it.
import {
  Component,
  ErrorHandler,
  Injectable,
  type OnDestroy,
  type OnInit,
  type Type,
  ViewContainerRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject, Subject, filter, of, takeUntil } from 'rxjs';
import { HutService, type Weather } from '../app/huts/hut-service';
import { type Hut, findHut } from '../app/huts/huts';

interface Filter {
  q: string;
  sort: string;
}

// #region inputs
@Component({ template: '…' })
export class HutPage implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private destroyed = new Subject<void>();
  hut?: Hut;
  unit = 'm';

  ngOnInit() {
    this.route.paramMap
      .pipe(takeUntil(this.destroyed))
      .subscribe((params) => (this.hut = findHut(params.get('hutId')!)));
    this.route.queryParamMap
      .pipe(takeUntil(this.destroyed))
      .subscribe((params) => (this.unit = params.get('unit') ?? 'm'));
  }

  ngOnDestroy() {
    this.destroyed.next();
    this.destroyed.complete();
  }
}
// #endregion inputs

// #region filters
@Injectable({ providedIn: 'root' })
export class FilterService {
  private state = new BehaviorSubject<Filter>(
    JSON.parse(localStorage.getItem('filter') ?? '{"q":"","sort":"name"}'),
  );
  filter$ = this.state.asObservable();

  update(change: Partial<Filter>) {
    const next = { ...this.state.value, ...change };
    localStorage.setItem('filter', JSON.stringify(next));
    this.state.next(next);
  }
}
// #endregion filters

// #region tabs
@Component({
  template: `
    <button [class.active]="tab() === 'way'" (click)="tab.set('way')">Way up</button>
    <button [class.active]="tab() === 'beds'" (click)="tab.set('beds')">Beds</button>
    @switch (tab()) {
      @case ('way') { … }
      @case ('beds') { … }
    }
  `,
})
export class Tabs {
  tab = signal<'way' | 'beds'>('way');
}
// #endregion tabs

// #region panel
@Injectable({ providedIn: 'root' })
export class PanelService {
  isOpen = signal(false);
  content = signal<Type<unknown> | null>(null);
  hutId = signal<string | null>(null);

  open(content: Type<unknown>, hutId: string) {
    this.content.set(content);
    this.hutId.set(hutId);
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
  }
}
// #endregion panel

// #region urls
@Component({ template: '…' })
export class CatchAllPage implements OnInit {
  private router = inject(Router);

  ngOnInit() {
    const match = location.pathname.match(/\/([\d.]+),([\d.]+)$/);
    if (match) {
      this.showNearest(Number(match[1]), Number(match[2]));
    } else if (location.pathname.endsWith('hut.php')) {
      const id = new URLSearchParams(location.search).get('id');
      this.router.navigateByUrl(`/hut/${id}`);
    }
  }

  showNearest(lat: number, lng: number) {
    /* … */
  }
}
// #endregion urls

// #region access
@Component({ template: '@if (allowed) { … }' })
export class CashBookPage implements OnInit {
  private router = inject(Router);
  allowed = false;

  ngOnInit() {
    if (localStorage.getItem('role') !== 'warden') {
      sessionStorage.setItem('returnTo', this.router.url);
      this.router.navigateByUrl('/login');
      return;
    }
    this.allowed = true;
  }
}
// #endregion access

// #region unsaved
@Component({
  template: `
    <a (click)="leaveTo('/huts')">Huts</a>
    <a (click)="leaveTo('/view')">View</a>
  `,
})
export class EntryPage {
  private router = inject(Router);
  dirty = false;

  leaveTo(url: string) {
    if (!this.dirty || confirm('Discard your entry?')) {
      this.router.navigateByUrl(url);
    }
  }
}
// #endregion unsaved

// #region resolve
@Component({
  template: `
    @if (loading()) { Loading … }
    @if (error()) { Something went wrong. }
    @if (hut(); as hut) { {{ hut.name }} }
  `,
})
export class LoadingHutPage {
  private service = inject(HutService);
  hut = signal<Hut | null>(null);
  loading = signal(false);
  error = signal(false);
  private latest = 0;

  async show(id: string) {
    const request = ++this.latest;
    this.loading.set(true);
    this.error.set(false);
    try {
      const hut = await this.service.load(id);
      if (request === this.latest) this.hut.set(hut);
    } catch {
      if (request === this.latest) this.error.set(true);
    } finally {
      if (request === this.latest) this.loading.set(false);
    }
  }
}
// #endregion resolve

// #region resources
@Component({ template: '…' })
export class WeatherPage implements OnInit {
  private service = inject(HutService);
  private id = inject(ActivatedRoute).snapshot.params['hutId'];
  hut = signal<Hut | null>(null);
  weather = signal<Weather | null>(null);

  async ngOnInit() {
    this.hut.set(await this.service.load(this.id));
    // Starts only when the hut is there.
    this.weather.set(await this.service.weather(this.id));
  }
}
// #endregion resources

// #region errors
@Injectable()
export class RedirectingErrorHandler implements ErrorHandler {
  private router = inject(Router);

  handleError(error: unknown) {
    console.error(error);
    this.router.navigateByUrl('/error');
  }
}
// #endregion errors

// #region lazy
@Component({ template: '<ng-container #host />' })
export class LazyHost {
  private host = viewChild.required('host', { read: ViewContainerRef });
  private loading = false;

  async open() {
    if (this.loading) return;
    this.loading = true;
    const { default: Knots } = await import('../app/lessons/lazy/knots');
    this.host().clear();
    this.host().createComponent(Knots);
    this.loading = false;
  }
}
// #endregion lazy

// #region scope
@Injectable({ providedIn: 'root' })
export class BookingService {
  hut: Hut | null = null;
  nights = 1;

  /** Call this when the wizard starts, ends or is cancelled! */
  reset() {
    this.hut = null;
    this.nights = 1;
  }
}
// #endregion scope

// #region reuse
@Component({
  template: `
    <div [hidden]="page() !== 'list'">…</div>
    <div [hidden]="page() !== 'map'">…</div>
    <div [hidden]="page() !== 'notes'">…</div>
  `,
})
export class AllPagesAtOnce {
  page = signal<'list' | 'map' | 'notes'>('list');
}
// #endregion reuse

// #region transitions
@Injectable({ providedIn: 'root' })
export class AnimatedNavigation {
  private router = inject(Router);

  go(url: string) {
    document.body.classList.add('fade-out');
    setTimeout(async () => {
      await this.router.navigateByUrl(url);
      document.body.classList.remove('fade-out');
    }, 300);
  }
}
// #endregion transitions

// #region scroll
@Injectable({ providedIn: 'root' })
export class ScrollToTop {
  constructor() {
    inject(Router)
      .events.pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => window.scrollTo(0, 0));
  }
}
// #endregion scroll

// #region titles
@Component({ template: '…' })
export class HutTitlePage implements OnInit {
  private title = inject(Title);
  private breadcrumbs = inject(BreadcrumbService);
  hut = findHut('nebelstein')!;

  ngOnInit() {
    this.title.setTitle(`${this.hut.name} · Waypost`);
    this.breadcrumbs.set(['Huts', this.hut.name]);
  }
}
// #endregion titles

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  set(_crumbs: string[]) {
    /* … */
  }
}

export function mockedTest() {
  // #region testing
  TestBed.configureTestingModule({
    providers: [
      { provide: Router, useValue: { navigate: () => {}, url: '/huts/42' } },
      {
        provide: ActivatedRoute,
        useValue: {
          paramMap: of(new Map([['hutId', 'nebelstein']])),
          snapshot: { params: { hutId: 'nebelstein' } },
        },
      },
    ],
  });
  // #endregion testing
}
