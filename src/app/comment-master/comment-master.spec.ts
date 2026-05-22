import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentMaster } from './comment-master';

describe('CommentMaster', () => {
  let component: CommentMaster;
  let fixture: ComponentFixture<CommentMaster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentMaster],
    }).compileComponents();

    fixture = TestBed.createComponent(CommentMaster);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
