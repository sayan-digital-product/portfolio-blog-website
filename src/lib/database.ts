import { Article, UserRole } from '../types';

// Mock database - in a real app, this would be replaced with actual database operations
const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Building Modern Web Applications with Next.js 15',
    slug: 'building-modern-web-applications-nextjs-15',
    content: '<h2>Introduction</h2><p>Next.js 15 brings exciting new features...</p>',
    excerpt: 'Explore the latest features and best practices for building scalable web applications with Next.js 15.',
    category: 'Web Development',
    tags: ['Next.js', 'React', 'Web Development'],
    status: 'PUBLISHED',
    authorId: '1',
    author: {
      id: '1',
      email: 'admin@example.com',
      name: 'Admin User',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
      articles: [],
    },
    publishedAt: new Date('2025-06-10'),
    createdAt: new Date('2025-06-08'),
    updatedAt: new Date('2025-06-10'),
    readTime: '8 min read',
    image: '/api/placeholder/400/200',
  },
];

export class ArticleService {
  // Get all articles
  static async getArticles(filters?: {
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    authorId?: string;
    category?: string;
  }): Promise<Article[]> {
    let articles = [...mockArticles];

    if (filters?.status) {
      articles = articles.filter(article => article.status === filters.status);
    }

    if (filters?.authorId) {
      articles = articles.filter(article => article.authorId === filters.authorId);
    }

    if (filters?.category) {
      articles = articles.filter(article => article.category === filters.category);
    }

    return articles.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  // Get article by ID
  static async getArticleById(id: string): Promise<Article | null> {
    return mockArticles.find(article => article.id === id) || null;
  }

  // Get article by slug
  static async getArticleBySlug(slug: string): Promise<Article | null> {
    return mockArticles.find(article => article.slug === slug) || null;
  }

  // Create new article
  static async createArticle(articleData: Omit<Article, 'id' | 'createdAt' | 'updatedAt' | 'author'>): Promise<Article> {
    const now = new Date();
    const newArticle: Article = {
      id: Date.now().toString(),
      ...articleData,
      createdAt: now,
      updatedAt: now,
      author: {
        id: articleData.authorId,
        email: 'user@example.com',
        name: 'User',
        role: UserRole.AUTHOR,
        createdAt: now,
        updatedAt: now,
        articles: [],
      },
    };

    mockArticles.push(newArticle);
    return newArticle;
  }

  // Update article
  static async updateArticle(id: string, updates: Partial<Article>): Promise<Article | null> {
    const articleIndex = mockArticles.findIndex(article => article.id === id);
    
    if (articleIndex === -1) {
      return null;
    }

    const updatedArticle = {
      ...mockArticles[articleIndex],
      ...updates,
      updatedAt: new Date(),
    };

    mockArticles[articleIndex] = updatedArticle;
    return updatedArticle;
  }

  // Delete article
  static async deleteArticle(id: string): Promise<boolean> {
    const articleIndex = mockArticles.findIndex(article => article.id === id);
    
    if (articleIndex === -1) {
      return false;
    }

    mockArticles.splice(articleIndex, 1);
    return true;
  }

  // Generate slug from title
  static generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  // Calculate reading time
  static calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readTime} min read`;
  }

  // Extract excerpt from content
  static extractExcerpt(content: string, maxLength: number = 160): string {
    // Remove HTML tags and get plain text
    const plainText = content.replace(/<[^>]*>/g, '');
    
    if (plainText.length <= maxLength) {
      return plainText;
    }

    return plainText.substring(0, maxLength).trim() + '...';
  }
}

// API route helpers (for Next.js API routes)
export const articleAPI = {
  // POST /api/articles
  create: async (articleData: Omit<Article, 'id' | 'createdAt' | 'updatedAt' | 'author'>, userId: string) => {
    try {
      const slug = ArticleService.generateSlug(articleData.title);
      const readTime = ArticleService.calculateReadTime(articleData.content);
      const excerpt = articleData.excerpt || ArticleService.extractExcerpt(articleData.content);

      const article = await ArticleService.createArticle({
        ...articleData,
        slug,
        readTime,
        excerpt,
        authorId: userId,
      });

      return { success: true, data: article };
    } catch (err) {
      console.error('Failed to create article:', err);
      return { success: false, error: 'Failed to create article' };
    }
  },

  // PUT /api/articles/[id]
  update: async (id: string, updates: Partial<Article>) => {
    try {
      if (updates.title) {
        updates.slug = ArticleService.generateSlug(updates.title);
      }

      if (updates.content) {
        updates.readTime = ArticleService.calculateReadTime(updates.content);
        if (!updates.excerpt) {
          updates.excerpt = ArticleService.extractExcerpt(updates.content);
        }
      }

      const article = await ArticleService.updateArticle(id, updates);
      
      if (!article) {
        return { success: false, error: 'Article not found' };
      }

      return { success: true, data: article };
    } catch (err) {
      console.error('Failed to update article:', err);
      return { success: false, error: 'Failed to update article' };
    }
  },

  // DELETE /api/articles/[id]
  delete: async (id: string) => {
    try {
      const success = await ArticleService.deleteArticle(id);
      
      if (!success) {
        return { success: false, error: 'Article not found' };
      }

      return { success: true };
    } catch (err) {
      console.error('Failed to delete article:', err);
      return { success: false, error: 'Failed to delete article' };
    }
  },
};
