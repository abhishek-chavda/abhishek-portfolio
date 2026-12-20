import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { PortfolioService } from '@services/portfolio.service';
import { ProjectImage } from '@models/portfolio.models';

@Component({
  selector: 'app-marquee',
  templateUrl: './marquee.component.html',
  styleUrl: './marquee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MarqueeComponent {
  private readonly portfolio = inject(PortfolioService);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  public readonly offset = signal(0);
  public readonly rowOne = signal<readonly ProjectImage[]>(this.repeat(this.portfolio.marqueeRowOne()));
  public readonly rowTwo = signal<readonly ProjectImage[]>(this.repeat(this.portfolio.marqueeRowTwo()));

  constructor() {
    afterNextRender((): void => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      let frame = 0;
      const update = (): void => {
        frame = 0;
        const section = this.element.nativeElement;
        const top = section.getBoundingClientRect().top + window.scrollY;
        this.offset.set((window.scrollY - top + window.innerHeight) * 0.3);
      };
      const onScroll = (): void => {
        if (frame === 0) {
          frame = requestAnimationFrame(update);
        }
      };

      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      this.destroyRef.onDestroy((): void => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
      });
    });
  }

  private repeat(images: readonly ProjectImage[]): readonly ProjectImage[] {
    return [...images, ...images, ...images];
  }
}
