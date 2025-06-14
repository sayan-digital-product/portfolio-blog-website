# Modern Portfolio Website

A beautiful, responsive personal portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. This website features multiple sections for showcasing articles, videos, news, books, and more.

## ✨ Features

- **Modern Design**: Clean, responsive design with modern UI/UX principles
- **Blog/Articles Section**: Publish and showcase your articles with categories and filtering
- **Video Gallery**: Display your video content with thumbnails and descriptions
- **News & Updates**: Share your latest announcements and achievements
- **Books/Products**: E-commerce-style showcase for your books and publications
- **Contact Form**: Interactive contact form with validation
- **Responsive Layout**: Mobile-first design that works on all devices
- **SEO Optimized**: Built with Next.js best practices for search engine optimization

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Animations**: Framer Motion
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── app/
│   │   ├── blog/                 # Blog articles page
│   │   ├── videos/               # Video gallery page
│   │   ├── news/                 # News and updates page
│   │   ├── books/                # Books showcase page
│   │   ├── contact/              # Contact form page
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Home page
│   ├── components/
│   │   ├── Navbar.tsx            # Navigation component
│   │   └── Footer.tsx            # Footer component
│   ├── lib/                      # Utility functions
│   └── types/                    # TypeScript type definitions
├── public/                       # Static assets
└── .github/
    └── copilot-instructions.md   # Copilot configuration
```

## 🎨 Pages Overview

### Home Page
- Hero section with call-to-action
- Feature cards linking to different sections
- About section with newsletter signup

### Blog Page
- Featured article showcase
- Category filtering
- Article grid with metadata
- Responsive card layout

### Videos Page
- Featured video highlight
- Category-based filtering
- Video thumbnails with duration and view counts
- Subscribe call-to-action

### News Page
- Breaking news section
- Timeline-style news updates
- Priority-based categorization
- Newsletter subscription

### Books Page
- Featured book showcase
- E-commerce style product cards
- Price displays and purchase buttons
- Format availability (PDF, EPUB, Paperback)

### Contact Page
- Contact information display
- Interactive contact form
- Social media links
- FAQ section

## 🛠️ Getting Started

1. **Clone the repository** (or use the existing files)

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)
- Large screens (1280px and up)

## 🎯 Customization

### Colors and Branding
- Update the color scheme in `tailwind.config.js`
- Modify the brand colors in the components
- Replace placeholder content with your own information

### Content
- Update personal information in components
- Replace mock data with your actual content
- Add your own images and media assets

### Functionality
- Connect the contact form to your preferred email service
- Integrate with a CMS for dynamic content management
- Add analytics tracking

## 🚀 Deployment

The website is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any static hosting service

## 📞 Support

For questions or customization requests, please use the contact form on the website or reach out directly.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
