import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { PortfolioService } from '@services/portfolio.service';

export const projectExistsGuard: CanActivateFn = (route): true | UrlTree => {
  const portfolio = inject(PortfolioService);
  const router = inject(Router);
  const slug = route.paramMap.get('slug');

  const project = portfolio.findProject(slug);
  if (project) {
    if (slug && project.slug !== slug) {
      return router.createUrlTree(['/projects', project.slug]);
    }
    return true;
  }

  return router.createUrlTree(['/'], { fragment: 'projects' });
};
