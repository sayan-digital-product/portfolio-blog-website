import { 
  StarIcon,
  CalendarIcon,
  BookOpenIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const books = [
  {
    id: 1,
    title: 'Modern Web Development Patterns',
    subtitle: 'Building Scalable Applications with React and Next.js',
    description: 'A comprehensive guide to modern web development patterns, covering React, Next.js, TypeScript, and best practices for building scalable applications.',
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.8,
    reviews: 124,
    pages: 320,
    publishDate: '2025-06-01',
    status: 'available',
    cover: '/api/placeholder/300/400',
    formats: ['PDF', 'EPUB', 'Paperback'],
    tags: ['React', 'Next.js', 'TypeScript', 'Web Development'],
  },
  {
    id: 2,
    title: 'TypeScript Mastery',
    subtitle: 'From Beginner to Advanced',
    description: 'Master TypeScript from the ground up with practical examples, advanced patterns, and real-world applications.',
    price: 34.99,
    originalPrice: null,
    rating: 4.9,
    reviews: 89,
    pages: 280,
    publishDate: '2025-04-15',
    status: 'available',
    cover: '/api/placeholder/300/400',
    formats: ['PDF', 'EPUB'],
    tags: ['TypeScript', 'JavaScript', 'Programming'],
  },
  {
    id: 3,
    title: 'Full-Stack Development Guide',
    subtitle: 'Building Complete Web Applications',
    description: 'Learn to build complete web applications from frontend to backend, covering databases, APIs, authentication, and deployment.',
    price: 44.99,
    originalPrice: null,
    rating: 4.7,
    reviews: 156,
    pages: 420,
    publishDate: '2025-02-20',
    status: 'available',
    cover: '/api/placeholder/300/400',
    formats: ['PDF', 'EPUB', 'Paperback'],
    tags: ['Full-Stack', 'Node.js', 'Database', 'API'],
  },
  {
    id: 4,
    title: 'CSS Architecture & Design Systems',
    subtitle: 'Coming Soon',
    description: 'A deep dive into CSS architecture, design systems, and maintainable styling practices for large-scale applications.',
    price: 36.99,
    originalPrice: null,
    rating: null,
    reviews: null,
    pages: 290,
    publishDate: '2025-08-15',
    status: 'preorder',
    cover: '/api/placeholder/300/400',
    formats: ['PDF', 'EPUB', 'Paperback'],
    tags: ['CSS', 'Design Systems', 'Architecture'],
  },
];

const renderStars = (rating: number | null) => {
  if (!rating) return null;
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      i <= rating ? (
        <StarIconSolid key={i} className="h-5 w-5 text-yellow-400" />
      ) : (
        <StarIcon key={i} className="h-5 w-5 text-gray-400" />
      )
    );
  }
  return stars;
};

export default function BooksPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Books & Publications
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive guides and resources to accelerate your development journey
          </p>
        </div>

        {/* Featured Book */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                    New Release
                  </span>
                  <span className="text-purple-100">
                    {books[0].status === 'available' ? 'Available Now' : 'Pre-order'}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  {books[0].title}
                </h2>
                <p className="text-purple-100 text-lg mb-4">
                  {books[0].subtitle}
                </p>
                <p className="text-purple-100 mb-6">
                  {books[0].description}
                </p>
                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center space-x-1">
                    {renderStars(books[0].rating)}
                    <span className="text-purple-100 ml-2">
                      ({books[0].reviews} reviews)
                    </span>
                  </div>
                  <div className="text-purple-100">
                    {books[0].pages} pages
                  </div>
                </div>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-3xl font-bold">${books[0].price}</span>
                  {books[0].originalPrice && (
                    <span className="text-purple-200 line-through text-xl">
                      ${books[0].originalPrice}
                    </span>
                  )}
                </div>
                <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center">
                  <ShoppingCartIcon className="h-5 w-5 mr-2" />
                  {books[0].status === 'available' ? 'Buy Now' : 'Pre-order'}
                </button>
              </div>
              <div className="relative">
                <div className="aspect-[3/4] bg-white/10 rounded-lg flex items-center justify-center">
                  <BookOpenIcon className="h-24 w-24 text-white/60" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.slice(1).map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-gray-200"
            >
              <div className="aspect-[3/4] bg-gray-200 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-500 opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpenIcon className="h-16 w-16 text-gray-500" />
                </div>
                {book.status === 'preorder' && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Pre-order
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {book.title}
                </h3>
                <p className="text-gray-700 text-sm mb-3 font-medium">
                  {book.subtitle}
                </p>
                
                {book.rating && (
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center">
                      {renderStars(book.rating)}
                    </div>
                    <span className="text-sm text-gray-700 font-medium">
                      ({book.reviews} reviews)
                    </span>
                  </div>
                )}
                
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {book.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {book.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-xs font-medium border border-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                      ${book.price}
                    </span>
                    {book.originalPrice && (
                      <span className="text-gray-600 line-through font-medium">
                        ${book.originalPrice}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-700 font-medium">
                    {book.pages} pages
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-gray-700 font-medium">
                    Available formats:
                  </div>
                  <div className="flex space-x-1">
                    {book.formats.map((format) => (
                      <span key={format} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium border border-blue-200">
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center">
                  <ShoppingCartIcon className="h-5 w-5 mr-2" />
                  {book.status === 'available' ? 'Buy Now' : 'Pre-order'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* About Section */}
        <div className="mt-16">
          <div className="bg-gray-100 rounded-2xl p-8 border border-gray-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Why Choose My Books?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
                  <BookOpenIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Practical Examples</h4>
                <p className="text-gray-700">
                  Real-world examples and hands-on projects to solidify your learning
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-200">
                  <StarIcon className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Up-to-date Content</h4>
                <p className="text-gray-700">
                  Latest techniques and best practices in modern web development
                </p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-200">
                  <CalendarIcon className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Lifetime Updates</h4>
                <p className="text-gray-700">
                  Free updates as technologies evolve and new features are released
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}