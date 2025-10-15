import { TestBed } from '@angular/core/testing';

import { AssociateData } from './associate-data';

describe('AssociateData', () => {
  let service: AssociateData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssociateData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
