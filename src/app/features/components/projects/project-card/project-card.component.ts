import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, ProjectImage } from '@models/portfolio.models';
import { imageSrcset } from '@data/image-srcset';
@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCardComponent {
  public readonly project = input.required<Project>();
  public readonly index = input.required<number>();
  public readonly total = input.required<number>();
  protected readonly imageSrcset = imageSrcset;

  protected readonly cardImages = computed((): readonly ProjectImage[] => {
    const images = this.project().images;
    const feature = images[2] ?? images[1];
    return feature && feature.src !== images[0]?.src ? [images[0], feature] : images.slice(0, 2);
  });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly progress = signal(0);

  private readonly targetScale = computed((): number => 1 - (this.total() - 1 - this.index()) * 0.03);
  public readonly scale = computed((): number => 1 + (this.targetScale() - 1) * this.progress());

  constructor() {
    afterNextRender((): void => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      let frame = 0;
      const update = (): void => {
        frame = 0;
        // Sticky elements report their pinned position, so derive the normal-flow
        // position from the project list and this card's place in it.
        // This matches the reference range from the card's start at the viewport top
        // until the card's end reaches the viewport top.
        const host = this.element.nativeElement;
        const list = host.parentElement;
        if (!list) return;
        const distance = host.offsetHeight || 1;
        const listTop = list.getBoundingClientRect().top + window.scrollY;
        const flowTop = listTop + this.index() * distance;
        const value = (window.scrollY - flowTop) / distance;
        this.progress.set(Math.min(1, Math.max(0, value)));
      };
      const onScroll = (): void => {
        if (frame === 0) frame = requestAnimationFrame(update);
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
}
