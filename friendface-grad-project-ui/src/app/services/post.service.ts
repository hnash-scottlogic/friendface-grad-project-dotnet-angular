import { Service } from '@angular/core';
import { PostModel } from '../types/post-model';

@Service()
export class PostService {
    private posts: PostModel[] = [
        {
            id: 1,
            authorId: 1,
            author: 'SpongeBob SquarePants',
            date: '07/12/2026',
            title: "I'm ready!",
            content: 'Another beautiful day at the Krusty Krab. Flipped 400 Krabby Patties before lunch!',
        },
        {
            id: 2,
            authorId: 2,
            author: 'Patrick Star',
            date: '06/12/2026',
            title: 'Is mayonnaise an instrument?',
            content: 'Spent the whole day under my rock. Best day ever.',
        },
        {
            id: 3,
            authorId: 3,
            author: 'Squidward Tentacles',
            date: '05/12/2026',
            title: 'Clarinet recital tonight',
            content: 'Performing my latest masterpiece at 8pm. Please do not invite SpongeBob or Patrick.',
        },
    ];

    getPosts(): PostModel[] {
        return [...this.posts];
    }
}
