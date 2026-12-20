import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { Object3dComponent } from '@shared-components/object-3d/object-3d.component';
import { RevealDirective } from '@directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [Object3dComponent, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly portfolio = inject(PortfolioService);
  public readonly profile = this.portfolio.profile;
  public readonly copied = signal(false);
  private resetTimer: ReturnType<typeof setTimeout> | undefined;

  public async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile().email);
      this.copied.set(true);
      clearTimeout(this.resetTimer);
      this.resetTimer = setTimeout((): void => this.copied.set(false), 2200);
    } catch {
      window.location.href = `mailto:${this.profile().email}`;
    }
  }
}
