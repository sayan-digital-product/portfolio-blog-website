import { UserRole, ROLE_PERMISSIONS } from '../types';

// Mock user data - in a real app, this would come from your database/auth system
const mockUser = {
  id: '1',
  email: 'admin@example.com',
  name: 'Admin User',
  role: UserRole.ADMIN,
  avatar: '/avatar-placeholder.jpg',
  createdAt: new Date(),
  updatedAt: new Date(),
  articles: [],
};

// Simulated authentication hook
export function useAuth() {
  // In a real app, this would use NextAuth, Clerk, or your preferred auth solution
  const user = mockUser; // This would come from your auth context/provider
  const isAuthenticated = !!user;

  return {
    user,
    isAuthenticated,
    isLoading: false,
  };
}

// Permission checker
export function hasPermission(userRole: UserRole, permission: keyof typeof ROLE_PERMISSIONS[UserRole]) {
  return ROLE_PERMISSIONS[userRole][permission];
}

// Route protection helper
export function canAccessEditor(userRole: UserRole): boolean {
  return hasPermission(userRole, 'canAccessEditor');
}

// Article permission helpers
export function canEditArticle(userRole: UserRole, articleAuthorId: string, currentUserId: string): boolean {
  if (userRole === UserRole.ADMIN || userRole === UserRole.EDITOR) {
    return true;
  }
  if (userRole === UserRole.AUTHOR) {
    return articleAuthorId === currentUserId;
  }
  return false;
}

export function canPublishArticle(userRole: UserRole): boolean {
  return hasPermission(userRole, 'canPublish');
}

export function canDeleteArticle(userRole: UserRole): boolean {
  if (userRole === UserRole.ADMIN || userRole === UserRole.EDITOR) {
    return true;
  }
  return false;
}
