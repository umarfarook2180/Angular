import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormArray, FormControl, FormGroup } from '@angular/forms';

import { ReviewStepComponent } from './review-step';

describe('ReviewStepComponent', () => {
  let component: ReviewStepComponent;
  let fixture: ComponentFixture<ReviewStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewStepComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewStepComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      personalInfo: new FormGroup({
        firstName: new FormControl('Test'),
        lastName: new FormControl('User'),
        email: new FormControl('test@example.com')
      }),
      sessions: new FormArray<FormControl<string | null>>([])
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
