import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prac6 } from './prac6';

describe('Prac6', () => {
  let component: Prac6;
  let fixture: ComponentFixture<Prac6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prac6],
    }).compileComponents();

    fixture = TestBed.createComponent(Prac6);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
