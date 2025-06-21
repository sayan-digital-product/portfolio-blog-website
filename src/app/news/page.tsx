import Link from 'next/link';
import { CalendarIcon, MegaphoneIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const newsItems = [
  {
    id: 1,
    type: 'announcement',
    title: 'New Book Release: "Modern Web Development Patterns"',
    description: 'I\'m excited to announce my latest book on modern web development patterns and best practices.',
    date: '2025-06-14',
    priority: 'high',
    link: '/books/modern-web-development-patterns',
    external: false,
  },
  {
    id: 2,
    type: 'achievement',
    title: 'Speaking at TechConf 2025',
    description: 'I\'ll be presenting "The Future of Frontend Development" at TechConf 2025 in San Francisco.',
    date: '2025-06-10',
    priority: 'medium',
    link: 'https://techconf2025.com',
    external: true,
  },
  {
    id: 3,
    type: 'project',
    title: 'Open Source Project: DevTools Pro',
    description: 'Launched a new open-source developer tools extension that has reached 10K+ downloads.',
    date: '2025-06-08',
    priority: 'medium',
    link: 'https://github.com/yourusername/devtools-pro',
    external: true,
  },
  {
    id: 4,
    type: 'collaboration',
    title: 'Partnership with TechEd Platform',
    description: 'Partnering with TechEd to create a comprehensive full-stack development course series.',
    date: '2025-06-05',
    priority: 'medium',
    link: '#',
    external: false,
  },
  {
    id: 5,
    type: 'milestone',
    title: 'Blog Reaches 100K Monthly Readers',
    description: 'Grateful to announce that my blog now reaches over 100,000 monthly readers worldwide.',
    date: '2025-06-01',
    priority: 'low',
    link: '/blog',
    external: false,
  },
  {
    id: 6,
    type: 'media',
    title: 'Featured on Developer Podcast',
    description: 'Had a great conversation about the future of web development on the popular Developer Insights podcast.',
    date: '2025-05-28',
    priority: 'low',
    link: 'https://developerinsights.com/episode-42',
    external: true,
  },
];

const getTypeColor = (type: string) => {
  switch (type) {
    case 'announcement':
      return 'bg-blue-100 text-blue-800';
    case 'achievement':
      return 'bg-green-100 text-green-800';
    case 'project':
      return 'bg-purple-100 text-purple-800';
    case 'collaboration':
      return 'bg-orange-100 text-orange-800';
    case 'milestone':
      return 'bg-yellow-100 text-yellow-800';
    case 'media':
      return 'bg-pink-100 text-pink-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityIcon = (priority: string) => {
  switch (priority) {
    case 'high':
      return '🔥';
    case 'medium':
      return '⭐';
    case 'low':
      return '📢';
    default:
      return '📰';
  }
};

export default function NewsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Latest News & Updates
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Stay updated with my latest projects, achievements, and announcements
          </p>
        </div>

        {/* Breaking News */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
            <div className="flex items-center space-x-4 mb-4">
              <MegaphoneIcon className="h-8 w-8 text-green-200" />
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                Breaking News
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {newsItems[0].title}
            </h2>
            <p className="text-green-100 mb-6 text-lg">
              {newsItems[0].description}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CalendarIcon className="h-5 w-5 text-green-200" />
                <span className="text-green-100">
                  {new Date(newsItems[0].date).toLocaleDateString()}
                </span>
              </div>
              <Link
                href={newsItems[0].link}
                className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
              >
                Read More
                {newsItems[0].external && (
                  <ArrowTopRightOnSquareIcon className="ml-2 h-5 w-5" />
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* News Timeline */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Updates</h2>
          
          {newsItems.slice(1).map((item, index) => (
            <div key={item.id} className="relative">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                    {getPriorityIcon(item.priority)}
                  </div>
                </div>
                <div className="flex-1 bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(item.type)}`}>
                        {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                      </span>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {item.priority === 'high' && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                        Important
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    {item.description}
                  </p>
                  {item.link && item.link !== '#' && (
                    <Link
                      href={item.link}
                      className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      Learn More
                      {item.external && (
                        <ArrowTopRightOnSquareIcon className="ml-1 h-4 w-4" />
                      )}
                    </Link>
                  )}
                </div>
              </div>
              
              {/* Timeline line */}
              {index < newsItems.slice(1).length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>
              )}
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16">
          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Stay in the Loop
            </h3>
            <p className="text-gray-600 mb-6">
              Subscribe to get the latest news and updates delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
