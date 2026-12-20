import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ScrollService } from '@services/scroll.service';
import { FooterComponent } from '@layout/footer/footer.component';
import { AboutComponent } from '@components/about/about.component';
import { ContactComponent } from '@components/contact/contact.component';
import { ExperienceComponent } from '@components/experience/experience.component';
import { HeroComponent } from '@components/hero/hero.component';
import { MarqueeComponent } from '@components/marquee/marquee.component';
import { ProjectsComponent } from '@components/projects/projects.component';
import { SkillsComponent } from '@components/skills/skills.component';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, MarqueeComponent, AboutComponent, SkillsComponent, ExperienceComponent, ProjectsComponent, ContactComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly scroll = inject(ScrollService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  private readonly sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'] as const;
  private fragmentTimer: ReturnType<typeof setInterval> | undefined;
  private fragmentObserver: MutationObserver | undefined;
  private stopFragmentWatch: (() => void) | undefined;

  constructor() {
    afterNextRender((): void => {
      this.route.fragment.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((fragment): void => {
        if (fragment) {
          this.scrollToFragmentWhenReady(fragment);
        }
      });

      const updateActiveSection = (): void => {
        const headerHeight = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 84;
        const marker = window.scrollY + headerHeight + window.innerHeight * 0.25;
        let current = 'home';

        for (const id of this.sections) {
          const element = document.getElementById(id);
          if (!element) {
            continue;
          }
          const top = element.getBoundingClientRect().top + window.scrollY;
          if (top <= marker) {
            current = id;
          }
        }

        const atBottom =
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        if (atBottom && document.getElementById('contact')) {
          current = 'contact';
        }

        if (this.scroll.activeSection() !== current) {
          this.scroll.setActiveSection(current);
        }
      };

      updateActiveSection();
      window.addEventListener('scroll', updateActiveSection, { passive: true });
      window.addEventListener('resize', updateActiveSection, { passive: true });

      const mutation = new MutationObserver(updateActiveSection);
      mutation.observe(document.body, { childList: true, subtree: true });

      this.destroyRef.onDestroy((): void => {
        window.removeEventListener('scroll', updateActiveSection);
        window.removeEventListener('resize', updateActiveSection);
        mutation.disconnect();
        this.clearFragmentWatch();
      });
    });
  }

  private scrollToFragmentWhenReady(fragment: string): void {
    this.clearFragmentWatch();

    const started = Date.now();
    let userInterrupted = false;

    const interrupt = (): void => {
      userInterrupted = true;
      this.clearFragmentWatch();
    };

    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchmove', interrupt, { passive: true });
    window.addEventListener('keydown', interrupt);

    this.stopFragmentWatch = (): void => {
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchmove', interrupt);
      window.removeEventListener('keydown', interrupt);
    };

    const align = (): void => {
      if (userInterrupted) {
        return;
      }

      const hash = window.location.hash.replace(/^#/, '');
      const hashMatches = hash === fragment || (fragment === 'home' && hash === '');
      if (!hashMatches) {
        this.clearFragmentWatch();
        return;
      }

      const target = document.getElementById(fragment);
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        this.scroll.setActiveSection(fragment);
      }

      if (Date.now() - started > 15000) {
        this.clearFragmentWatch();
      }
    };

    align();
    this.fragmentTimer = setInterval(align, 100);
    this.fragmentObserver = new MutationObserver(align);
    this.fragmentObserver.observe(document.body, { childList: true, subtree: true });
  }

  private clearFragmentWatch(): void {
    if (this.fragmentTimer) {
      clearInterval(this.fragmentTimer);
      this.fragmentTimer = undefined;
    }
    this.fragmentObserver?.disconnect();
    this.fragmentObserver = undefined;
    this.stopFragmentWatch?.();
    this.stopFragmentWatch = undefined;
  }
}
