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

  countryCode!: string;
  countryName!: string;
  selectedYear = new Date().getFullYear();
  holidays: PublicHoliday[] = [];

  ngOnInit() {
    this.countryCode = this.route.snapshot.paramMap.get('code')!;
    this.loadCountryName();
    this.loadHolidays(this.selectedYear);
  }

  private loadCountryName() {
    this.apiCountry.getAvailableCountries().subscribe((countries: Country[]) => {
      const country = countries.find(c => c.countryCode === this.countryCode);
      this.countryName = country?.name ?? this.countryCode;
      this.cdr.markForCheck();
    });
  }

  loadHolidays(year: number) {
    this.selectedYear = year;
    this.apiHoliday.getPublicHolidays(year, this.countryCode).subscribe((data) => {
      this.holidays = [...data];
      this.cdr.markForCheck();
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
