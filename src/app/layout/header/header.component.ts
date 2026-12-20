import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  HostListener,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { PortfolioService } from '@services/portfolio.service';
import { ScrollService } from '@services/scroll.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  public readonly trackActive = input(true);

  private readonly portfolio = inject(PortfolioService);
  private readonly scroll = inject(ScrollService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  public readonly navItems = this.portfolio.navItems;
  public readonly activeSection = this.scroll.activeSection;
  public readonly menuOpen = signal(false);
  public readonly isHomeActive = computed((): boolean => {
    const section = this.activeSection();
    return section === '' || section === 'home';
  });

  constructor() {
    this.destroyRef.onDestroy((): void => {
      this.document.body.classList.remove('menu-open');
    });

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((): void => this.closeMenu());
  }

  public toggleMenu(): void {
    this.menuOpen.update((open): boolean => !open);
    this.syncScrollLock();
  }

  public closeMenu(): void {
    if (!this.menuOpen()) {
      return;
    }
    this.menuOpen.set(false);
    this.syncScrollLock();
  }

  public onHome(event: MouseEvent): void {
    this.closeMenu();
    if (this.isModifiedClick(event) || this.router.url.split('#')[0].split('?')[0] !== '/') {
      return;
    }
    event.preventDefault();
    this.scroll.scrollToTop();
    this.scroll.setActiveSection('home');
    history.replaceState(history.state, '', '/');
  }

  public onNavigate(event: MouseEvent, fragment: string): void {
    this.closeMenu();
    if (!this.trackActive() || this.isModifiedClick(event)) {
      return;
    }
    event.preventDefault();
    this.scroll.scrollToFragment(fragment);
    history.replaceState(history.state, '', `/#${fragment}`);
  }

  @HostListener('document:keydown.escape')
  public onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:resize')
  public onResize(): void {
    if ((this.document.defaultView?.innerWidth ?? 0) >= 768) {
      this.closeMenu();
    }
  }

  private isModifiedClick(event: MouseEvent): boolean {
    return event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0;
  }

  private syncScrollLock(): void {
    this.document.body.classList.toggle('menu-open', this.menuOpen());
  }
}
