export interface Tutorial {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: number;
  difficulty: string;
  category: string;
  views: number;
  uploadDate: string;
}

export interface TutorialFiltersNew {
  difficulties: string[];
  popular: boolean;
  latest: boolean;
}

export interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  createdAt: string;
}

export interface TutorialResource {
  id: string;
  title: string;
  type: "pdf" | "code" | "asset";
  url: string;
  size: number;
}
