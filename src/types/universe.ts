export type RouteId =
  | 'universe'
  | 'story'
  | 'letters'
  | 'letters-addy'
  | 'diary'
  | 'dhruv-diary'
  | 'memories';

export type MoodOption = 'Dreamy' | 'Missing you' | 'Grateful' | 'Soft';

export type LetterStatus = 'draft' | 'scheduled' | 'unlocked';

export interface LetterItem {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  teaser: string;
  status: LetterStatus;
  author: string;
  recipient?: 'Dhruv' | 'Addy';
  writtenDateLabel: string;
  unlockDate: string;
  unlockTime: string;
  unlockAtMs: number;
  sealIcon: 'favorite' | 'star' | 'mail' | 'auto_awesome';
  deleteApprovals?: ('Dhruv' | 'Addy')[];
  createdAtMs: number;
  updatedAtMs: number;
}

export type DiaryStatus = 'draft' | 'scheduled' | 'shared';

export interface DiaryEntryItem {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  mood: MoodOption;
  status: DiaryStatus;
  author?: 'Addy' | 'Dhruv';
  dateLabel: string;
  fullDateLabel: string;
  revealDate: string;
  revealTime: string;
  statusLabel: string;
  deleteApprovals?: ('Dhruv' | 'Addy')[];
  createdAtMs: number;
  updatedAtMs: number;
}

export type MemoryCategory = 'know' | 'memories' | 'remind' | 'jokes' | 'thoughts';

export interface MemoryPinItem {
  id: string;
  ownerId: string;
  category: MemoryCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  fullNote: string;
  dateLabel: string;
  kind: 'polaroid' | 'note';
  imageUrl: string;
  imageAlt: string;
  tapeColor: 'blush' | 'lavender' | 'gold';
  tilt: 'left' | 'right';
  pinnedBy: string;
  deleteApprovals?: ('Dhruv' | 'Addy')[];
  createdAtMs: number;
  updatedAtMs: number;
}

export interface StoryChapter {
  number: number;
  badge: string;
  kicker: string;
  title: string;
  summary: string;
  fullMemory: string;
  icon: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
  finale?: boolean;
  badgeTone: 'primary' | 'secondary' | 'tertiary';
}
