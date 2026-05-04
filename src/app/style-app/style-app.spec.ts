import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StyleApp } from './style-app';

describe('StyleApp', () => {
  let component: StyleApp;
  let fixture: ComponentFixture<StyleApp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StyleApp],
    }).compileComponents();

    fixture = TestBed.createComponent(StyleApp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
