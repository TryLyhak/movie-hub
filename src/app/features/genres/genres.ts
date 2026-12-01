import { NgComponentOutlet } from '@angular/common';
import { Component, inject, signal, Type } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MovieService } from '../../core/services/movie.service';
import { Genre } from '../../core/models/movie.model';
import { ErrorState } from '../../shared/components/error-state/error-state';
import {
  LucideAudioLines,
  LucideClapperboard,
  LucideCompass,
  LucideDrama,
  LucideFingerprintPattern,
  LucideGhost,
  LucideHatGlasses,
  LucideHeart,
  LucideIconBase,
  LucideLandmark,
  LucidePalette,
  LucideRocket,
  LucideSearch,
  LucideShield,
  LucideSiren,
  LucideShapes,
  LucideSwords,
  LucideTheater,
  LucideTv,
  LucideUsersRound,
  LucideWandSparkles,
} from '@lucide/angular';

const GENRE_ICONS: Record<string, Type<LucideIconBase>> = {
  Action: LucideSwords,
  Adventure: LucideCompass,
  Animation: LucidePalette,
  Comedy: LucideTheater,
  Crime: LucideFingerprintPattern,
  Documentary: LucideClapperboard,
  Drama: LucideDrama,
  Family: LucideUsersRound,
  Fantasy: LucideWandSparkles,
  History: LucideLandmark,
  Horror: LucideGhost,
  Music: LucideAudioLines,
  Mystery: LucideSearch,
  Romance: LucideHeart,
  'Science Fiction': LucideRocket,
  'TV Movie': LucideTv,
  Thriller: LucideSiren,
  War: LucideShield,
  Western: LucideHatGlasses,
};

@Component({
  selector: 'app-genres',
  imports: [NgComponentOutlet, RouterLink, ErrorState],
  templateUrl: './genres.html',
})
export class Genres {
  private movieService = inject(MovieService);

  genres = signal<Genre[]>([]);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);

  // 12 empty boxes shown as a loading placeholder
  placeholders = Array.from({ length: 12 });
  iconInputs = { class: 'h-8 w-8 text-accent', size: 32 };

  constructor() {
    this.loadGenres();
  }

  // Also used by the "Try again" button
  loadGenres() {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.movieService.getGenres().subscribe({
      next: (response) => {
        this.genres.set(response.genres);
        this.isLoading.set(false);
      },
      error: (error: Error) => {
        this.errorMessage.set(error.message);
        this.isLoading.set(false);
      },
    });
  }

  iconFor(name: string): Type<LucideIconBase> {
    return GENRE_ICONS[name] ?? LucideShapes;
  }
}
