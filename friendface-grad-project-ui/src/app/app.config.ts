import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { delayInterceptor } from './interceptors/delay.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // delayInterceptor fakes a slow network, so the loading indicators can be seen.
    provideHttpClient(withInterceptors([delayInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
