import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Posts } from './components/posts/posts';
import { Authors } from './components/authors/authors';
import { Author } from './components/author/author';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'posts', component: Posts },
    { path: 'authors', component: Authors },
    { path: 'authors/:authorId', component: Author },
];
