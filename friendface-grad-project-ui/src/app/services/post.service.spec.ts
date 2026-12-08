import { TestBed } from '@angular/core/testing';
import { INITIAL_POSTS, PostService } from './post.service';
import { PostModel } from '../types/post-model';

// The tests use their own posts instead of the app's data, so changing the app's posts can't
// break them. Author 1 has two posts so getPostsByAuthorId has more than one result to find.
const postOne: PostModel = {
  id: 1,
  authorId: 1,
  author: 'Author One',
  date: '01/01/2026',
  title: 'First title',
  content: 'First content',
};
const postTwo: PostModel = {
  id: 2,
  authorId: 2,
  author: 'Author Two',
  date: '02/01/2026',
  title: 'Second title',
  content: 'Second content',
};
const postThree: PostModel = {
  id: 3,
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

// Creates a fresh service that starts with copies of the given posts, so nothing the service
// does can change the test posts above that the tests compare against.
function createService(initialPosts: PostModel[] = testPosts): PostService {
  const copies = initialPosts.map((post) => ({ ...post }));
  TestBed.configureTestingModule({
    providers: [{ provide: INITIAL_POSTS, useValue: copies }],
  });
  return TestBed.inject(PostService);
}

describe('PostService', () => {
  let service: PostService;

  beforeEach(() => {
    service = createService();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // createService hands the service copies, so this test provides a list directly to check
  // the service itself leaves the posts it starts with alone (in the app, that's POSTS).
  it('does not change the posts it was given', () => {
    const startingPosts = testPosts.map((post) => ({ ...post }));
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: INITIAL_POSTS, useValue: startingPosts }],
    });
    service = TestBed.inject(PostService);

    service.addPost(newPost);
    service.updatePost(1, { title: 'Updated title' });
    service.deletePost(2);
    service.getPosts()[1].title = 'Changed without updatePost';

    expect(startingPosts).toEqual(testPosts);
  });

  describe('getPosts', () => {
    it('returns all posts', () => {
      expect(service.getPosts()).toEqual(testPosts);
    });

    it('returns an empty array when there are no posts', () => {
      TestBed.resetTestingModule();
      service = createService([]);

      expect(service.getPosts()).toEqual([]);
    });

    it('returns a new array, so removing from the result does not change the service', () => {
      service.getPosts().pop();

      expect(service.getPosts()).toEqual(testPosts);
    });

    it('returns copies of the posts, so changing one does not change the service', () => {
      service.getPosts()[1].title = 'Changed without updatePost';

      expect(service.getPostById(2)?.title).toBe('Second title');
    });
  });

  describe('getPostById', () => {
    it('returns the post with the matching id', () => {
      expect(service.getPostById(2)).toEqual(postTwo);
    });

    it('returns undefined when no post has that id', () => {
      expect(service.getPostById(999)).toBeUndefined();
    });

    it('returns a copy, so changing the result does not change the service', () => {
      const post = service.getPostById(2)!;
      post.title = 'Changed without updatePost';

      expect(service.getPostById(2)?.title).toBe('Second title');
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

      expect(service.getPostById(1)?.title).toBe('First title');
    });
  });

  describe('addPost', () => {
    it('returns the new post with the next id', () => {
      expect(service.addPost(newPost)).toEqual({ id: 4, ...newPost });
    });

    it('adds the post to the end of the list', () => {
      service.addPost(newPost);

      expect(service.getPosts()).toEqual([...testPosts, { id: 4, ...newPost }]);
    });

    it('gives each new post a different id', () => {
      const first = service.addPost(newPost);
      const second = service.addPost(newPost);

      expect(first.id).toBe(4);
      expect(second.id).toBe(5);
    });

    it('uses id 1 when there are no posts', () => {
      TestBed.resetTestingModule();
      service = createService([]);

      expect(service.addPost(newPost).id).toBe(1);
    });

    it('returns a copy, so changing the result does not change the service', () => {
      const added = service.addPost(newPost);
      added.title = 'Changed without updatePost';

      expect(service.getPostById(added.id)?.title).toBe('New title');
    });
  });

  describe('deletePost', () => {
    it('removes only the post with the matching id', () => {
      service.deletePost(2);

      expect(service.getPosts()).toEqual([postOne, postThree]);
    });

    it('does nothing when no post has that id', () => {
      service.deletePost(999);

      expect(service.getPosts()).toEqual(testPosts);
    });
  });

  describe('updatePost', () => {
    it('changes only the fields passed in and returns the updated post', () => {
      const updated = service.updatePost(1, { title: 'Updated title' });

      expect(updated).toEqual({ ...postOne, title: 'Updated title' });
    });

    it('can change the title and content together', () => {
      const updated = service.updatePost(1, { title: 'Updated title', content: 'Updated content' });

      expect(updated).toEqual({ ...postOne, title: 'Updated title', content: 'Updated content' });
    });

    it('saves the change and leaves the other posts alone', () => {
      service.updatePost(1, { title: 'Updated title' });

      expect(service.getPosts()).toEqual([
        { ...postOne, title: 'Updated title' },
        postTwo,
        postThree,
      ]);
    });

    it('returns undefined and changes nothing when no post has that id', () => {
      expect(service.updatePost(999, { title: 'Updated title' })).toBeUndefined();
      expect(service.getPosts()).toEqual(testPosts);
    });

    it('returns a copy, so changing the result does not change the service', () => {
      const updated = service.updatePost(1, { title: 'Updated title' })!;
      updated.title = 'Changed without updatePost';

      expect(service.getPostById(1)?.title).toBe('Updated title');
    });

    // These are checked when the test file is compiled, not when it runs. Each expect-error
    // comment below says "the next line must be a type error". If PostUpdate ever allowed
    // one of these fields, that line would compile and the test run would fail.
    it('only accepts title and content as changes', () => {
      // @ts-expect-error id cannot be changed
      service.updatePost(1, { id: 99 });
      // @ts-expect-error authorId cannot be changed
      service.updatePost(1, { authorId: 99 });
      // @ts-expect-error author cannot be changed
      service.updatePost(1, { author: 'Someone else' });
      // @ts-expect-error date cannot be changed
      service.updatePost(1, { date: '31/12/2026' });
    });
  });
});
