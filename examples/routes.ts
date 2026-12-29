import { inject, InjectionToken } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';

export const CAN_VIEW_LAB = new InjectionToken<boolean>('CAN_VIEW_LAB');
/** Client guard is UX only. Any private backend data requires server authorization. */
export const canViewLab: CanActivateFn = () => {
  const allowed = inject(CAN_VIEW_LAB);
  return allowed || inject(Router).createUrlTree(['/']);
};
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components.js').then((m) => m.InterviewLab),
  },
  {
    path: 'interview-lab',
    canActivate: [canViewLab],
    loadComponent: () => import('./components.js').then((m) => m.InterviewLab),
  },
  { path: '**', redirectTo: '' },
];
