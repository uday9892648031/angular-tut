import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HellWorld } from './hell-world';

describe('HellWorld', () => {
  let component: HellWorld;
  let fixture: ComponentFixture<HellWorld>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HellWorld],
    }).compileComponents();

    fixture = TestBed.createComponent(HellWorld);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
