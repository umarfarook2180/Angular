import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SessionStepComponent } from './session-step';

describe('SessionStepComponent', () => {
  let component: SessionStepComponent;
  let fixture: ComponentFixture<SessionStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessionStepComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SessionStepComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
