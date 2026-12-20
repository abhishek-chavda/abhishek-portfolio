import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[style.--reveal-delay]': 'delay() + "s"',
    '[style.--reveal-x]': 'x() + "px"',
    '[style.--reveal-y]': 'y() + "px"',
  },
})
export class RevealDirective {
  public readonly delay = input(0, { alias: 'appRevealDelay' });
  public readonly x = input(0, { alias: 'appRevealX' });
  public readonly y = input(30, { alias: 'appRevealY' });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender((): void => {
      const node = this.element.nativeElement;
      if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        node.classList.add('is-visible');
        return;
      }

      const observer = new IntersectionObserver(
        (entries): void => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.add('is-visible');
              observer.unobserve(node);
            }
          }
        },
        { rootMargin: '50px 0px 0px 0px', threshold: 0 },
      );

      observer.observe(node);
      this.destroyRef.onDestroy((): void => observer.disconnect());
    });
  }
}
