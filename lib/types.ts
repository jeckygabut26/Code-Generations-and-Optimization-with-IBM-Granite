import type { Timestamp } from 'firebase/firestore';

export type ContentCategory = 'Article' | 'Song' | 'Design';

export interface Content {
  id: string;
  userId: string;
  title: string;
  body: string;
  category: ContentCategory;
  fileUrl?: string;
  fileName?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
