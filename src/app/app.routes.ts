import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'home',
    loadComponent: () =>
      import('./core/home/home').then(m => m.Home)
  },

  {
    path: 'conferences',
    loadComponent: () =>
      import('./core/conference-list/conference-list')
        .then(m => m.ConferenceList)
  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

];