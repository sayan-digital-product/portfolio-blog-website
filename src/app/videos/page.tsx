import Link from 'next/link';
import { PlayIcon, EyeIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';

const videoCategories = ['All', 'Tutorials', 'Reviews', 'Live Streams', 'Behind the Scenes'];

const videos = [
  {
    id: 1,
    title: 'Building a Full-Stack App with Next.js and Prisma',
    description: 'Complete tutorial on building a modern full-stack application from scratch.',
    duration: '45:32',
    views: '12.5K',
    date: '2025-06-12',
    category: 'Tutorials',
    thumbnail: '/api/placeholder/400/225',
    videoUrl: '#',
  },
  {
    id: 2,
    title: 'React 19 Features Deep Dive',
    description: 'Exploring the new features and improvements in React 19.',
    duration: '28:15',
    views: '8.9K',
    date: '2025-06-08',
    category: 'Reviews',
    thumbnail: '/api/placeholder/400/225',
    videoUrl: '#',
  },
  {
    id: 3,
    title: 'Live Coding: Building a Dashboard',
    description: 'Watch me build a modern dashboard interface in real-time.',
    duration: '1:12:45',
    views: '5.2K',
    date: '2025-06-05',
    category: 'Live Streams',
    thumbnail: '/api/placeholder/400/225',
    videoUrl: '#',
  },
  {
    id: 4,
    title: 'TypeScript Tips and Tricks',
    description: 'Advanced TypeScript techniques to improve your code quality.',
    duration: '22:18',
    views: '15.3K',
    date: '2025-06-01',
    category: 'Tutorials',
    thumbnail: '/api/placeholder/400/225',
    videoUrl: '#',
  },
  {
    id: 5,
    title: 'My Development Setup 2025',
    description: 'A tour of my development environment, tools, and workflow.',
    duration: '18:42',
    views: '9.7K',
    date: '2025-05-28',
    category: 'Behind the Scenes',
    thumbnail: '/api/placeholder/400/225',
    videoUrl: '#',
  },
  {
    id: 6,
    title: 'CSS Animation Masterclass',
    description: 'Learn to create stunning animations with pure CSS.',
    duration: '35:20',
    views: '11.8K',
    date: '2025-05-25',
    category: 'Tutorials',
    thumbnail: '/api/placeholder/400/225',
    videoUrl: '#',
  },
];

export default function VideosPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Video Content
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Educational videos, tutorials, and behind-the-scenes content
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {videoCategories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-200 text-gray-800 hover:bg-red-600 hover:text-white transition-colors border border-gray-300"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Video */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                  <span className="text-red-100">
                    {videos[0].category}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {videos[0].title}
                </h2>
                <p className="text-red-100 mb-6 text-lg">
                  {videos[0].description}
                </p>
                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="h-5 w-5 text-red-200" />
                    <span className="text-red-100">{videos[0].duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <EyeIcon className="h-5 w-5 text-red-200" />
                    <span className="text-red-100">{videos[0].views} views</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="h-5 w-5 text-red-200" />
                    <span className="text-red-100">
                      {new Date(videos[0].date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <Link
                  href={videos[0].videoUrl}
                  className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
                >
                  <PlayIcon className="h-5 w-5 mr-2" />
                  Watch Now
                </Link>
              </div>
              <div className="relative">
                <div className="aspect-video bg-black/20 rounded-lg flex items-center justify-center">
                  <PlayIcon className="h-16 w-16 text-white/60" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.slice(1).map((video) => (
            <Link
              key={video.id}
              href={video.videoUrl}
              className="group block bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="relative aspect-video bg-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-500 opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayIcon className="h-12 w-12 text-white/80 group-hover:scale-110 transition-transform" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {video.duration}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm text-gray-700 font-medium">{video.category}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-700 mb-4">
                  {video.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <EyeIcon className="h-4 w-4" />
                    <span>{video.views} views</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{new Date(video.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Subscription CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Subscribe for More Content
            </h3>
            <p className="text-gray-700 mb-6">
              Get notified when I upload new videos and tutorials
            </p>
            <button className="bg-red-600 text-white font-medium px-8 py-3 rounded-lg hover:bg-red-700 transition-colors">
              Subscribe to Channel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
