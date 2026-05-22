import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prac3 } from './prac3';

describe('Prac3', () => {
  let component: Prac3;
  let fixture: ComponentFixture<Prac3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prac3],
    }).compileComponents();

    fixture = TestBed.createComponent(Prac3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
