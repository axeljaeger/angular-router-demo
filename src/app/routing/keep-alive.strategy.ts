import { Service } from '@angular/core';
import {
  type ActivatedRouteSnapshot,
  BaseRouteReuseStrategy,
  type DetachedRouteHandle,
  type Route,
} from '@angular/router';

// #region keep-alive
/** Keeps the component of every route marked with data.keepAlive. */
@Service()
export class KeepAliveStrategy extends BaseRouteReuseStrategy {
  private readonly handles = new Map<Route, DetachedRouteHandle>();

  override shouldDetach({ routeConfig }: ActivatedRouteSnapshot): boolean {
    return routeConfig?.data?.['keepAlive'] === true;
  }

  override store({ routeConfig }: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null): void {
    if (handle) this.handles.set(routeConfig!, handle);
    else this.handles.delete(routeConfig!);
  }

  override shouldAttach({ routeConfig }: ActivatedRouteSnapshot): boolean {
    return routeConfig !== null && this.handles.has(routeConfig);
  }

  override retrieve({ routeConfig }: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    return (routeConfig && this.handles.get(routeConfig)) ?? null;
  }

  // Tells withAutoCleanupInjectors() what is still in use.
  retrieveStoredRouteHandles(): DetachedRouteHandle[] {
    return [...this.handles.values()];
  }
}
// #endregion keep-alive
