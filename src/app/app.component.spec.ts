import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('displays the greeting returned by the ASP.NET API', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const request = TestBed.inject(HttpTestingController).expectOne('api/hello');
    expect(request.request.method).toBe('GET');
    expect(request.request.responseType).toBe('text');
    request.flush('Hello Angular4 and ASP.NET Core from Windows 10');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h2').textContent).toContain('Hello Angular4 and ASP.NET Core from Windows 10');
  });

  it('reports a failed greeting request', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('api/hello').flush('Unavailable', {
      status: 503, statusText: 'Service Unavailable'
    });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h4').textContent).toContain('503');
  });
});
