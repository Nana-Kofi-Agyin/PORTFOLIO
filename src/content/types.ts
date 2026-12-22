export interface HeroCopy {
  name: string;
  roleLine: string;
  subline: string;
  sublineOptions: readonly [string, string];
  location: string;
  availabilityLine: string;
}

export interface AboutCopy {
  heading: string;
  kicker: string;
  text: string;
  options: readonly [string, string];
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectDecision {
  decision: string;
  tradeoff: string;
}

export interface ProjectCaseStudy {
  problem: string;
  myRole: string;
  stackAndWhy: string;
  keyDecisions: readonly [ProjectDecision, ProjectDecision, ProjectDecision];
  result: string;
  whatIdImprove: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  oneLineOutcome: string;
  summary: string;
  stack: readonly string[];
  role: string;
  timeline: string;
  links: {
    live: string;
    code: string;
  };
  screenshots: readonly ProjectImage[];
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  location: string;
  dates: string;
  points: readonly string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  dates: string;
}

export interface StackGroup {
  group: string;
  items: readonly string[];
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  issued: string;
  validUntil: string;
  credentialUrl?: string;
}

export interface ContactCopy {
  kicker: string;
  heading: string;
  lead: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  replyTime: string;
}

export interface FormMicrocopy {
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  submitLabel: string;
  submittingLabel: string;
  resetLabel: string;
  successTitle: string;
  successBody: string;
  errors: {
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
    messageTooShort: string;
    server: string;
    network: string;
  };
}

export interface ButtonLabels {
  viewWork: string;
  downloadCv: string;
  emailMe: string;
  caseStudy: string;
  live: string;
  code: string;
  copyEmail: string;
  copiedEmail: string;
  printCv: string;
  backHome: string;
  backToWork: string;
}

export interface NotFoundCopy {
  kicker: string;
  heading: string;
  body: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface SiteContent {
  siteUrl: string;
  cvPath: string;
  hero: HeroCopy;
  about: AboutCopy;
  experience: readonly ExperienceEntry[];
  education: readonly EducationEntry[];
  stack: readonly StackGroup[];
  certifications: readonly CertificationEntry[];
  contact: ContactCopy;
  footer: {
    copyrightName: string;
  };
  buttons: ButtonLabels;
  form: FormMicrocopy;
  notFound: NotFoundCopy;
}
