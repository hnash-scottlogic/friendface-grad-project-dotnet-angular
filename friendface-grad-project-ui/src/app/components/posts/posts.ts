import { Component, inject } from '@angular/core';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';
import { Post } from '../post/post';
import { PostNew } from '../post-new/post-new';

@Component({
  imports: [Post, PostNew],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {
  private postService = inject(PostService);

  // True while the posts are still coming from the server.
  isLoading = this.postService.isLoading;

  get posts(): PostModel[] {
    return this.postService.getPosts();
  }
}
