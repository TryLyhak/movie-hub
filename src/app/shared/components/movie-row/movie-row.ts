import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Movie } from '../../../core/models/movie.model';
import { MovieCard } from '../movie-card/movie-card';
import {
  LucideArrowRight,
  LucideClapperboard,
  LucideFilm,
  LucideFlame,
  LucidePopcorn,
  LucideStar,
  LucideThumbsUp,
  LucideTicket,
} from '@lucide/angular';

@Component({
  selector: 'app-movie-row',
  imports: [
    MovieCard,
    RouterLink,
    LucideArrowRight,
    LucideClapperboard,
    LucideFilm,
    LucideFlame,
    LucidePopcorn,
    LucideStar,
    LucideThumbsUp,
    LucideTicket,
  ],
  templateUrl: './movie-row.html',
})
export class MovieRow {
  title = input.required<string>();
  movies = input.required<Movie[]>();
  titleIcon = input<
    'clapperboard' | 'film' | 'flame' | 'popcorn' | 'star' | 'thumbs-up' | 'ticket' | null
  >(null);

  // Optional: if given, a "See all" link appears (e.g. 'top_rated')
  category = input<string | null>(null);
}
