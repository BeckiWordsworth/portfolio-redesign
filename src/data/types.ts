export interface TimelineItem {
  date: string;
  role: string;
  desc: string;
}

export interface Project {
  id: string;
  imgPlaceholder: string;
  image?: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface Talk {
  year: string;
  title: string;
  venue: string;
  image?: string;
}

export interface Article {
  title: string;
  desc: string;
  date?: string;
  mediumUrl: string;
  image?: string;
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
}
