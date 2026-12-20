import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Project } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';
import { RevealDirective } from '@directives/reveal.directive';
import { ImageLightboxComponent } from '@shared-components/image-lightbox/image-lightbox.component';
import { imageSrcset } from '@data/image-srcset';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, HeaderComponent, FooterComponent, RevealDirective, ImageLightboxComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly portfolio = inject(PortfolioService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((params): string | null => params.get('slug'))), {
    initialValue: this.route.snapshot.paramMap.get('slug'),
  });

  public readonly project = computed((): Project | undefined => this.portfolio.findProject(this.slug()));

  private readonly index = computed((): number => this.portfolio.projects().findIndex((item): boolean => item.slug === this.slug()));

  public readonly previous = computed((): Project | undefined => {
    const index = this.index();
    return index > 0 ? this.portfolio.projects()[index - 1] : undefined;
  });

  public readonly lightboxIndex = signal<number | null>(null);
  protected readonly imageSrcset = imageSrcset;

  public openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  public closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  public readonly next = computed((): Project | undefined => {
    const index = this.index();
    const projects = this.portfolio.projects();
    return index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined;
  });

  constructor() {
    effect((): void => {
      const project = this.project();
      if (!project) return;
      this.title.setTitle(`${project.name} | ${project.category} | Abhishek Chavda`);
      this.meta.updateTag({ name: 'description', content: project.summary });
      window.scrollTo({ top: 0 });
      this.lightboxIndex.set(null);
    });
  }
}
