import type { Type } from '@angular/core';
import { Routes } from '@angular/router';
import type { DefaultExport } from '@angular/router';
import { projectExistsGuard } from '@guards/project-exists.guard';
import type { HomeComponent } from '@components/home/home.component';
import type { ProjectDetailComponent } from '@components/projects/project-detail/project-detail.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: (): Promise<Type<unknown> | DefaultExport<Type<unknown>> | typeof HomeComponent> =>
      import('@components/home/home.component').then((m): typeof HomeComponent => m.HomeComponent),
    title: 'Abhishek Chavda | Senior Angular & Full Stack Developer',
  },
  {
    path: 'projects/:slug',
    loadComponent: (): Promise<Type<unknown> | DefaultExport<Type<unknown>> | typeof ProjectDetailComponent> =>
      import('@components/projects/project-detail/project-detail.component').then(
        (m): typeof ProjectDetailComponent => m.ProjectDetailComponent,
      ),
    canActivate: [projectExistsGuard],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
