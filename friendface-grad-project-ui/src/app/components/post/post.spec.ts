import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Post } from './post';

describe('Post', () => {
  let component: Post;
  let fixture: ComponentFixture<Post>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Post],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Post);
    fixture.componentRef.setInput('post', {
      id: 1,
      authorId: 1,
      author: 'SpongeBob SquarePants',
      date: '07/12/2026',
      title: "I'm ready!",
      content: 'Test content',
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
