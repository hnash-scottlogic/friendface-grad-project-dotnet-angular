import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Post } from './post';

describe('Post', () => {
  let component: Post;
  let fixture: ComponentFixture<Post>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Post],
    }).compileComponents();

    fixture = TestBed.createComponent(Post);
    fixture.componentRef.setInput('post', {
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
