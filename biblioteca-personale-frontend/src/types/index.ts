export type ReadStatus = 'TO_READ' | 'READ';

export interface Book {
  id: string;
  title: string;
  author: string;
  publishedDate?: string;
  readStatus: ReadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BookCreateRequest {
  title: string;
  author: string;
  publishedDate?: string;
  readStatus?: ReadStatus;
}

export interface PageMetadata {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface BookPage {
  content: Book[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}
