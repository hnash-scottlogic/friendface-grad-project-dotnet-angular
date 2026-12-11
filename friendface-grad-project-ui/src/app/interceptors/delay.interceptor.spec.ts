import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { delayInterceptor, NETWORK_DELAY_MS } from './delay.interceptor';

describe('delayInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    // Fake timers let the test move the clock forward instead of really waiting.
    jest.useFakeTimers();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([delayInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    jest.useRealTimers();
  });

  it('holds back the response for NETWORK_DELAY_MS', () => {
    const next = jest.fn();
    http.get('/test').subscribe(next);

    httpTesting.expectOne('/test').flush({ ok: true });

    // The server has replied, but the subscriber hasn't been told yet.
    jest.advanceTimersByTime(NETWORK_DELAY_MS - 1);
    expect(next).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(next).toHaveBeenCalledWith({ ok: true });
  });

  it('does not delay errors', () => {
    const error = jest.fn();
    http.get('/test').subscribe({ error });

    httpTesting.expectOne('/test').flush('Server down', { status: 500, statusText: 'Server Error' });

    expect(error).toHaveBeenCalled();
  });
});
