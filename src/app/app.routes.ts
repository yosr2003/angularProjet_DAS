import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'home',
    loadComponent: () =>
      import('./core/home/home').then(m => m.Home)
  },

  {
    path: 'conferences',
    loadChildren: () =>
      import('./features/conferences.routes')
        .then(m => m.CONFERENCES_ROUTES)
  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

];