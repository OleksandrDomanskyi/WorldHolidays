import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ENDPOINTS } from '../constants/endpoints';
import { PublicHoliday } from '../models/holiday.model';

@Injectable({
  providedIn: 'root'
})
export class HolidaysService{
  private readonly URL: string = environment.apiBaseUrl;

  private readonly http = inject(HttpClient);

  public getPublicHolidays(year: number, countryCode: string): Observable<PublicHoliday[]> {
    return this.http.get<PublicHoliday[]>(
      `${this.URL}${ENDPOINTS.holidays}/${year}/${countryCode}`,
    );
  }

  public getNextPublicHolidays(countryCode: string): Observable<PublicHoliday[]> {
    return this.http.get<PublicHoliday[]>(
      `${this.URL}${ENDPOINTS.nextHolidays}/${countryCode}`,
    );
  }
}
