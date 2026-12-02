export type ArtworkType = 'editorial' | 'cotai' | 'moderna' | 'houz';

export interface Project {
  id: number;
  name: string;
  kind: string;
  year: string;
  label: string;
  title: string;
  details: string;
  deliverables: string[];
  artwork: ArtworkType;
  externalUrl: string;
}
