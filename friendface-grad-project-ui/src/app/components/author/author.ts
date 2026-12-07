import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { AUTHORS } from '../../data/authors';

@Component({
  imports: [],
  selector: 'app-author',
  styleUrl: './author.css',
  templateUrl: './author.html',
})
export class Author {
  private route = inject(ActivatedRoute);

  // Route params are always strings, so convert '2' to the number 2.
  authorId = toSignal(this.route.params.pipe(map((params) => Number(params['authorId']))));

  // Recalculates whenever authorId changes.
  author = computed(() => AUTHORS.find((a) => a.id === this.authorId()));
}
