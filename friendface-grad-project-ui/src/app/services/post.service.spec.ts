import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_URL, PostService } from './post.service';
import { PostModel } from '../types/post-model';

// The tests use their own posts instead of db.json, so changing the app's data can't break
// them. Author 1 has two posts so getPostsByAuthorId has more than one result to find.
const postOne: PostModel = {
  id: '1',
  authorId: 1,
  author: 'Author One',
  date: '01/01/2026',
  title: 'First title',
  content: 'First content',
};
const postTwo: PostModel = {
  id: '2',
  authorId: 2,
  author: 'Author Two',
  date: '02/01/2026',
  title: 'Second title',
  content: 'Second content',
};
const postThree: PostModel = {
  id: '3',
  authorId: 1,
  author: 'Author One',
  date: '03/01/2026',
  title: 'Third title',
  content: 'Third content',
};
const testPosts: PostModel[] = [postOne, postTwo, postThree];

const newPost: Omit<PostModel, 'id'> = {
  authorId: 2,
  author: 'Author Two',
  date: '04/01/2026',
  title: 'New title',
  content: 'New content',
};

// A server error reply, for the tests that check what happens when a request fails.
const serverError = { status: 500, statusText: 'Server Error' };

describe('PostService', () => {
  let service: PostService;
  // Stands in for the server: it catches every request the service sends, so a test can check
  // the request and choose the reply with flush(). No real HTTP calls are made.
  let httpTesting: HttpTestingController;

  // Creates a fresh service and answers the GET it sends on start-up with copies of the given
  // posts, so nothing the service does can change the test posts the tests compare against.
  function createService(initialPosts: PostModel[] = testPosts): void {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PostService);
    httpTesting = TestBed.inject(HttpTestingController);

    httpTesting.expectOne(API_URL).flush(initialPosts.map((post) => ({ ...post })));
  }

  beforeEach(() => {
    createService();
  });

  // Fails the test if the service sent a request the test didn't expect and answer.
  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('isLoading', () => {
    // Fetches again so the test can look at isLoading before the reply arrives.
    it('is true while the posts are being fetched and false once they arrive', () => {
      service.loadPosts();
      expect(service.isLoading()).toBe(true);

      httpTesting.expectOne(API_URL).flush(testPosts);

      expect(service.isLoading()).toBe(false);
    });

    it('goes back to false when the request fails', () => {
      jest.spyOn(console, 'error').mockImplementation(() => {});

      service.loadPosts();
      httpTesting.expectOne(API_URL).flush('Server down', serverError);

      expect(service.isLoading()).toBe(false);
      jest.restoreAllMocks();
    });
  });

  describe('loadPosts', () => {
    it('fetches the posts from the server with a GET request', () => {
      service.loadPosts();

      const request = httpTesting.expectOne(API_URL);
      expect(request.request.method).toBe('GET');
      request.flush([postOne]);

      expect(service.getPosts()).toEqual([postOne]);
    });

    it('logs an error and keeps the posts it had when the request fails', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

      service.loadPosts();
      httpTesting.expectOne(API_URL).flush('Server down', serverError);

      expect(consoleSpy).toHaveBeenCalled();
      expect(service.getPosts()).toEqual(testPosts);
      consoleSpy.mockRestore();
    });
  });

  describe('getPosts', () => {
    it('returns all posts', () => {
      expect(service.getPosts()).toEqual(testPosts);
    });

    it('returns an empty array when there are no posts', () => {
      TestBed.resetTestingModule();
      createService([]);

      expect(service.getPosts()).toEqual([]);
    });

    it('returns a new array, so removing from the result does not change the service', () => {
      service.getPosts().pop();

      expect(service.getPosts()).toEqual(testPosts);
    });

    it('returns copies of the posts, so changing one does not change the service', () => {
      service.getPosts()[1].title = 'Changed without updatePost';

      expect(service.getPostById('2')?.title).toBe('Second title');
    });
  });

  describe('getPostById', () => {
    it('returns the post with the matching id', () => {
      expect(service.getPostById('2')).toEqual(postTwo);
    });

    it('returns undefined when no post has that id', () => {
      expect(service.getPostById('999')).toBeUndefined();
    });

    it('returns a copy, so changing the result does not change the service', () => {
      const post = service.getPostById('2')!;
      post.title = 'Changed without updatePost';

      expect(service.getPostById('2')?.title).toBe('Second title');
    });
  });

  describe('getPostsByAuthorId', () => {
    it('returns every post by that author', () => {
      expect(service.getPostsByAuthorId(1)).toEqual([postOne, postThree]);
    });

    it('returns an empty array when the author has no posts', () => {
      expect(service.getPostsByAuthorId(999)).toEqual([]);
    });

    it('returns a new array, so removing from the result does not change the service', () => {
      service.getPostsByAuthorId(1).pop();

      expect(service.getPostsByAuthorId(1)).toEqual([postOne, postThree]);
    });

    it('returns copies of the posts, so changing one does not change the service', () => {
      service.getPostsByAuthorId(1)[0].title = 'Changed without updatePost';

      expect(service.getPostById('1')?.title).toBe('First title');
    });
  });

  describe('getAuthors', () => {
    it('returns each author once, in the order of their first post', () => {
      // Author 1 wrote two of the test posts but appears only once.
      expect(service.getAuthors()).toEqual([
        { id: 1, name: 'Author One' },
        { id: 2, name: 'Author Two' },
      ]);
    });

    it('returns an empty array when there are no posts', () => {
      TestBed.resetTestingModule();
      createService([]);

      expect(service.getAuthors()).toEqual([]);
    });

    it('includes an author once they add their first post', () => {
      const authorThreePost = { ...newPost, authorId: 3, author: 'Author Three' };
      service.addPost(authorThreePost).subscribe();
      httpTesting.expectOne(API_URL).flush({ id: '4', ...authorThreePost });

      expect(service.getAuthors()).toContainEqual({ id: 3, name: 'Author Three' });
    });

    it('drops an author when their last post is deleted', () => {
      service.deletePost('2').subscribe();
      httpTesting.expectOne(`${API_URL}/2`).flush({});

      expect(service.getAuthors()).toEqual([{ id: 1, name: 'Author One' }]);
    });
  });

  describe('addPost', () => {
    it('sends nothing until something subscribes', () => {
      service.addPost(newPost);

      httpTesting.expectNone(API_URL);
    });

    it('sends a POST request with the post and no id, so the server chooses one', () => {
      service.addPost(newPost).subscribe();

      const request = httpTesting.expectOne(API_URL);
      expect(request.request.method).toBe('POST');
      expect(request.request.body).toEqual(newPost);
      request.flush({ id: 'abc123', ...newPost });
    });

    it('gives the saved post, with the id the server chose, to the subscriber', () => {
      const next = jest.fn();
      service.addPost(newPost).subscribe(next);
      httpTesting.expectOne(API_URL).flush({ id: 'abc123', ...newPost });

      expect(next).toHaveBeenCalledWith({ id: 'abc123', ...newPost });
    });

    it('adds the saved post to the end of the list', () => {
      service.addPost(newPost).subscribe();
      httpTesting.expectOne(API_URL).flush({ id: 'abc123', ...newPost });

      expect(service.getPosts()).toEqual([...testPosts, { id: 'abc123', ...newPost }]);
    });

    it('does not add the post and passes on the error when the request fails', () => {
      const error = jest.fn();
      service.addPost(newPost).subscribe({ error });
      httpTesting.expectOne(API_URL).flush('Server down', serverError);

      expect(error).toHaveBeenCalled();
      expect(service.getPosts()).toEqual(testPosts);
    });

    it('gives the subscriber a copy, so changing it does not change the service', () => {
      let added: PostModel | undefined;
      service.addPost(newPost).subscribe((post) => (added = post));
      httpTesting.expectOne(API_URL).flush({ id: 'abc123', ...newPost });

      added!.title = 'Changed without updatePost';

      expect(service.getPostById('abc123')?.title).toBe('New title');
    });
  });

  describe('deletePost', () => {
    it('sends a DELETE request for that post', () => {
      service.deletePost('2').subscribe();

      const request = httpTesting.expectOne(`${API_URL}/2`);
      expect(request.request.method).toBe('DELETE');
      request.flush({});
    });

    it('removes only the post with the matching id once the server confirms', () => {
      service.deletePost('2').subscribe();
      httpTesting.expectOne(`${API_URL}/2`).flush({});

      expect(service.getPosts()).toEqual([postOne, postThree]);
    });

    it('keeps the post and passes on the error when the request fails', () => {
      const error = jest.fn();
      service.deletePost('2').subscribe({ error });
      httpTesting.expectOne(`${API_URL}/2`).flush('Not found', { status: 404, statusText: 'Not Found' });

      expect(error).toHaveBeenCalled();
      expect(service.getPosts()).toEqual(testPosts);
    });
  });

  describe('updatePost', () => {
    it('sends a PATCH request with only the changed fields', () => {
      service.updatePost('1', { title: 'Updated title' }).subscribe();

      const request = httpTesting.expectOne(`${API_URL}/1`);
      expect(request.request.method).toBe('PATCH');
      expect(request.request.body).toEqual({ title: 'Updated title' });
      request.flush({ ...postOne, title: 'Updated title' });
    });

    it('gives the updated post to the subscriber', () => {
      const next = jest.fn();
      service.updatePost('1', { title: 'Updated title', content: 'Updated content' }).subscribe(next);
      httpTesting
        .expectOne(`${API_URL}/1`)
        .flush({ ...postOne, title: 'Updated title', content: 'Updated content' });

      expect(next).toHaveBeenCalledWith({
        ...postOne,
        title: 'Updated title',
        content: 'Updated content',
      });
    });

    it('saves the change and leaves the other posts alone', () => {
      service.updatePost('1', { title: 'Updated title' }).subscribe();
      httpTesting.expectOne(`${API_URL}/1`).flush({ ...postOne, title: 'Updated title' });

      expect(service.getPosts()).toEqual([
        { ...postOne, title: 'Updated title' },
        postTwo,
        postThree,
      ]);
    });

    it('changes nothing and passes on the error when the request fails', () => {
      const error = jest.fn();
      service.updatePost('999', { title: 'Updated title' }).subscribe({ error });
      httpTesting
        .expectOne(`${API_URL}/999`)
        .flush('Not found', { status: 404, statusText: 'Not Found' });

      expect(error).toHaveBeenCalled();
      expect(service.getPosts()).toEqual(testPosts);
    });

    it('gives the subscriber a copy, so changing it does not change the service', () => {
      let updated: PostModel | undefined;
      service.updatePost('1', { title: 'Updated title' }).subscribe((post) => (updated = post));
      httpTesting.expectOne(`${API_URL}/1`).flush({ ...postOne, title: 'Updated title' });

      updated!.title = 'Changed without updatePost';

      expect(service.getPostById('1')?.title).toBe('Updated title');
    });

    // These are checked when the test file is compiled, not when it runs. Each expect-error
    // comment below says "the next line must be a type error". If PostUpdate ever allowed
    // one of these fields, that line would compile and the test run would fail.
    // Nothing subscribes, so no requests are sent.
    it('only accepts title and content as changes', () => {
      // @ts-expect-error id cannot be changed
      service.updatePost('1', { id: '99' });
      // @ts-expect-error authorId cannot be changed
      service.updatePost('1', { authorId: 99 });
      // @ts-expect-error author cannot be changed
      service.updatePost('1', { author: 'Someone else' });
      // @ts-expect-error date cannot be changed
      service.updatePost('1', { date: '31/12/2026' });
    });
  });
});
