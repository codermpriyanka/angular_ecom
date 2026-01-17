import { TestBed } from '@angular/core/testing';

import { SellerUpdateServiceService } from './seller-update-service.service';

describe('SellerUpdateServiceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: SellerUpdateServiceService = TestBed.get(SellerUpdateServiceService);
    expect(service).toBeTruthy();
  });
});
