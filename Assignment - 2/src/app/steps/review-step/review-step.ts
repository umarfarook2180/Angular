import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-review-step',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule
  ],
  templateUrl: './review-step.html',
  styleUrl: './review-step.css'
})
export class ReviewStep {

  @Input() form!: FormGroup;

  get personalInfo() {
    return this.form.get('personalInfo')?.value;
  }

  get selectedSessions() {
    return this.form.get('sessions')?.value;
  }

}