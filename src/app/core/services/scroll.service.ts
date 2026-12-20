import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly active = signal('');

  public readonly activeSection = this.active.asReadonly();

  public setActiveSection(fragment: string): void {
    this.active.set(fragment);
  }

  public scrollToFragment(fragment: string): void {
    const target = this.document.getElementById(fragment);
    if (!target) {
      return;
    }
    const reduceMotion = this.prefersReducedMotion();
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    this.setActiveSection(fragment);
  }

  public scrollToTop(): void {
    const reduceMotion = this.prefersReducedMotion();
    this.document.defaultView?.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  private prefersReducedMotion(): boolean {
    return this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
  }
}
