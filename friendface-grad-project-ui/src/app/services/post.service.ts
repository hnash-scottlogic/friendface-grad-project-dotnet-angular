import { inject, InjectionToken, Service } from '@angular/core';
import { PostModel } from '../types/post-model';
import { POSTS } from '../data/posts';

export type PostUpdate = Partial<Pick<PostModel, 'title' | 'content'>>;

// The posts the service starts with. The app gets POSTS by default; tests provide their own.
export const INITIAL_POSTS = new InjectionToken<PostModel[]>('INITIAL_POSTS', {
  factory: () => POSTS,
});

// Every method hands out copies of posts, never the stored objects, so the only way to change
// a post is through the service's own methods.
@Service()
export class PostService {
  // Copy the list and its posts so the service never changes the original data.
  private posts: PostModel[] = inject(INITIAL_POSTS).map((post) => ({ ...post }));

  getPosts(): PostModel[] {
    return this.posts.map((post) => ({ ...post }));
  }

  getPostById(postId: number): PostModel | undefined {
    const post = this.posts.find((post) => post.id === postId);
    return post ? { ...post } : undefined;
  }

  getPostsByAuthorId(authorId: number): PostModel[] {
    return this.posts.filter((post) => post.authorId === authorId).map((post) => ({ ...post }));
  }

  addPost(newPost: Omit<PostModel, 'id'>): PostModel {
    const nextId = this.posts.length > 0 ? Math.max(...this.posts.map((post) => post.id)) + 1 : 1;

    const postToAdd: PostModel = { id: nextId, ...newPost };
    this.posts.push(postToAdd);
    return { ...postToAdd };
  }

  deletePost(postId: number): void {
    this.posts = this.posts.filter((post) => post.id !== postId);
  }

  updatePost(postId: number, changes: PostUpdate): PostModel | undefined {
    this.posts = this.posts.map((post) => (post.id === postId ? { ...post, ...changes } : post));
    return this.getPostById(postId);
  }
}