import { Component, inject, input } from '@angular/core';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';

@Component({
  imports: [],
  selector: 'app-post',
  styleUrl: './post.css',
  templateUrl: './post.html',
})
export class Post {
  private postService = inject(PostService);

  post = input.required<PostModel>();

  // The lists showing this post read from the service, so they drop it automatically.
  deletePost(): void {
    // confirm() shows the browser's OK/Cancel box and returns true only if the user clicks OK.
    if (!confirm(`Are you sure you want to delete "${this.post().title}"?`)) {
      return;
    }
    // deletePost returns an Observable, so nothing is sent until we subscribe.
    this.postService.deletePost(this.post().id).subscribe({
      error: (error) => {
        console.error('Could not delete post', error);
        alert('Sorry, the post could not be deleted. Please try again.');
      },
    });
  }
}
