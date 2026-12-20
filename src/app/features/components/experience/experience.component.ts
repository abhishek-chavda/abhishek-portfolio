import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { RevealDirective } from '@directives/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  private readonly portfolio = inject(PortfolioService);

  public readonly experience = this.portfolio.experience;
  public readonly education = this.portfolio.education;
  public readonly awards = this.portfolio.awards;
  public readonly languages = this.portfolio.languages;

  private readonly openItems = signal<ReadonlySet<number>>(new Set([0]));

  public isOpen(index: number): boolean {
    return this.openItems().has(index);
  }

  public toggle(index: number): void {
    const next = new Set(this.openItems());
    if (next.has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    this.openItems.set(next);
  }
}
