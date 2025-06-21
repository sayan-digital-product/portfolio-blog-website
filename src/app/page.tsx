import Link from "next/link";
import { ArrowRightIcon, BookOpenIcon, VideoCameraIcon, NewspaperIcon, PencilSquareIcon } from "@heroicons/react/24/outline";

const features = [
  {
    name: 'Blog Articles',
    description: 'In-depth articles on technology, programming, and personal insights.',
    icon: PencilSquareIcon,
    href: '/blog',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    name: 'Video Content',
    description: 'Educational videos, tutorials, and behind-the-scenes content.',
    icon: VideoCameraIcon,
    href: '/videos',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    name: 'Latest News',
    description: 'Stay updated with my latest projects, announcements, and industry insights.',
    icon: NewspaperIcon,
    href: '/news',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    name: 'Books & Publications',
    description: 'Explore my published books and upcoming releases.',
    icon: BookOpenIcon,
    href: '/books',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to My Digital Space
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              I&apos;m a passionate creator sharing knowledge through articles, videos, and books. 
              Join me on this journey of continuous learning and growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blog"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Read My Blog
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What I Offer
            </h2>
            <h2 className="text-xl text-gray-700 max-w-2xl mx-auto">
              Discover different ways to connect with my content and learn something new
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <Link
                key={feature.name}
                href={feature.href}
                className="group block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.name}
                </h3>
                <p className="text-gray-700 text-sm">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-200 mb-6">
                About Me
              </h2>
              <p className="text-lg text-gray-200 mb-6">
                I&apos;m passionate about sharing knowledge and helping others grow in their journey. 
                Through my blog, videos, and books, I aim to make complex topics accessible and engaging.
              </p>
              <p className="text-lg text-gray-200 mb-8">
                Whether you&apos;re a beginner looking to learn something new or an experienced professional 
                seeking fresh perspectives, you&apos;ll find valuable content here.
              </p>
              <Link
                href="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                Let&apos;s Connect
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
                <p className="mb-6">
                  Get notified about new articles, videos, and book releases.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 rounded-lg text-gray-900 border border-gray-300"
                  />
                  <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}