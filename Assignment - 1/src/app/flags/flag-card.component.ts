import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Flag } from '../models/flag.model';
import { FeatureFlagService } from '../core/services/feature-flag.service';
import { LastUpdatedPipe } from './last-updated.pipe';

@Component({
    selector: 'app-flag-card',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatSlideToggleModule,
        LastUpdatedPipe
    ],
    template: `
  <mat-card class="flag-card mat-elevation-z4">
    <div class="flag-content">

      <div class="flag-info">
        <h3>{{ flag.name }}</h3>
        <p>{{ flag.description }}</p>

        <div class="meta">
          <span class="status"
                [class.enabled]="flag.enabled">
            {{ flag.enabled ? 'ENABLED' : 'DISABLED' }}
          </span>

          <small>
            Updated: {{ flag.updatedAt | lastUpdated }}
          </small>
        </div>
      </div>

      <mat-slide-toggle
        color="primary"
        [checked]="flag.enabled"
        (change)="onToggle()">
      </mat-slide-toggle>

    </div>
  </mat-card>
`,
    styles: [`
  .flag-card {
    margin-bottom: 20px;
    padding: 20px;
    border-radius: 16px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .flag-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.08);
  }

  .flag-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .flag-info h3 {
    font-weight: 600;
    margin-bottom: 6px;
  }

  .flag-info p {
    margin: 0 0 8px;
    opacity: 0.7;
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .status {
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    background: #ddd;
  }

  .status.enabled {
    background: #4caf50;
    color: white;
  }

  small {
    opacity: 0.6;
  }
`]
})
export class FlagCardComponent {

    @Input() flag!: Flag;

    constructor(private service: FeatureFlagService) { }

    onToggle() {
        this.service.toggleFlag(this.flag.id);
    }
}