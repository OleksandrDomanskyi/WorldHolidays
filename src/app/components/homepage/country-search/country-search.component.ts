import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';
import { RouterModule } from '@angular/router';
import { Observable, startWith, map } from 'rxjs';

import { CountryService } from '../../../services/country-service.service';
import type { Country } from '../../../models/coutry.model';

@Component({
  selector: 'app-country-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, MatOptionModule],
  templateUrl: './country-search.component.html',
  styleUrl: './country-search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountrySearchComponent implements OnInit {
  private readonly api = inject(CountryService);
  
  searchControl = new FormControl('');
  countries: Country[] = [];
  filteredCountries$!: Observable<Country[]>;
  
  ngOnInit() {
    this.api.getAvailableCountries().subscribe((data) => {
      this.countries = data;
      this.filteredCountries$ = this.searchControl.valueChanges.pipe(
        startWith(''),
        map((value) => this.filterCountries(value || '')),
      );
    });
  }

  private filterCountries(value: string): Country[] {
    const normalized = value.toLowerCase();
    return this.countries.filter((c) =>
      c.name.toLowerCase().includes(normalized),
    );
  }
}
