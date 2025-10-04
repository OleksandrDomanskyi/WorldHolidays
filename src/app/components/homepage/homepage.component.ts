import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountrySearchComponent } from './country-search/country-search.component';
import { CountryListComponent } from './country-list/country-list.component';

@Component({
  selector: 'app-main-window',
  standalone: true,
  imports: [CommonModule, CountrySearchComponent, CountryListComponent],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainWindowComponent {

}
