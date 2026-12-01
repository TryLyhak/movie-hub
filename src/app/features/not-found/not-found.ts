import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { LucideFileQuestionMark } from '@lucide/angular';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, EmptyState, LucideFileQuestionMark],
  templateUrl: './not-found.html',
})
export class NotFound {}
