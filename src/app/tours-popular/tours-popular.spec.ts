import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToursPopular } from './tours-popular';

describe('ToursPopular', () => {
  let component: ToursPopular;
  let fixture: ComponentFixture<ToursPopular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToursPopular],
    }).compileComponents();

    fixture = TestBed.createComponent(ToursPopular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
