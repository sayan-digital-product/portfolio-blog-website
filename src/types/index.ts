// User role types
export enum UserRole {
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  AUTHOR = 'AUTHOR',
  VIEWER = 'VIEWER'
}

// Article types
export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  authorId: string;
  author: User;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  readTime: string;
  image?: string;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  articles: Article[];
}

// Editor permissions
export const ROLE_PERMISSIONS = {
  [UserRole.ADMIN]: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canPublish: true,
    canManageUsers: true,
    canAccessEditor: true,
  },
  [UserRole.EDITOR]: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canPublish: true,
    canManageUsers: false,
    canAccessEditor: true,
  },
  [UserRole.AUTHOR]: {
    canCreate: true,
    canEdit: true, // only own articles
    canDelete: false,
    canPublish: false,
    canManageUsers: false,
    canAccessEditor: true,
  },
  [UserRole.VIEWER]: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canPublish: false,
    canManageUsers: false,
    canAccessEditor: false,
  },
} as const;
