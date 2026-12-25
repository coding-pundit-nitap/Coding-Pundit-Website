export interface LeaderLink {
  label: string;
  url: string;
}

export interface Leader {
  name: string;
  department?: string;
  photoUrl?: string;
  links?: LeaderLink[];
}
