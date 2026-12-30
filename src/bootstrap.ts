import { APP_BASE_HREF, registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { LOCALE_ID, type ApplicationRef } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/shell/app';
import type { LocaleSelection } from './locale';

export function bootstrap({ locale, baseHref }: LocaleSelection): Promise<ApplicationRef> {
  registerLocaleData(localeDe);

  return bootstrapApplication(App, {
    providers: [
      { provide: LOCALE_ID, useValue: locale },
      // The router strips this prefix from every URL and adds it to every link.
      // No route has to know about languages.
      { provide: APP_BASE_HREF, useValue: baseHref },
      appConfig.providers,
    ],
  });
}
