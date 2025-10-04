import { TestBed } from '@angular/core/testing';

import { HolidaysService } from './holidays-service.service';

describe('HolidaysServiceService', () => {
  let service: HolidaysService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HolidaysService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
