import { Component, ChangeDetectionStrategy, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';

import { CountryService } from '../../../services/country-service.service';
import { HolidaysService } from '../../../services/holidays-service.service';
import type { Country } from '../../../models/coutry.model';
import type { PublicHoliday } from '../../../models/holiday.model';

@Component({
  selector: 'app-country-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterModule],
  templateUrl: './country-list.component.html',
  styleUrl: './country-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountryListComponent implements OnInit {
  private readonly apiCountry = inject(CountryService);
  private readonly apiHoliday = inject(HolidaysService);
  private readonly cdr = inject(ChangeDetectorRef);

  randomCountries: {
    country: Country;
    nextHoliday?: PublicHoliday;
  }[] = [];

  ngOnInit() {
    this.apiCountry.getAvailableCountries().subscribe((countries) => {
      const random = this.pickRandom(countries, 3);

      random.forEach((country) => {
        this.apiHoliday.getNextPublicHolidays(country.countryCode).subscribe((holidays) => {
          this.randomCountries.push({
            country,
            nextHoliday: holidays[0],
          });

          this.cdr.markForCheck();
        });
      });
    });
  }

  private pickRandom(list: Country[], count: number): Country[] {
    return [...list].sort(() => 0.5 - Math.random()).slice(0, count);
  }
}
