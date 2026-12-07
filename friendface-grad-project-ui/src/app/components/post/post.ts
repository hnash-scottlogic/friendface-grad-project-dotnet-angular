import { Component, input } from '@angular/core';
import { PostModel } from '../../types/post-model';

@Component({
  imports: [],
  selector: 'app-post',
  styleUrl: './post.css',
  templateUrl: './post.html',
})
export class Post {
  post = input.required<PostModel>();
}
