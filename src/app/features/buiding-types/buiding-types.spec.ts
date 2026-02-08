import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuidingTypes } from './buiding-types';

describe('BuidingTypes', () => {
  let component: BuidingTypes;
  let fixture: ComponentFixture<BuidingTypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuidingTypes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuidingTypes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
