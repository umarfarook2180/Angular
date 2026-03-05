import { Routes } from '@angular/router';
import { FlagsPage } from './flags/flags.page';

export const routes: Routes = [
  {
    path: 'flags',
    component: FlagsPage
  },
  {
    path: '',
    redirectTo: 'flags',
    pathMatch: 'full'
  }
];