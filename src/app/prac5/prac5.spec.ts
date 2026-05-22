import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prac5 } from './prac5';

describe('Prac5', () => {
  let component: Prac5;
  let fixture: ComponentFixture<Prac5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prac5],
    }).compileComponents();

    fixture = TestBed.createComponent(Prac5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
