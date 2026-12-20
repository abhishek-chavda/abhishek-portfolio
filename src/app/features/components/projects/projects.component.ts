import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { RevealDirective } from '@directives/reveal.directive';
import { ProjectCardComponent } from '@components/projects/project-card/project-card.component';

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  private readonly portfolio = inject(PortfolioService);
  public readonly projects = this.portfolio.projects;
}
