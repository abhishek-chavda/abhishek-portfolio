import { Injectable, signal } from '@angular/core';
import {
  ABOUT_TEXT,
  AWARDS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '@data/portfolio.data';
import { Project } from '@models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  public readonly profile = signal(PROFILE).asReadonly();
  public readonly navItems = signal(NAV_ITEMS).asReadonly();
  public readonly aboutText = signal(ABOUT_TEXT).asReadonly();
  public readonly skillGroups = signal(SKILL_GROUPS).asReadonly();
  public readonly experience = signal(EXPERIENCE).asReadonly();
  public readonly projects = signal(PROJECTS).asReadonly();
  public readonly marqueeRowOne = signal(MARQUEE_ROW_ONE).asReadonly();
  public readonly marqueeRowTwo = signal(MARQUEE_ROW_TWO).asReadonly();
  public readonly education = signal(EDUCATION).asReadonly();
  public readonly awards = signal(AWARDS).asReadonly();
  public readonly languages = signal(LANGUAGES).asReadonly();

  public findProject(slug: string | null): Project | undefined {
    if (!slug) {
      return undefined;
    }
    return this.projects().find(
      (project): boolean => project.slug === slug || !!project.aliases?.includes(slug),
    );
  }
}
