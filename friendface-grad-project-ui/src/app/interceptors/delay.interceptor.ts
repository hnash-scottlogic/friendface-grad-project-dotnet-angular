import { HttpInterceptorFn } from '@angular/common/http';
import { delay } from 'rxjs';

// How long every response is held back, in milliseconds.
export const NETWORK_DELAY_MS = 1500;

// json-server answers almost instantly, which hides what the app looks like on a real network.
// An interceptor sees every HttpClient request, so this one place slows them all down; the
// service doesn't need to know about it. Remove it from app.config.ts to turn the delay off.
//
// delay() holds back successful responses only: errors still arrive straight away.
export const delayInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(delay(NETWORK_DELAY_MS));
