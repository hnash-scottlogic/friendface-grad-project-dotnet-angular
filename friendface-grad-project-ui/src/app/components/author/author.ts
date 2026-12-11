import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { AuthorModel } from '../../types/author-model';
import { PostService } from '../../services/post.service';
import { Post } from '../post/post';

@Component({
  imports: [Post],
  selector: 'app-author',
  styleUrl: './author.css',
  templateUrl: './author.html',
})
export class Author {
  private route = inject(ActivatedRoute);
  private postService = inject(PostService);

  // True while the posts are still coming from the server.
  isLoading = this.postService.isLoading;

  // Route params are always strings, so convert '2' to the number 2.
  authorId = toSignal(this.route.params.pipe(map((params) => Number(params['authorId']))));

  // Recalculates whenever authorId changes.
  posts = computed(() => {
    const authorId = this.authorId();
    return authorId === undefined ? [] : this.postService.getPostsByAuthorId(authorId);
  });

  // The author's details come from their posts. No posts means no author to show.
  author = computed((): AuthorModel | undefined => {
    const firstPost = this.posts()[0];
    return firstPost ? { id: firstPost.authorId, name: firstPost.author } : undefined;
  });
}
