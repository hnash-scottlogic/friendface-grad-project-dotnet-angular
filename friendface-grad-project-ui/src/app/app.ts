import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Posts } from './components/posts/posts';

@Component({
  imports: [RouterOutlet, Header, Posts],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('friendface-grad-project-ui');
}
