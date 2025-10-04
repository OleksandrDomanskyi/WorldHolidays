import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ENDPOINTS } from '../constants/endpoints';
import { Country } from '../models/coutry.model';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private readonly URL: string = environment.apiBaseUrl;

  private readonly http = inject(HttpClient);

  public getAvailableCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.URL}${ENDPOINTS.countries}`);
  }
}
