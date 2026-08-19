export interface SectionMeta {
  id: number;
  chapter: string;
  shortTitle: string;
  fullTitle: string;
  durationMinutes: number;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  keyOutcome: string;
  image?: string;
}

export interface ConceptCardData {
  number: string;
  title: string;
  description: string;
  highlight?: string;
  iconName?: string;
}
