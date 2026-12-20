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

interface CharacterToken {
  readonly value: string;
  readonly index: number;
}

interface WordToken {
  readonly characters: readonly CharacterToken[];
}

@Component({
  selector: 'app-animated-text',
  templateUrl: './animated-text.component.html',
  styleUrl: './animated-text.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimatedTextComponent {
  public readonly text = input.required<string>();

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly progress = signal(0);

  private readonly characters = computed((): string[] => Array.from(this.text()));

  public readonly words = computed<readonly WordToken[]>((): readonly WordToken[] => {
    let index = 0;
    return this.text()
      .split(' ')
      .map((word): WordToken => {
        const characters = Array.from(word).map((value): CharacterToken => ({ value, index: index++ }));
        index += 1;
        return { characters };
      });
  });

  constructor() {
    afterNextRender((): void => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.progress.set(1);
        return;
      }

      let frame = 0;
      const update = (): void => {
        frame = 0;
        const rect = this.element.nativeElement.getBoundingClientRect();
        const viewport = window.innerHeight;
        const start = viewport * 0.9;
        const finishBottom = viewport * 0.75;
        const endTop = finishBottom - rect.height;
        const value = (start - rect.top) / Math.max(start - endTop, 1);
        this.progress.set(Math.min(1, Math.max(0, value)));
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

  public opacityFor(index: number): number {
    const total = Math.max(this.characters().length, 1);
    const start = index / total;
    const end = start + 1 / total;
    const local = (this.progress() - start) / (end - start);
    return 0.2 + 0.8 * Math.min(1, Math.max(0, local));
  }
}
