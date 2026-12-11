import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { PostNew } from './post-new';
import { PostService } from '../../services/post.service';
import { PostModel } from '../../types/post-model';

describe('PostNew', () => {
  let component: PostNew;
  let fixture: ComponentFixture<PostNew>;
  // A fake PostService: these tests check the form calls the service and reacts to the reply,
  // not that the service saves posts (post.service.spec.ts covers that).
  let postServiceMock: { getAuthors: jest.Mock; addPost: jest.Mock };

  beforeEach(async () => {
    postServiceMock = {
      getAuthors: jest.fn().mockReturnValue([{ id: 1, name: 'SpongeBob SquarePants' }]),
      addPost: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [PostNew],
      providers: [{ provide: PostService, useValue: postServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(PostNew);
    component = fixture.componentInstance;
    await fixture.whenStable();

    // onSubmit logs the form data; keep the test output clean.
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Fills in every field with valid values.
  function fillInForm(): void {
    component.form.setValue({
      author: { id: 1, name: 'SpongeBob SquarePants' },
      title: 'A title',
      content: 'Some content',
    });
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not call the service when the form is invalid', () => {
    component.onSubmit();

    expect(postServiceMock.addPost).not.toHaveBeenCalled();
  });

  it('sends the new post to the service', () => {
    postServiceMock.addPost.mockReturnValue(of({} as PostModel));
    fillInForm();

    component.onSubmit();

    expect(postServiceMock.addPost).toHaveBeenCalledWith(
      expect.objectContaining({
        authorId: 1,
        author: 'SpongeBob SquarePants',
        title: 'A title',
        content: 'Some content',
      }),
    );
  });

  it('clears the form once the post is saved', () => {
    postServiceMock.addPost.mockReturnValue(of({} as PostModel));
    fillInForm();

    component.onSubmit();

    expect(component.form.getRawValue()).toEqual({ author: null, title: '', content: '' });
    expect(component.saveError()).toBe(false);
  });

  it('disables the button while the post is being saved', () => {
    // A Subject lets the test decide when the "server" replies.
    const reply = new Subject<PostModel>();
    postServiceMock.addPost.mockReturnValue(reply);
    fillInForm();

    component.onSubmit();
    expect(component.saving()).toBe(true);

    reply.next({} as PostModel);
    expect(component.saving()).toBe(false);
  });

  it('keeps what was typed and shows an error when saving fails', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    postServiceMock.addPost.mockReturnValue(throwError(() => new Error('Server down')));
    fillInForm();

    component.onSubmit();

    expect(component.form.getRawValue().title).toBe('A title');
    expect(component.saveError()).toBe(true);
    expect(component.saving()).toBe(false);
  });
});
