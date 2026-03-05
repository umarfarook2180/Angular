import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-flag-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">

      <!-- Header -->
      <div class="dialog-header">
        <mat-icon color="primary">flag</mat-icon>
        <h2>Add New Feature Flag</h2>
      </div>

      <p class="subtitle">
        Create a new feature toggle to control experimental releases.
      </p>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="submit()" class="form">

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Flag Name</mat-label>
          <input
            matInput
            formControlName="name"
            placeholder="e.g. new-checkout-flow" />
          <mat-hint>Unique identifier (lowercase recommended)</mat-hint>
          <mat-error *ngIf="form.controls.name.hasError('required')">
            Flag name is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea
            matInput
            rows="3"
            formControlName="description"
            placeholder="Describe what this feature controls">
          </textarea>
          <mat-error *ngIf="form.controls.description.hasError('required')">
            Description is required
          </mat-error>
        </mat-form-field>

        <!-- Actions -->
        <div class="actions">
          <button
            mat-button
            type="button"
            (click)="close()">
            Cancel
          </button>

          <button
            mat-raised-button
            color="primary"
            type="submit"
            [disabled]="form.invalid">
            Create Flag
          </button>
        </div>

      </form>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 10px 5px 0;
      min-width: 380px;
    }

    .dialog-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .dialog-header h2 {
      margin: 0;
      font-weight: 600;
    }

    .subtitle {
      margin: 0 0 20px;
      font-size: 13px;
      opacity: 0.6;
    }

    .form {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .full-width {
      width: 100%;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 10px;
    }

    button[mat-raised-button] {
      padding: 6px 20px;
      border-radius: 8px;
    }
  `]
})
export class AddFlagDialog {

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<AddFlagDialog>);

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required]
  });

  submit() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  close() {
    this.dialogRef.close();
  }
}