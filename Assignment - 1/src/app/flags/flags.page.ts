import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { FeatureFlagService } from '../core/services/feature-flag.service';
import { Flag } from '../models/flag.model';

import { FlagCardComponent } from './flag-card.component';
import { AddFlagDialog } from './add-flag.dialog';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-flags-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FlagCardComponent,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  template: `
    <div class="container">

      <!-- Header -->
      <div class="header">
        <div>
          <h1>Feature Flags</h1>
          <p class="subtitle">
            Manage feature toggles across environments
          </p>
        </div>

        <button
          mat-raised-button
          color="primary"
          (click)="openDialog()">
          + Add Flag
        </button>
      </div>

      <!-- Search -->
      <mat-form-field appearance="outline" class="search">
        <mat-label>Search flags</mat-label>
        <input
          matInput
          [(ngModel)]="searchTerm"
          placeholder="Search by name..." />
      </mat-form-field>

      <!-- Flags Data -->
      <ng-container *ngIf="flags$ | async as flags">

        <!-- Stats -->
        <div class="stats">
          <mat-card>
            <h3>{{ flags.length }}</h3>
            <p>Total Flags</p>
          </mat-card>

          <mat-card>
            <h3>{{ flags.filter(f => f.enabled).length }}</h3>
            <p>Enabled</p>
          </mat-card>

          <mat-card>
            <h3>{{ flags.filter(f => !f.enabled).length }}</h3>
            <p>Disabled</p>
          </mat-card>
        </div>

        <!-- Empty State -->
        <mat-card
          *ngIf="filteredFlags(flags).length === 0"
          class="empty">
          No feature flags match your search.
        </mat-card>

        <!-- Flag List -->
        <app-flag-card
          *ngFor="let flag of filteredFlags(flags)"
          [flag]="flag">
        </app-flag-card>

      </ng-container>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1000px;
      margin: auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .subtitle {
      margin: 4px 0 0;
      opacity: 0.6;
      font-size: 14px;
    }

    .search {
      width: 100%;
      margin-bottom: 24px;
    }

    .stats {
      display: flex;
      gap: 20px;
      margin-bottom: 30px;
    }

    .stats mat-card {
      flex: 1;
      text-align: center;
      padding: 20px;
      border-radius: 16px;
    }

    .stats h3 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .stats p {
      margin: 6px 0 0;
      opacity: 0.6;
      font-size: 14px;
    }

    .empty {
      padding: 40px;
      text-align: center;
      opacity: 0.6;
      margin-bottom: 20px;
    }
  `]
})
export class FlagsPage {

  private service = inject(FeatureFlagService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  flags$: Observable<Flag[]> = this.service.flags$;

  searchTerm = '';

  filteredFlags(flags: Flag[]) {
    return flags.filter(flag =>
      flag.name
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase())
    );
  }

  openDialog() {
    const dialogRef = this.dialog.open(AddFlagDialog, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      try {
        this.service.addFlag(result.name!, result.description!);

        this.snackBar.open(
          'Feature flag added successfully!',
          '',
          { duration: 2500 }
        );

      } catch (error: any) {

        this.snackBar.open(
          error.message,
          '',
          { duration: 3000 }
        );
      }
    });
  }
}