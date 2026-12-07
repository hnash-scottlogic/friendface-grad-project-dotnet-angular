import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AUTHORS } from '../../data/authors';

@Component({
  imports: [RouterLink],
  selector: 'app-authors',
  styleUrl: './authors.css',
  templateUrl: './authors.html',
})
export class Authors {
  authors = AUTHORS;
}
