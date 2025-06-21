'use client';

import { useState, Fragment } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { 
  EnvelopeIcon, 
  MapPinIcon, 
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ChevronUpDownIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const subjectOptions = [
  { id: '', name: 'Select a subject' },
  { id: 'general', name: 'General Inquiry' },
  { id: 'collaboration', name: 'Collaboration' },
  { id: 'consulting', name: 'Consulting' },
  { id: 'speaking', name: 'Speaking Opportunity' },
  { id: 'technical', name: 'Technical Question' },
  { id: 'other', name: 'Other' }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after a delay
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Have a question, collaboration idea, or just want to say hello? I&apos;d love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-200 mb-8">
              Let&apos;s Connect
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <EnvelopeIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200">Email</h3>
                  <p className="text-gray-200">sayan.official87@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <MapPinIcon className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200">Location</h3>
                  <p className="text-gray-200">Pune, IN</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200">Response Time</h3>
                  <p className="text-gray-200">Usually within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <h3 className="text-lg font-semibold text-gray-300 mb-4">
                Follow Me
              </h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-gray-200 hover:bg-gray-300 p-3 rounded-lg transition-colors border border-gray-300"
                  aria-label="Twitter"
                >
                  <span className="text-2xl">🐦</span>
                </a>
                <a
                  href="#"
                  className="bg-gray-200 hover:bg-gray-300 p-3 rounded-lg transition-colors border border-gray-300"
                  aria-label="LinkedIn"
                >
                  <span className="text-2xl">💼</span>
                </a>
                <a
                  href="#"
                  className="bg-gray-200 hover:bg-gray-300 p-3 rounded-lg transition-colors border border-gray-300"
                  aria-label="GitHub"
                >
                  <span className="text-2xl">💻</span>
                </a>
                <a
                  href="#"
                  className="bg-gray-200 hover:bg-gray-300 p-3 rounded-lg transition-colors border border-gray-300"
                  aria-label="YouTube"
                >
                  <span className="text-2xl">📺</span>
                </a>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h3 className="text-lg font-semibold text-gray-300 mb-4">
                Frequently Asked
              </h3>
              <div className="space-y-4">
                <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Do you offer consulting services?
                  </h4>
                  <p className="text-gray-700 text-sm">
                    Yes, I offer limited consulting for web development projects. Please reach out with your requirements.
                  </p>
                </div>
                <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Can you speak at my event?
                  </h4>
                  <p className="text-gray-700 text-sm">
                    I&apos;m always interested in speaking opportunities. Send me details about your event and I&apos;ll get back to you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <Transition
              show={isSubmitted}
              as={Fragment}
              enter="transform transition duration-500"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transform transition duration-300"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="text-center py-12">
                <Transition
                  show={isSubmitted}
                  as={Fragment}
                  enter="transform transition duration-700 delay-200"
                  enterFrom="opacity-0 translate-y-4"
                  enterTo="opacity-100 translate-y-0"
                >
                  <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
                </Transition>
                <Transition
                  show={isSubmitted}
                  as={Fragment}
                  enter="transform transition duration-500 delay-300"
                  enterFrom="opacity-0 translate-y-4"
                  enterTo="opacity-100 translate-y-0"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message Sent!
                  </h3>
                </Transition>
                <Transition
                  show={isSubmitted}
                  as={Fragment}
                  enter="transform transition duration-500 delay-200"
                  enterFrom="opacity-0 translate-y-4"
                  enterTo="opacity-100 translate-y-0"
                >
                  <p className="text-gray-700">
                    Thank you for reaching out. I&apos;ll get back to you soon!
                  </p>
                </Transition>
              </div>
            </Transition>

            <Transition
              show={!isSubmitted}
              as={Fragment}
              enter="transform transition duration-500"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transform transition duration-300"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Send me a message
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-800 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Subject *
                    </label>
                    <Listbox 
                      value={subjectOptions.find(option => option.id === formData.subject) || subjectOptions[0]} 
                      onChange={(value) => setFormData(prev => ({ ...prev, subject: value.id }))}
                    >
                      <div className="relative">
                        <Listbox.Button className="relative w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition-colors">
                          <span className="block truncate">
                            {subjectOptions.find(option => option.id === formData.subject)?.name || subjectOptions[0].name}
                          </span>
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
                            {subjectOptions.map((option) => (
                              <Listbox.Option
                                key={option.id}
                                className={({ active }) =>
                                  `relative cursor-pointer select-none py-2 pl-10 pr-4 transition-colors ${
                                    active ? 'bg-blue-100 text-blue-900' : 'text-gray-900'
                                  }`
                                }
                                value={option}
                              >
                                {({ selected }) => (
                                  <>
                                    <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                                      {option.name}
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
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-800 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
                      placeholder="Tell me about your project, question, or how I can help..."
                    />
                  </div>
                  
                  <Transition
                    show={!isSubmitting}
                    as={Fragment}
                    enter="transform transition duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                  >
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </Transition>
                </form>
                
                <p className="text-sm text-gray-700 mt-4">
                  * Required fields. I&apos;ll respond within 24 hours.
                </p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  );
}
