import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  template: `
    <div class="flex items-center gap-1">
      <div class="flex">
        <span *ngFor="let s of stars" class="text-sm" [class]="s <= fullStars ? 'text-yellow-400' : (s - 0.5 <= rating ? 'text-yellow-300' : 'text-gray-300')">★</span>
      </div>
      <span *ngIf="showCount" class="text-xs text-gray-500">({{count}})</span>
    </div>
  `
})
export class StarRatingComponent {
  @Input() rating: number = 0;
  @Input() count: number = 0;
  @Input() showCount: boolean = true;

  stars = [1, 2, 3, 4, 5];
  get fullStars() { return Math.floor(this.rating); }
}
