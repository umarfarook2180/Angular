import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';

import { PersonalStepComponent } from './personal-step';

describe('PersonalStepComponent', () => {
  let component: PersonalStepComponent;
  let fixture: ComponentFixture<PersonalStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalStepComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalStepComponent);
    component = fixture.componentInstance;
    component.group = new FormGroup({
      firstName: new FormControl(''),
      lastName: new FormControl(''),
      email: new FormControl('')
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
