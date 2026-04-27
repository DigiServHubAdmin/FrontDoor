import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ZenIconComponent } from 'zenith-suite';

@Component({
  selector: 'Zen-Star-Rating',
  standalone: true,
  imports: [ZenIconComponent,CommonModule],
  templateUrl: './starrating.component.html',
  styleUrl: './starrating.component.scss'
})
export class ZenStarratingComponent {
  // faStar = faStar;

  @Input() rating: number = 0;
  @Input() readonly: boolean = false;

  setRating(value: number) {
    if (this.readonly) return;
    this.rating = value;
  }
}
