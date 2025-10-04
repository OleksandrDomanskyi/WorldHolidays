import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

import type { PublicHoliday } from '../../../models/holiday.model';

@Component({
  selector: 'app-holidays-list',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './holidays-list.component.html',
  styleUrl: './holidays-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HolidaysListComponent {
  @Input({ required: true }) public holidays: PublicHoliday[] = [];

  public readonly displayedColumns: readonly string[] = ['date', 'name', 'types'];
}
