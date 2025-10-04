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
  @Input({ required: true }) public selectedYear!: number;
  @Output() public readonly yearChange: EventEmitter<number> = new EventEmitter<number>();

  public readonly years: readonly number[] = Array.from({ length: 11 }, (_, i) => 2020 + i);

  public selectYear(year: number): void {
    if (year !== this.selectedYear) {
      this.yearChange.emit(year);
    }
  }
}
