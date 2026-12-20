import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ScrollService } from '@services/scroll.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  public readonly scroll = inject(ScrollService);
  public readonly showBackToTop = signal(false);

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender((): void => {
      const update = (): void => {
        this.showBackToTop.set(window.scrollY > 280);
      };

      update();
      window.addEventListener('scroll', update, { passive: true });
      this.destroyRef.onDestroy((): void => {
        window.removeEventListener('scroll', update);
      });
    });
  }
}
