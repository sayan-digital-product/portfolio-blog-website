'use client';

import { useState, useEffect, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, Listbox, Transition } from '@headlessui/react';
import { useAuth, canAccessEditor, canPublishArticle } from '../../../lib/auth';
import { Article } from '../../../types';
import WysiwygEditor from '../../../components/WysiwygEditor';
import {
  EyeIcon,
  DocumentDuplicateIcon,
  TrashIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChevronUpDownIcon,
  CheckIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

// Mock article data for editing
const mockArticle: Partial<Article> = {
  id: '',
  title: '',
  slug: '',
  content: '',
  excerpt: '',
  category: 'Web Development',
  tags: [],
  status: 'DRAFT',
  readTime: '0 min read',
  image: '',
};

const categories = ['Web Development', 'TypeScript', 'React', 'CSS', 'JavaScript', 'Node.js', 'Database'];

export default function ArticleEditorPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  
  const [article, setArticle] = useState<Partial<Article>>(mockArticle);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Check permissions
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !user || !canAccessEditor(user.role))) {
      router.push('/blog');
    }
  }, [isAuthenticated, user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated || !user || !canAccessEditor(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ExclamationTriangleIcon className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-700 mb-4">You don&apos;t have permission to access the article editor.</p>
          <button
            onClick={() => router.push('/blog')}
            className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Blog
          </button>
        </div>
      </div>
    );
  }

  const handleSave = async (status: 'DRAFT' | 'PUBLISHED' = 'DRAFT') => {
    if (!article.title || !article.content) {
      setSaveMessage('Please fill in the title and content.');
      return;
    }

    setIsSaving(true);
    
    try {
      // Generate slug from title
      const slug = article.title
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');

      // Calculate read time (rough estimate: 200 words per minute)
      const wordCount = article.content.split(' ').length;
      const readTime = Math.ceil(wordCount / 200);

      const updatedArticle = {
        ...article,
        slug,
        status,
        readTime: `${readTime} min read`,
        authorId: user.id,
        updatedAt: new Date(),
        ...(status === 'PUBLISHED' && !article.publishedAt ? { publishedAt: new Date() } : {}),
      };

      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setArticle(updatedArticle);
      setSaveMessage(status === 'PUBLISHED' ? 'Article published successfully!' : 'Article saved as draft!');
      
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (err) {
      console.error('Failed to save article:', err);
      setSaveMessage('Error saving article. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !article.tags?.includes(tagInput.trim())) {
      setArticle(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setArticle(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove) || []
    }));
  };

  const canPublish = canPublishArticle(user.role);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/blog')}
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-2 text-gray-800" />
                Back to Blog
              </button>
              <div className="h-6 border-l border-gray-400"></div>
              <h1 className="text-xl font-bold text-gray-900">
                New Article
              </h1>
            </div>

            <div className="flex items-center space-x-3">
              {saveMessage && (
                <div className="flex items-center text-green-700 text-sm font-medium bg-green-50 px-3 py-1 rounded-md">
                  <CheckCircleIcon className="h-4 w-4 mr-1" />
                  {saveMessage}
                </div>
              )}
              
              <button
                onClick={() => handleSave('DRAFT')}
                disabled={isSaving}
                className="px-4 py-2 text-gray-800 bg-green-400 border border-gray-300 rounded-lg hover:bg-gray-200 font-medium transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Draft'}
              </button>
              
              {canPublish && (
                <button
                  onClick={() => handleSave('PUBLISHED')}
                  disabled={isSaving || !article.title || !article.content}
                  className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSaving ? 'Publishing...' : 'Publish'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Article Title */}
              <div className="p-6 border-b border-gray-200">
                <input
                  type="text"
                  placeholder="Article title..."
                  value={article.title || ''}
                  onChange={(e) => setArticle(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full text-3xl font-bold text-gray-900 placeholder-gray-500 border-none outline-none resize-none"
                />
              </div>

              {/* Article Excerpt */}
              <div className="p-6 border-b border-gray-200">
                <textarea
                  placeholder="Write a brief excerpt or summary..."
                  value={article.excerpt || ''}
                  onChange={(e) => setArticle(prev => ({ ...prev, excerpt: e.target.value }))}
                  className="w-full text-gray-700 placeholder-gray-500 border-none outline-none resize-none"
                  rows={3}
                />
              </div>

              {/* WYSIWYG Editor */}
              <div className="p-6">
                <WysiwygEditor
                  content={article.content || ''}
                  onChange={(content) => setArticle(prev => ({ ...prev, content }))}
                  placeholder="Start writing your article..."
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Article Settings */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Article Settings</h3>
                
                {/* Category */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Category
                  </label>
                  <Listbox 
                    value={article.category || categories[0]} 
                    onChange={(value) => setArticle(prev => ({ ...prev, category: value }))}
                  >
                    <div className="relative">
                      <Listbox.Button className="relative w-full px-3 py-2 border border-gray-400 rounded-lg bg-white text-left text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer hover:border-gray-500 transition-colors">
                        <span className="block truncate">{article.category || categories[0]}</span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                          <ChevronUpDownIcon className="h-5 w-5 text-gray-600" aria-hidden="true" />
                        </span>
                      </Listbox.Button>
                      <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                      >
                        <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                          {categories.map((category) => (
                            <Listbox.Option
                              key={category}
                              className={({ active }) =>
                                `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                                  active ? 'bg-blue-100 text-blue-900' : 'text-gray-900'
                                }`
                              }
                              value={category}
                            >
                              {({ selected }) => (
                                <>
                                  <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                                    {category}
                                  </span>
                                  {selected ? (
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                  ) : null}
                                </>
                              )}
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </Transition>
                    </div>
                  </Listbox>
                </div>

                {/* Tags */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Tags
                  </label>
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      placeholder="Add a tag..."
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                      className="flex-1 px-3 py-2 border border-gray-400 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleAddTag}
                      className="p-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                      title="Add tag"
                    >
                      <PlusIcon className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {article.tags?.map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured Image */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Featured Image URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={article.image || ''}
                    onChange={(e) => setArticle(prev => ({ ...prev, image: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-400 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Status */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Status
                  </label>
                  <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                    article.status === 'PUBLISHED' 
                      ? 'bg-green-100 text-green-800'
                      : article.status === 'DRAFT'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {article.status || 'DRAFT'}
                  </span>
                </div>
              </div>

              {/* Article Stats */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Statistics</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700 font-medium">Words:</span>
                    <span className="font-bold text-gray-900">
                      {article.content ? article.content.split(' ').length : 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700 font-medium">Read Time:</span>
                    <span className="font-bold text-gray-900">{article.readTime || '0 min read'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700 font-medium">Characters:</span>
                    <span className="font-bold text-gray-900">
                      {article.content ? article.content.length : 0}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="space-y-2">
                  <button 
                    onClick={() => setShowPreview(true)}
                    className="w-full flex items-center px-3 py-2 text-left text-gray-800 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors border border-transparent hover:border-blue-200"
                  >
                    <EyeIcon className="h-5 w-5 mr-3 text-gray-700" />
                    Preview Article
                  </button>
                  <button className="w-full flex items-center px-3 py-2 text-left text-gray-800 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors border border-transparent hover:border-blue-200">
                    <DocumentDuplicateIcon className="h-5 w-5 mr-3 text-gray-700" />
                    Duplicate Article
                  </button>
                  <button 
                    onClick={() => setShowDeleteModal(true)}
                    className="w-full flex items-center px-3 py-2 text-left text-red-700 font-medium hover:bg-red-50 hover:text-red-800 rounded-lg transition-colors border border-transparent hover:border-red-200"
                  >
                    <TrashIcon className="h-5 w-5 mr-3 text-red-600" />
                    Delete Article
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <Transition appear show={showPreview} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={setShowPreview}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900 mb-4">
                    Article Preview
                  </Dialog.Title>
                  
                  <div className="max-h-96 overflow-y-auto border rounded-lg p-4 bg-gray-50">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">{article.title || 'Untitled Article'}</h1>
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: article.content || '<p>No content yet...</p>' }} />
                  </div>

                  <div className="mt-4 flex justify-end space-x-3">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
                      onClick={() => setShowPreview(false)}
                    >
                      Close
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* Delete Confirmation Modal */}
      <Transition appear show={showDeleteModal} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={setShowDeleteModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <ExclamationTriangleIcon className="h-6 w-6 text-red-500 mr-3" />
                    <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                      Delete Article
                    </Dialog.Title>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-500">
                      Are you sure you want to delete this article? This action cannot be undone.
                    </p>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
                      onClick={() => setShowDeleteModal(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                      onClick={() => {
                        // Handle delete logic here
                        setShowDeleteModal(false);
                        router.push('/blog');
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}
