import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/homepage/homepage.component').then(m => m.Homepage)
  },
  {
    path: 'country/:code',
    loadComponent: () =>
      import('./pages/country-page/country-page.component').then(m => m.CountryPage)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/error-page/error-page.component').then(m => m.ErrorPage)
  }
];
