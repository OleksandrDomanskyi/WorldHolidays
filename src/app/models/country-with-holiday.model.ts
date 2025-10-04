import type { Country } from './coutry.model';
import type { PublicHoliday } from './holiday.model';

export interface CountryWithHoliday {
  country: Country;
  nextHoliday?: PublicHoliday;
}