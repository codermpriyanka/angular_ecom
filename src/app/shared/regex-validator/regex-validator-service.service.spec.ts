import { TestBed } from '@angular/core/testing';

import { RegexValidatorServiceService } from './regex-validator-service.service';

describe('RegexValidatorServiceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: RegexValidatorServiceService = TestBed.get(RegexValidatorServiceService);
    expect(service).toBeTruthy();
  });
});
