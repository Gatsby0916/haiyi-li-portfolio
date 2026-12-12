export interface Publication {
  id: string;
  title: string;
  authors: string[];
  citationCount?: number;
  venue: string;
  status: 'Preprint' | 'Published' | 'Under Review' | 'Submitted' | 'Conditionally Accepted' | 'Accepted';
  year: string;
  description: string;
  tags: string[];
  image?: string;
  imageFit?: 'contain' | 'cover';
  imageMaxHeight?: number;
  showArxiv?: boolean;
  links?: {
    doi?: string;
    pdf?: string;
    code?: string;
    project?: string;
    arxiv?: string;
  };
}

export interface Experience {
  id: string;
  role: string;
  institution: string;
  location: string;
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  ranking?: string;
  courses: string[];
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description?: string;
  selectivity?: string;
}

export type NewsType = 'paper' | 'admission' | 'award' | 'talk' | 'research';

export interface NewsItem {
  id: string;
  date: string; // YYYY-MM
  type: NewsType;
  title: string;
  url?: string;
  place?: string;
  highlight?: boolean;
}
