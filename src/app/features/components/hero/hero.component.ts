import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { ScrollService } from '@services/scroll.service';
import { HeaderComponent } from '@layout/header/header.component';
import { MagneticDirective } from '@directives/magnetic.directive';
import { RevealDirective } from '@directives/reveal.directive';
@Component({
  selector: 'app-hero',
  imports: [HeaderComponent, MagneticDirective, RevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly portfolio = inject(PortfolioService);
  private readonly scroll = inject(ScrollService);
  public readonly profile = this.portfolio.profile;

  public goTo(event: MouseEvent, fragment: string): void {
    event.preventDefault();
    this.scroll.scrollToFragment(fragment);
  }
}
