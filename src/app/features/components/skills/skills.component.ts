import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { RevealDirective } from '@directives/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  private readonly portfolio = inject(PortfolioService);
  public readonly skillGroups = this.portfolio.skillGroups;
}
