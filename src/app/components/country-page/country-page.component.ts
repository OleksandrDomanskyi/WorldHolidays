import { Component, ChangeDetectionStrategy, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { HolidaysListComponent } from './holidays-list/holidays-list.component';
import { YearSwitcherComponent } from './year-switcher/year-switcher.component';
import { HolidaysService } from '../../services/holidays-service.service';
import { CountryService } from '../../services/country-service.service';
import type { PublicHoliday } from '../../models/holiday.model';
import type { Country } from '../../models/coutry.model';

@Component({
  selector: 'app-country-page-component',
  standalone: true,
  imports: [CommonModule, HolidaysListComponent, YearSwitcherComponent],
  templateUrl: './country-page.component.html',
  styleUrl: './country-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountryPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly apiHoliday = inject(HolidaysService);
  private readonly apiCountry = inject(CountryService);
  private readonly cdr = inject(ChangeDetectorRef);

  public countryCode!: string;
  public countryName!: string;
  public selectedYear: number = new Date().getFullYear();
  public holidays: PublicHoliday[] = [];

  public ngOnInit(): void {
    this.countryCode = this.route.snapshot.paramMap.get('code') ?? '';
    this.loadCountryName();
    this.loadHolidays(this.selectedYear);
  }

  private loadCountryName(): void {
    this.apiCountry.getAvailableCountries().subscribe({
      next: (countries: Country[]) => {
        const country = countries.find(c => c.countryCode === this.countryCode);
        this.countryName = country?.name ?? this.countryCode;
        this.cdr.markForCheck();
      },
      error: () => {
        this.countryName = this.countryCode;
        this.cdr.markForCheck();
      }
    });
  }

  public loadHolidays(year: number): void {
    this.selectedYear = year;
    this.apiHoliday.getPublicHolidays(year, this.countryCode).subscribe({
      next: (data: PublicHoliday[]) => {
        this.holidays = [...data];
        this.cdr.markForCheck();
      },
      error: () => {
        this.holidays = [];
        this.cdr.markForCheck();
      }
    });
  }

  public goHome(): void {
    this.router.navigate(['/']);
  }
}
