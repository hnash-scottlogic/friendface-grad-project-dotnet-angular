import { Component, inject } from '@angular/core';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';
import { Post } from '../post/post';

@Component({
  imports: [Post],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {
  private postService = inject(PostService);

  get posts(): PostModel[] {
    return this.postService.getPosts();
  }
}
