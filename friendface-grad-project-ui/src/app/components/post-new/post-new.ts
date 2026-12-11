import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthorModel } from '../../types/author-model';
import { PostService } from '../../services/post.service';

// Required, and must contain at least one non-space character.
const notBlank = [Validators.required, Validators.pattern(/\S/)];

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-post-new',
  styleUrl: './post-new.css',
  templateUrl: './post-new.html',
})
export class PostNew {
  private postService = inject(PostService);
  private formBuilder = inject(NonNullableFormBuilder);

  // The dropdown's options. Only existing authors can be picked, so an invalid author is impossible.
  // computed() so an author drops out of the list when their last post is deleted.
  authors = computed(() => this.postService.getAuthors());

  // NonNullableFormBuilder means reset() puts fields back to these starting values.
  // author starts as null so the dropdown shows "Select an author" until one is chosen.
  form = this.formBuilder.group({
    author: this.formBuilder.control<AuthorModel | null>(null, Validators.required),
    title: ['', [...notBlank, Validators.maxLength(100)]],
    content: ['', [...notBlank, Validators.maxLength(500)]],
  });

  // True while the new post is being sent, so the button can't send it twice.
  saving = signal(false);
  // True when the last attempt to save failed, to show an error message.
  saveError = signal(false);

  onSubmit(): void {
    // Step 10: log the form data to check the form works. Logged before the validity check,
    // so invalid submissions show up too.
    console.log('New post form data:', this.form.getRawValue());

    const { author, title, content } = this.form.getRawValue();

    if (this.form.invalid || !author) {
      // Show the error messages on every field, including ones the user hasn't touched yet.
      this.form.markAllAsTouched();
      return;
    }

    this.saveError.set(false);
    this.saving.set(true);

    // addPost returns an Observable, so nothing is sent until we subscribe.
    this.postService
      .addPost({
        authorId: author.id,
        author: author.name,
        date: todaysDate(),
        title: title.trim(),
        content: content.trim(),
      })
      .subscribe({
        // Only clear the form once the server has saved the post, so nothing typed is lost
        // if saving fails.
        next: () => {
          this.saving.set(false);
          this.form.reset();
        },
        error: (error) => {
          console.error('Could not add post', error);
          this.saving.set(false);
          this.saveError.set(true);
        },
      });
  }
}

// Today's date as 'DD/MM/YYYY', the format the existing posts use. Built from local date
// parts, since toISOString() uses UTC and can give yesterday's or tomorrow's date near midnight.
function todaysDate(): string {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}/${today.getFullYear()}`;
}
