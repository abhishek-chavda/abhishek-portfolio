import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  afterNextRender,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import Swiper from 'swiper';
import { A11y, Keyboard, Navigation, Thumbs } from 'swiper/modules';
import type { ProjectImage } from '@models/portfolio.models';
import 'swiper/css';
import { thumbnailSrc } from '@data/image-srcset';

@Component({
  selector: 'app-image-lightbox',
  templateUrl: './image-lightbox.component.html',
  styleUrl: './image-lightbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'dialog',
    'aria-modal': 'true',
    'aria-label': 'Project image gallery',
    tabindex: '-1',
  },
})
export class ImageLightboxComponent {
  public readonly images = input.required<readonly ProjectImage[]>();
  public readonly startIndex = input(0);
  public readonly closed = output<void>();

  public readonly activeIndex = signal(0);
  protected readonly thumbnailSrc = thumbnailSrc;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly mainElement = viewChild.required<ElementRef<HTMLElement>>('mainSwiper');
  private readonly thumbsElement = viewChild.required<ElementRef<HTMLElement>>('thumbsSwiper');
  private readonly previousElement = viewChild.required<ElementRef<HTMLElement>>('previousButton');
  private readonly nextElement = viewChild.required<ElementRef<HTMLElement>>('nextButton');
  private readonly closeElement = viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  private mainSwiper?: Swiper;
  private thumbsSwiper?: Swiper;
  private previousFocus: HTMLElement | null = null;
  private previousOverflow = '';

  constructor() {
    afterNextRender((): void => {
      this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      this.createSwipers();
      this.closeElement().nativeElement.focus();

      const update = (): void => {
        this.mainSwiper?.update();
        this.thumbsSwiper?.update();
      };
      window.addEventListener('resize', update);
      window.visualViewport?.addEventListener('resize', update);

      this.destroyRef.onDestroy((): void => {
        window.removeEventListener('resize', update);
        window.visualViewport?.removeEventListener('resize', update);
        this.mainSwiper?.destroy(true, true);
        this.thumbsSwiper?.destroy(true, true);
        document.body.style.overflow = this.previousOverflow;
        this.previousFocus?.focus();
      });
    });
  }

  @HostListener('keydown', ['$event'])
  public onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closed.emit();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
    ).filter((element): boolean => element.offsetParent !== null || element === document.activeElement);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  public close(): void {
    this.closed.emit();
  }

  public onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  private createSwipers(): void {
    const images = this.images();
    const start = Math.min(Math.max(this.startIndex(), 0), Math.max(images.length - 1, 0));
    const multiple = images.length > 1;
    this.activeIndex.set(start);

    this.thumbsSwiper = new Swiper(this.thumbsElement().nativeElement, {
      modules: [A11y],
      slidesPerView: 'auto',
      spaceBetween: 10,
      watchSlidesProgress: true,
      slideToClickedSlide: true,
      centerInsufficientSlides: true,
      observer: true,
      observeParents: true,
      resizeObserver: true,
      initialSlide: start,
      a11y: { enabled: true },
    });

    this.mainSwiper = new Swiper(this.mainElement().nativeElement, {
      modules: [Navigation, Keyboard, Thumbs, A11y],
      slidesPerView: 1,
      spaceBetween: 24,
      initialSlide: start,
      loop: multiple,
      speed: 450,
      grabCursor: multiple,
      observer: true,
      observeParents: true,
      resizeObserver: true,
      keyboard: {
        enabled: true,
        onlyInViewport: false,
      },
      navigation: {
        prevEl: this.previousElement().nativeElement,
        nextEl: this.nextElement().nativeElement,
      },
      thumbs: {
        swiper: this.thumbsSwiper,
      },
      a11y: {
        enabled: true,
        prevSlideMessage: 'Previous image',
        nextSlideMessage: 'Next image',
      },
      on: {
        slideChange: (swiper): void => {
          this.activeIndex.set(swiper.realIndex);
        },
      },
    });
  }
}
