import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Posts } from './posts';
import { API_URL } from '../../services/post.service';

describe('Posts', () => {
  let component: Posts;
  let fixture: ComponentFixture<Posts>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Posts],
      // PostService loads posts over HTTP; the testing backend catches those requests.
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Posts);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows a loading message until the posts arrive, then shows the posts', () => {
    const page: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    expect(page.querySelector('.loading-message')?.textContent).toContain('Loading posts...');
    expect(page.querySelectorAll('app-post').length).toBe(0);

    httpTesting.expectOne(API_URL).flush([
      { id: '1', authorId: 1, author: 'SpongeBob SquarePants', date: '', title: 'A', content: '' },
    ]);
    fixture.detectChanges();

    expect(page.querySelector('.loading-message')).toBeNull();
    expect(page.querySelectorAll('app-post').length).toBe(1);
  });

  it('shows "No posts yet." only once loading has finished', () => {
    const page: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    expect(page.textContent).not.toContain('No posts yet.');

    httpTesting.expectOne(API_URL).flush([]);
    fixture.detectChanges();

    expect(page.textContent).toContain('No posts yet.');
  });
});
