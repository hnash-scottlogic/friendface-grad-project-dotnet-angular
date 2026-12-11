import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Authors } from './authors';
import { API_URL } from '../../services/post.service';

describe('Authors', () => {
  let component: Authors;
  let fixture: ComponentFixture<Authors>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Authors],
      // PostService loads posts over HTTP; the testing backend catches those requests.
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Authors);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // The page is created before the posts arrive, as when /authors is opened directly.
  it('shows a loading message, then the authors once the posts arrive', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Loading authors...');
    expect(fixture.nativeElement.querySelectorAll('.author').length).toBe(0);

    httpTesting.expectOne(API_URL).flush([
      { id: '1', authorId: 1, author: 'SpongeBob SquarePants', date: '', title: '', content: '' },
      { id: '2', authorId: 2, author: 'Patrick Star', date: '', title: '', content: '' },
    ]);
    fixture.detectChanges();

    const names = [...fixture.nativeElement.querySelectorAll('.author')].map((li: Element) =>
      li.textContent?.trim(),
    );
    expect(names).toEqual(['SpongeBob SquarePants', 'Patrick Star']);
  });
});
