import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CountryPageComponent } from '../../components/country-page/country-page.component';

@Component({
  selector: 'app-country-page',
  standalone: true,
  imports: [CountryPageComponent],
  templateUrl: './country-page.component.html',
  styleUrl: './country-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountryPage {

}
