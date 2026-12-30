import { type UrlMatcher, UrlSegment } from '@angular/router';

/** Matches "47.3,11.1" and passes both numbers on as params. */
export const coordinates: UrlMatcher = ([segment]) => {
  const match = segment?.path.match(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/);
  if (!segment || !match) return null;
  const [, lat = '', lng = ''] = match;
  return {
    consumed: [segment],
    posParams: { lat: new UrlSegment(lat, {}), lng: new UrlSegment(lng, {}) },
  };
};
