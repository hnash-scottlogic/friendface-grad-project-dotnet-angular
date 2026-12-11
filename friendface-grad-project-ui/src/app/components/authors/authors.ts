import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthorModel } from '../../types/author-model';
import { PostService } from '../../services/post.service';

@Component({
  imports: [RouterLink],
  selector: 'app-authors',
  styleUrl: './authors.css',
  templateUrl: './authors.html',
})
export class Authors {
  private postService = inject(PostService);

  // computed() re-runs when the posts signal changes, so the list fills in once the posts
  // arrive from the server and updates when posts are added or deleted. Between changes it
  // reuses the last result rather than working it out on every check.
  authors = computed((): AuthorModel[] => this.postService.getAuthors());
}
