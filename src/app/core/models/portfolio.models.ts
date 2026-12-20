export interface NavItem {
  readonly label: string;
  readonly fragment: string;
}

export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly title: string;
  readonly location: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly linkedin: string;
  readonly linkedinLabel: string;
  readonly resume: string;
  readonly summary: string;
  readonly heroIntro: string;
}

export interface SkillGroup {
  readonly number: string;
  readonly name: string;
  readonly description: string;
  readonly skills: readonly string[];
}

export interface Experience {
  readonly number: string;
  readonly role: string;
  readonly company: string;
  readonly duration: string;
  readonly projects: readonly string[];
  readonly responsibilities: readonly string[];
}

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
}

export interface ProjectPortal {
  readonly title: string;
  readonly description: string;
  readonly contributions: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly number: string;
  readonly group: string;
  readonly category: string;
  readonly name: string;
  readonly summary: string;
  readonly description: string;
  readonly contributions: readonly string[];
  readonly technologies: readonly string[];
  readonly images: readonly [ProjectImage, ProjectImage, ProjectImage];
  readonly gallery: readonly ProjectImage[];
  readonly liveUrl?: string;
  readonly portals?: readonly ProjectPortal[];
  readonly aliases?: readonly string[];
}

export interface Education {
  readonly degree: string;
  readonly institution: string;
  readonly duration: string;
}

export interface Award {
  readonly title: string;
  readonly organization: string;
  readonly year: string;
}
