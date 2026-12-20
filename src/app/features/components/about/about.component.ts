import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { ScrollService } from '@services/scroll.service';
import { AnimatedTextComponent } from '@shared-components/animated-text/animated-text.component';
import { Object3dComponent } from '@shared-components/object-3d/object-3d.component';
import { RevealDirective } from '@directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [AnimatedTextComponent, Object3dComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  private readonly portfolio = inject(PortfolioService);
  private readonly scroll = inject(ScrollService);

  public readonly aboutText = this.portfolio.aboutText;
  public readonly profile = this.portfolio.profile;

  public goToContact(event: MouseEvent): void {
    event.preventDefault();
    this.scroll.scrollToFragment('contact');
  }
}
