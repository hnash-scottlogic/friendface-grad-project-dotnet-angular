import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { Post } from './post';
import { PostService } from '../../services/post.service';

describe('Post', () => {
  let component: Post;
  let fixture: ComponentFixture<Post>;
  // A fake PostService: these tests check the component calls the service correctly,
  // not that the service deletes posts (post.service.spec.ts covers that).
  let postServiceMock: { deletePost: jest.Mock };

  beforeEach(async () => {
    // deletePost returns an Observable, so the fake returns one that succeeds straight away.
    postServiceMock = { deletePost: jest.fn().mockReturnValue(of(undefined)) };

    await TestBed.configureTestingModule({
      imports: [Post],
      providers: [provideRouter([]), { provide: PostService, useValue: postServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(Post);
    fixture.componentRef.setInput('post', {
      id: '7',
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

  describe('Delete button', () => {
    let deleteButton: HTMLButtonElement;

    beforeEach(() => {
      deleteButton = fixture.nativeElement.querySelector('.delete-button');
    });

    // Put the real window.confirm back after each test, so the fake doesn't leak into others.
    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('asks the user to confirm, naming the post', () => {
      const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(false);

      deleteButton.click();

      expect(confirmSpy).toHaveBeenCalledWith(`Are you sure you want to delete "I'm ready!"?`);
    });

    it('deletes this post when the user confirms', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true); // the user clicks OK

      deleteButton.click();

      expect(postServiceMock.deletePost).toHaveBeenCalledTimes(1);
      expect(postServiceMock.deletePost).toHaveBeenCalledWith('7');
    });

    it('does not delete the post when the user cancels', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(false); // the user clicks Cancel

      deleteButton.click();

      expect(postServiceMock.deletePost).not.toHaveBeenCalled();
    });

    it('shows that the post is being deleted until the server replies', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      // A Subject lets the test decide when the "server" replies.
      postServiceMock.deletePost.mockReturnValue(new Subject<void>());

      deleteButton.click();
      fixture.detectChanges();

      expect(component.deleting()).toBe(true);
      expect(deleteButton.disabled).toBe(true);
      expect(deleteButton.textContent?.trim()).toBe('Deleting...');
      expect(fixture.nativeElement.querySelector('.post').classList).toContain('deleting');
    });

    it('lets the user try again when the delete fails', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      jest.spyOn(window, 'alert').mockImplementation(() => {});
      jest.spyOn(console, 'error').mockImplementation(() => {});
      postServiceMock.deletePost.mockReturnValue(throwError(() => new Error('Server down')));

      deleteButton.click();
      fixture.detectChanges();

      expect(component.deleting()).toBe(false);
      expect(deleteButton.disabled).toBe(false);
      expect(deleteButton.textContent?.trim()).toBe('Delete');
    });

    it('tells the user when the post could not be deleted', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
      jest.spyOn(console, 'error').mockImplementation(() => {});
      postServiceMock.deletePost.mockReturnValue(throwError(() => new Error('Server down')));

      deleteButton.click();

      expect(alertSpy).toHaveBeenCalledWith('Sorry, the post could not be deleted. Please try again.');
    });
  });
});
