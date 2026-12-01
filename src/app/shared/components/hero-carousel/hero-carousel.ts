import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MovieService } from '../../../core/services/movie.service';
import { Movie } from '../../../core/models/movie.model';
import { RatingBadge } from '../rating-badge/rating-badge';
import { LucideChevronLeft, LucideChevronRight, LucidePause, LucidePlay } from '@lucide/angular';

const SLIDE_INTERVAL_MS = 3000; // time each slide stays on screen
const SWIPE_DISTANCE_PX = 50; // how far a finger must move to count as a swipe

@Component({
  selector: 'app-hero-carousel',
  imports: [
    RouterLink,
    RatingBadge,
    LucideChevronLeft,
    LucideChevronRight,
    LucidePause,
    LucidePlay,
  ],
  templateUrl: './hero-carousel.html',
  // Listen for the browser tab being hidden or shown
  host: { '(document:visibilitychange)': 'onVisibilityChange()' },
})
export class HeroCarousel {
  private movieService = inject(MovieService);

  // The parent gives us the movies to show
  movies = input.required<Movie[]>();

  activeIndex = signal(0);

  // Reasons why autoplay can be paused
  isHovered = signal(false);
  hasFocus = signal(false);
  isTabHidden = signal(document.hidden);
  // Starts paused if the user asked their device to reduce motion
  userPaused = signal(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  isPaused = computed(
    () => this.userPaused() || this.isHovered() || this.hasFocus() || this.isTabHidden(),
  );

  private touchStartX = 0;

  constructor() {
    // The autoplay timer. An effect re-runs whenever a signal it reads changes,
    // and the cleanup function stops the old timer before the new one starts.
    effect((onCleanup) => {
      // Reading activeIndex here means the countdown restarts after every slide change
      this.activeIndex();

      if (this.isPaused() || this.movies().length < 2) return;

      const timerId = setInterval(() => this.next(), SLIDE_INTERVAL_MS);
      onCleanup(() => clearInterval(timerId));
    });
  }

  next(): void {
    const count = this.movies().length;
    this.activeIndex.update((index) => (index + 1) % count); // after the last slide, go to the first
  }

  previous(): void {
    const count = this.movies().length;
    this.activeIndex.update((index) => (index - 1 + count) % count);
  }

  goTo(index: number): void {
    this.activeIndex.set(index);
  }

  togglePause(): void {
    this.userPaused.update((paused) => !paused);
  }

  // ----- Pause rules -----

  // Only a mouse pauses on hover. A finger tap would "stick" and stop autoplay.
  onPointerEnter(event: PointerEvent): void {
    if (event.pointerType === 'mouse') this.isHovered.set(true);
  }

  // Only keyboard focus pauses. Clicking a button with the mouse does not.
  onFocusIn(event: FocusEvent): void {
    this.hasFocus.set((event.target as HTMLElement).matches(':focus-visible'));
  }

  onVisibilityChange(): void {
    this.isTabHidden.set(document.hidden);
  }

  // ----- Swipe on phones -----

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].clientX;
  }

  onTouchEnd(event: TouchEvent): void {
    const distance = event.changedTouches[0].clientX - this.touchStartX;
    if (Math.abs(distance) < SWIPE_DISTANCE_PX) return;

    // Finger moved left: next slide. Finger moved right: previous slide.
    if (distance < 0) this.next();
    else this.previous();
  }
  backdropUrl(path: string | null): string {
    return this.movieService.getBackdropUrl(path);
  }
}
