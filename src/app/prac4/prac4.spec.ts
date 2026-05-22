import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prac4 } from './prac4';

describe('Prac4', () => {
  let component: Prac4;
  let fixture: ComponentFixture<Prac4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prac4],
    }).compileComponents();

    fixture = TestBed.createComponent(Prac4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
