import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly portfolio = inject(PortfolioService);
  public readonly profile = this.portfolio.profile;
  public readonly year = new Date().getFullYear();
}
