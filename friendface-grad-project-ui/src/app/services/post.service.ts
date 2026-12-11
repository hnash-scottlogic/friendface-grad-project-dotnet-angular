import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, map, Observable, tap } from 'rxjs';
import { PostModel } from '../types/post-model';
import { AuthorModel } from '../types/author-model';

export type PostUpdate = Partial<Pick<PostModel, 'title' | 'content'>>;

// json-server serves the "posts" list in db.json here. Start it with `npm run api`.
export const API_URL = 'http://localhost:3000/posts';

// The server (db.json) holds the real data. The service keeps a local copy in a signal, so the
// get methods can answer straight away and any template reading them updates when it changes.
//
// add, update and delete return an Observable: nothing is sent until something subscribes,
// and the local copy only changes once the server says the change worked.
//
// Every method hands out copies of posts, never the stored objects, so the only way to change
// a post is through the service's own methods.
@Service()
export class PostService {
  private http = inject(HttpClient);

  // Starts empty and is filled when the GET request comes back.
  private posts = signal<PostModel[]>([]);

  // True while the posts are being fetched, so pages can show a loading indicator instead of
  // "no posts". asReadonly() lets components read it but only the service can change it.
  private loading = signal(false);
  isLoading = this.loading.asReadonly();

  constructor() {
    this.loadPosts();
  }

  // Fetches every post from the server and replaces the local copy with them.
  loadPosts(): void {
    this.loading.set(true);

    this.http
      .get<PostModel[]>(API_URL)
      // finalize runs when the request ends, whether it worked or failed.
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (posts) => this.posts.set(posts),
        error: (error) =>
          console.error('Could not load posts. Is json-server running (npm run api)?', error),
      });
  }

  getPosts(): PostModel[] {
    return this.posts().map((post) => ({ ...post }));
  }

  // One entry per author who has written a post, in the order of their first post. Authors are
  // matched by authorId, not name, because two different authors could share a name.
  getAuthors(): AuthorModel[] {
    const authorsById = new Map<number, AuthorModel>();

    for (const post of this.posts()) {
      if (!authorsById.has(post.authorId)) {
        authorsById.set(post.authorId, { id: post.authorId, name: post.author });
      }
    }

    return [...authorsById.values()];
  }

  getPostById(postId: string): PostModel | undefined {
    const post = this.posts().find((post) => post.id === postId);
    return post ? { ...post } : undefined;
  }

  getPostsByAuthorId(authorId: number): PostModel[] {
    return this.posts()
      .filter((post) => post.authorId === authorId)
      .map((post) => ({ ...post }));
  }

  // No id is sent: the server chooses one and sends it back with the saved post.
  addPost(newPost: Omit<PostModel, 'id'>): Observable<PostModel> {
    return this.http.post<PostModel>(API_URL, newPost).pipe(
      // Changes go through set/update with a new array, never push, so the signal sees them.
      tap((saved) => this.posts.update((posts) => [...posts, saved])),
      map((saved) => ({ ...saved })),
    );
  }

  deletePost(postId: string): Observable<void> {
    return this.http.delete(`${API_URL}/${postId}`).pipe(
      tap(() => this.posts.update((posts) => posts.filter((post) => post.id !== postId))),
      map(() => undefined),
    );
  }

  // PATCH sends only the fields that changed; the server replies with the whole updated post.
  updatePost(postId: string, changes: PostUpdate): Observable<PostModel> {
    return this.http.patch<PostModel>(`${API_URL}/${postId}`, changes).pipe(
      tap((saved) =>
        this.posts.update((posts) => posts.map((post) => (post.id === postId ? saved : post))),
      ),
      map((saved) => ({ ...saved })),
    );
  }
}
