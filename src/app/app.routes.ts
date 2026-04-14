import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path : "",
    redirectTo : "home",
    pathMatch : "full"
  },
  {
    path : "home",
    // component : Home
    loadComponent : () => import('./home/home').then(m => m.Home)

  },
  {
    path : "details",
    loadComponent : () => import('./details/details').then(m => m.TrainDetail)

  },
  {
    path : "**",
    loadComponent : () => import('./error/error').then(m => m.Error)

  }
];