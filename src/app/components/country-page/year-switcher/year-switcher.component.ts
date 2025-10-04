import { Component, ChangeDetectionStrategy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-year-switcher',
  standalone: true,
  imports: [CommonModule, MatChipsModule],
  templateUrl: './year-switcher.component.html',
  styleUrl: './year-switcher.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class YearSwitcherComponent {
  @Input() selectedYear!: number;
  @Output() yearChange = new EventEmitter<number>();

  years = Array.from({ length: 11 }, (_, i) => 2020 + i);

  selectYear(year: number) {
    this.yearChange.emit(year);
  }
}
