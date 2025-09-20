import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'form',
    loadComponent: () => import('./form/form.page').then( m => m.FormPage)
  },
  {
    path: 'display',
    loadComponent: () => import('./display/display.page').then( m => m.DisplayPage)
  },
  {
    path: 'student-form',
    loadComponent: () => import('./student-form/student-form.page').then( m => m.StudentFormPage)
  },
  {
    path: 'student-details',
    loadComponent: () => import('./student-details/student-details.page').then( m => m.StudentDetailsPage)
  },
];
