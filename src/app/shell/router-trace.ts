import { Service, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  type Event,
  GuardsCheckEnd,
  GuardsCheckStart,
  NavigationCancel,
  NavigationCancellationCode,
  NavigationEnd,
  NavigationError,
  NavigationSkipped,
  NavigationStart,
  ResolveEnd,
  ResolveStart,
  RouteConfigLoadEnd,
  RouteConfigLoadStart,
  Router,
  RoutesRecognized,
} from '@angular/router';

export type Outcome = 'running' | 'done' | 'cancelled' | 'failed' | 'skipped';

export interface TracedNavigation {
  id: number;
  url: string;
  startedAt: number;
  outcome: Outcome;
  /** Name of the NavigationCancellationCode, when there is one. */
  reason: string;
  steps: { name: string; ms: number }[];
}

const PHASES = [
  ['RouteConfigLoadStart', RouteConfigLoadStart],
  ['RouteConfigLoadEnd', RouteConfigLoadEnd],
  ['RoutesRecognized', RoutesRecognized],
  ['GuardsCheckStart', GuardsCheckStart],
  ['GuardsCheckEnd', GuardsCheckEnd],
  ['ResolveStart', ResolveStart],
  ['ResolveEnd', ResolveEnd],
] as const;

const KEPT = 6;

/** Records what the router really reports. Newest navigation first. */
@Service()
export class RouterTrace {
  private readonly entries = signal<TracedNavigation[]>([]);
  private readonly loads = signal<{ path: string; background: boolean }[]>([]);
  private readonly router = inject(Router);

  readonly navigations = this.entries.asReadonly();
  /** Route configs and components loaded so far, in order. */
  readonly loaded = computed(() => new Map(this.loads().map((load) => [load.path, load])));

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => this.record(event));
  }

  private record(event: Event): void {
    if (event instanceof RouteConfigLoadEnd) {
      // The preloader works while no navigation is running.
      const background = this.router.currentNavigation() === null;
      this.loads.update((loads) => [...loads, { path: event.route.path ?? '', background }]);
    }

    if (event instanceof NavigationStart) {
      const { id, url } = event;
      const entry: TracedNavigation = { id, url, startedAt: performance.now(), outcome: 'running', reason: '', steps: [] };
      this.entries.update((entries) => [entry, ...entries].slice(0, KEPT));
      return;
    }

    if (event instanceof NavigationEnd) this.finish('NavigationEnd', event.id, 'done');
    else if (event instanceof NavigationError) this.finish('NavigationError', event.id, 'failed');
    else if (event instanceof NavigationSkipped) this.finish('NavigationSkipped', event.id, 'skipped');
    else if (event instanceof NavigationCancel) {
      const reason = event.code === undefined ? '' : NavigationCancellationCode[event.code];
      this.finish('NavigationCancel', event.id, 'cancelled', reason);
    } else if (this.router.currentNavigation()) {
      const phase = PHASES.find(([, type]) => event instanceof type);
      if (phase) this.patch(this.entries()[0]?.id, phase[0], {});
    }
  }

  private finish(name: string, id: number, outcome: Outcome, reason = ''): void {
    this.patch(id, name, { outcome, reason });
  }

  private patch(id: number | undefined, name: string, change: Partial<TracedNavigation>): void {
    this.entries.update((entries) =>
      entries.map((entry) => {
        if (entry.id !== id) return entry;
        const ms = Math.round(performance.now() - entry.startedAt);
        return { ...entry, ...change, steps: [...entry.steps, { name, ms }] };
      }),
    );
  }
}
