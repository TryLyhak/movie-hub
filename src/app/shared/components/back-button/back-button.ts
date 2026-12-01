import { Component, inject, input } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';

@Component({
  selector: 'app-back-button',
  imports: [LucideArrowLeft],
  template: `
    <button
      type="button"
      (click)="goBack()"
      class="inline-flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <svg lucideArrowLeft class="h-4 w-4" aria-hidden="true"></svg>
      {{ label() }}
    </button>
  `,
})
export class BackButton {
  private location = inject(Location);
  private router = inject(Router);

  // Where to go if there is no previous page (for example, the link was opened directly)
  fallback = input('/movies');
  label = input('Back');

  goBack(): void {
    // Angular saves a counter in the browser history for each page it opens.
    // 1 means "the first page of this visit", so there is no earlier page of ours to return to.
    const state: { navigationId?: number } | null = history.state;
    const hasPreviousPage = (state?.navigationId ?? 0) > 1;

    if (hasPreviousPage) {
      this.location.back(); // same as the browser's Back button
    } else {
      this.router.navigateByUrl(this.fallback());
    }
  }
}
