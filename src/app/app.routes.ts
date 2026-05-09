import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Centro Studi Logos — Ripetizioni e doposcuola Brescia'
  },
  {
    path: 'materie',
    loadComponent: () => import('./pages/materie/materie.component').then((m) => m.MaterieComponent),
    title: 'Materie — Centro Studi Logos'
  },
  {
    path: 'chi-siamo',
    loadComponent: () => import('./pages/chi-siamo/chi-siamo.component').then((m) => m.ChiSiamoComponent),
    title: 'Chi siamo — Centro Studi Logos'
  },
  {
    path: 'tutor',
    loadComponent: () => import('./pages/tutor/tutor.component').then((m) => m.TutorComponent),
    title: 'I nostri tutor — Centro Studi Logos'
  },
  {
    path: 'iscriviti',
    loadComponent: () => import('./pages/iscriviti/iscriviti.component').then((m) => m.IscrivitiComponent),
    title: 'Iscriviti — Centro Studi Logos'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
