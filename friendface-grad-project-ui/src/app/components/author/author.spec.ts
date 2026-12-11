import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Author } from './author';

describe('Author', () => {
  let component: Author;
  let fixture: ComponentFixture<Author>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Author],
      // PostService loads posts over HTTP; the testing backend catches those requests.
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Author);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Before step 12 this page said "Author not found." until the posts arrived.
  it('shows a loading message, not "Author not found", while the posts are loading', () => {
    const page: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();

    expect(page.textContent).toContain('Loading author...');
    expect(page.textContent).not.toContain('Author not found.');
  });
});
