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
  public readonly searchControl = new FormControl<string>('', { nonNullable: true });
  private countries: Country[] = []
  public filteredCountries$!: Observable<Country[]>;
  
  public ngOnInit(): void {
    this.api.getAvailableCountries().subscribe({
      next: (data: Country[]) => {
        this.countries = data;
        this.filteredCountries$ = this.searchControl.valueChanges.pipe(
          startWith(''),
          map((value: string | null) => this.filterCountries(value ?? ''))
        );
      },
      error: () => {
        this.countries = [];
        this.filteredCountries$ = new Observable<Country[]>(); // пустой observable
      }
    });
  }

  private filterCountries(value: string): Country[] {
    const normalized = value.toLowerCase();
    return this.countries.filter((c: Country) =>
      c.name.toLowerCase().includes(normalized)
    );
  }
}
