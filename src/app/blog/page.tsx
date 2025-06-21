import Link from 'next/link';
import { CalendarIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';

// Mock data - in a real app, this would come from a CMS or database
const blogPosts = [
  {
    id: 1,
    title: 'Building Modern Web Applications with Next.js 15',
    excerpt: 'Explore the latest features and best practices for building scalable web applications with Next.js 15.',
    date: '2025-06-10',
    readTime: '8 min read',
    category: 'Web Development',
    image: '/api/placeholder/400/200',
    slug: 'building-modern-web-applications-nextjs-15',
  },
  {
    id: 2,
    title: 'The Future of TypeScript: What to Expect',
    excerpt: 'A deep dive into upcoming TypeScript features and how they will impact modern development.',
    date: '2025-06-05',
    readTime: '12 min read',
    category: 'TypeScript',
    image: '/api/placeholder/400/200',
    slug: 'future-of-typescript-what-to-expect',
  },
  {
    id: 3,
    title: 'Mastering React Server Components',
    excerpt: 'Learn how to leverage React Server Components for better performance and user experience.',
    date: '2025-05-28',
    readTime: '15 min read',
    category: 'React',
    image: '/api/placeholder/400/200',
    slug: 'mastering-react-server-components',
  },
  {
    id: 4,
    title: 'CSS Grid vs Flexbox: When to Use Which',
    excerpt: 'A comprehensive guide to choosing the right layout method for your projects.',
    date: '2025-05-20',
    readTime: '10 min read',
    category: 'CSS',
    image: '/api/placeholder/400/200',
    slug: 'css-grid-vs-flexbox-when-to-use-which',
  },
];

const categories = ['All', 'Web Development', 'TypeScript', 'React', 'CSS', 'JavaScript'];

export default function BlogPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Blog & Articles
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Insights, tutorials, and thoughts on web development, technology, and more
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-200 text-gray-800 hover:bg-blue-600 hover:text-white transition-colors border border-gray-300"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </span>
                <span className="text-blue-100">
                  {blogPosts[0].category}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {blogPosts[0].title}
              </h2>
              <p className="text-blue-100 mb-6 text-lg">
                {blogPosts[0].excerpt}
              </p>
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5 text-blue-200" />
                  <span className="text-blue-100">
                    {new Date(blogPosts[0].date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <ClockIcon className="h-5 w-5 text-blue-200" />
                  <span className="text-blue-100">{blogPosts[0].readTime}</span>
                </div>
              </div>
              <Link
                href={`/blog/${blogPosts[0].slug}`}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                Read Article
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="h-48 bg-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Image placeholder</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <TagIcon className="h-4 w-4 text-gray-600" />
                  <span className="text-sm text-gray-700 font-medium">{post.category}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-700 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white font-medium px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Load More Articles
          </button>
        </div>
      </div>
    </div>
  );
}
