import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatSlideToggleModule
  ],
  template: `
    <mat-toolbar color="primary" class="toolbar">
      <span class="logo">Northstar Admin</span>

      <span class="spacer"></span>

      <mat-slide-toggle
        color="accent"
        (change)="toggleDarkMode($event.checked)">
        Dark Mode
      </mat-slide-toggle>
    </mat-toolbar>

    <div class="page">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .logo {
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .spacer {
      flex: 1;
    }

    .page {
      padding: 32px 16px;
      min-height: calc(100vh - 64px);
      background: var(--app-bg);
      transition: background 0.3s ease;
    }
  `]
})
export class App {
  toggleDarkMode(enabled: boolean) {
    document.body.classList.toggle('dark-mode', enabled);
  }
}