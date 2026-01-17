import { TestBed } from '@angular/core/testing';

import { SellerProductService } from './seller-product.service';

describe('SellerProductService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: SellerProductService = TestBed.get(SellerProductService);
    expect(service).toBeTruthy();
  });
});
