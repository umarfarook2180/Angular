import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { Wizard } from './app/wizard/wizard';

bootstrapApplication(Wizard, {
  providers: [
    provideAnimations(),
    provideHttpClient()
  ]
}).catch(err => console.error(err));