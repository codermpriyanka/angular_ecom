import { TestBed } from '@angular/core/testing';

import { MyOrderServiceService } from './my-order-service.service';

describe('MyOrderServiceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: MyOrderServiceService = TestBed.get(MyOrderServiceService);
    expect(service).toBeTruthy();
  });
});
