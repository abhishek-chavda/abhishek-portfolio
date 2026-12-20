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
import { imageSrcset } from '@data/image-srcset';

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

  public readonly rowOne = signal<readonly ProjectImage[]>(this.repeat(this.portfolio.marqueeRowOne()));
  public readonly rowTwo = signal<readonly ProjectImage[]>(this.repeat(this.portfolio.marqueeRowTwo()));
  protected readonly imageSrcset = imageSrcset;

  constructor() {
    afterNextRender((): void => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const rows = Array.from(
        this.element.nativeElement.querySelectorAll<HTMLElement>('.marquee__row'),
      );
      const speed = 0.42;
      const smoothing = 0.2;
      let target = 0;
      let current = 0;
      let frame = 0;
      let lastTime = 0;
      let initialized = false;

      const readTarget = (): number => {
        const top = this.element.nativeElement.getBoundingClientRect().top + window.scrollY;
        return (window.scrollY - top + window.innerHeight) * speed;
      };

      const wrap = (row: HTMLElement, position: number): number => {
        const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
        const period = (row.scrollWidth + gap) / 3;
        if (period <= 0) {
          return position;
        }
        const wrapped = ((position % period) + period) % period;
        return wrapped - period;
      };

      const apply = (offset: number): void => {
        if (rows[0]) {
          rows[0].style.transform = `translate3d(${wrap(rows[0], offset - 200)}px, 0, 0)`;
        }
        if (rows[1]) {
          rows[1].style.transform = `translate3d(${wrap(rows[1], -(offset - 200))}px, 0, 0)`;
        }
      };

      const animate = (time: number): void => {
        const elapsed = lastTime === 0 ? 16.67 : Math.min(time - lastTime, 64);
        lastTime = time;
        const blend = 1 - Math.pow(1 - smoothing, elapsed / 16.67);
        current += (target - current) * blend;

        if (Math.abs(target - current) < 0.05) {
          current = target;
          apply(current);
          frame = 0;
          lastTime = 0;
          return;
        }

        apply(current);
        frame = requestAnimationFrame(animate);
      };

      const onScroll = (): void => {
        target = readTarget();
        if (!initialized) {
          current = target;
          initialized = true;
          apply(current);
          return;
        }
        if (frame === 0) {
          frame = requestAnimationFrame(animate);
        }
      };

      onScroll();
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
