import { Component } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormGroup,
  FormArray,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';

import { PersonalStep } from '../steps/personal-step/personal-step';
import { SessionStep } from '../steps/session-step/session-step';
import { ReviewStep } from '../steps/review-step/review-step';

@Component({
  selector: 'app-wizard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatButtonModule,
    PersonalStep,
    SessionStep,
    ReviewStep
  ],
  templateUrl: './wizard.html',
  styleUrl: './wizard.css'
})
export class Wizard {

  registrationForm!: FormGroup;

  constructor(private fb: FormBuilder) {

    // ✅ Initialize form INSIDE constructor
    this.registrationForm = this.fb.group({
      personalInfo: this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]]
      }),
      sessions: this.fb.array([])
    });

  }

  get personalInfoGroup(): FormGroup {
    return this.registrationForm.get('personalInfo') as FormGroup;
  }

  get sessionsArray(): FormArray {
    return this.registrationForm.get('sessions') as FormArray;
  }

  submit() {
    if (this.registrationForm.invalid) return;

    console.log('Final JSON:', this.registrationForm.getRawValue());
  }
}