import { Component, ChangeDetectionStrategy, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';

import { CountryService } from '../../../services/country-service.service';
import { HolidaysService } from '../../../services/holidays-service.service';
import type { Country } from '../../../models/coutry.model';
import type { PublicHoliday } from '../../../models/holiday.model';
import type { CountryWithHoliday } from '../../../models/country-with-holiday.model';

@Component({
  selector: 'app-country-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterModule],
  templateUrl: './country-list.component.html',
  styleUrl: './country-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountryListComponent implements OnInit {
  public randomCountries: CountryWithHoliday[] = [];

  private readonly apiCountry = inject(CountryService);
  private readonly apiHoliday = inject(HolidaysService);
  private readonly cdr = inject(ChangeDetectorRef);

  public ngOnInit(): void {
    this.apiCountry.getAvailableCountries().subscribe({
      next: (countries: Country[]) => {
        const selectedCountries = this.pickRandom(countries, 3);

        const requests = selectedCountries.map(country =>
          this.apiHoliday.getNextPublicHolidays(country.countryCode)
        );

        forkJoin(requests).subscribe({
          next: (holidaysList: PublicHoliday[][]) => {
            this.randomCountries = selectedCountries.map((country, index) => ({
              country,
              nextHoliday: holidaysList[index][0]
            }));
            this.cdr.markForCheck();
          },
          error: () => {
            this.randomCountries = selectedCountries.map(country => ({ country }));
            this.cdr.markForCheck();
          }
        });
      },
      error: () => {
        this.randomCountries = [];
        this.cdr.markForCheck();
      }
    });
  }

  private pickRandom(list: readonly Country[], count: number): Country[] {
    return [...list].sort(() => Math.random() - 0.5).slice(0, count);
  }
}
