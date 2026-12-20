import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Moves the host slightly toward the pointer while the pointer is nearby, matching the reference portrait interaction. */
@Directive({
  selector: '[appMagnetic]',
})
export class MagneticDirective {
  public readonly padding = input(150, { alias: 'appMagneticPadding' });
  public readonly strength = input(3, { alias: 'appMagneticStrength' });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender((): void => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) {
        return;
      }

      const host = this.element.nativeElement;
      const target = (host.firstElementChild as HTMLElement | null) ?? host;
      let active = false;
      let frame = 0;

      target.style.willChange = 'transform';

      const onMove = (event: MouseEvent): void => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame((): void => {
          const rect = host.getBoundingClientRect();
          const padding = this.padding();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const distanceX = Math.abs(event.clientX - centerX) - rect.width / 2;
          const distanceY = Math.abs(event.clientY - centerY) - rect.height / 2;
          const inside =
            event.clientX > rect.left - padding &&
            event.clientX < rect.right + padding &&
            event.clientY > rect.top - padding &&
            event.clientY < rect.bottom + padding &&
            distanceX < padding &&
            distanceY < padding;

          if (inside) {
            active = true;
            const x = (event.clientX - centerX) / this.strength();
            const y = (event.clientY - centerY) / this.strength();
            target.style.transition = 'transform 0.3s ease-out';
            target.style.transform = `translate3d(${x}px, ${y}px, 0) perspective(900px) rotateY(${x / 28}deg) rotateX(${-y / 34}deg)`;
          } else if (active) {
            active = false;
            target.style.transition = 'transform 0.6s ease-in-out';
            target.style.transform = 'translate3d(0, 0, 0)';
          }
        });
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      this.destroyRef.onDestroy((): void => {
        window.removeEventListener('mousemove', onMove);
        cancelAnimationFrame(frame);
      });
    });
  }
}
