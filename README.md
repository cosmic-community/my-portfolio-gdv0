# My Portfolio

![App Preview](https://imgix.cosmicjs.com/a0cb7b70-6ed7-11f1-9955-7be054cc6fcb-autopilot-photo-1542831371-29b0f74f9713-1782200781983.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern developer portfolio built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Showcase your projects, skills, work experience, and contact information with a fully responsive, elegant design.

## Features

- 🎨 **Beautiful Homepage** — Hero section with profile, featured projects, skills overview, and experience timeline
- 💻 **Projects Showcase** — Detailed project pages with screenshots, tech stacks, and live/GitHub links
- 🛠️ **Skills Display** — Skills organized by category with proficiency indicators
- 💼 **Work Experience Timeline** — Chronological work history with company details
- 👤 **Profile & Contact** — Profile info, bio, social links, and resume download
- 📱 **Fully Responsive** — Looks great on every device
- ⚡ **Fast & SEO-Optimized** — Server-rendered with Next.js App Router
- 🌙 **Modern UI** — Smooth animations and gradient accents

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3a39705b2ac5cef3dfe8c8&clone_repository=6a3a3aa35b2ac5cef3dfea7e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience.
> 
> User instructions: A developer portfolio with projects, skills, work experience, and contact info"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Portfolio". The content is managed in Cosmic CMS with the following object types: skills, projects, work-experience, profile. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: A developer portfolio with projects, skills, work experience, and contact info

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the portfolio bucket

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables (these are automatically configured when cloning via Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all projects
const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single project by slug
const { object: project } = await cosmic.objects
  .findOne({ type: 'projects', slug })
  .depth(1)

// Fetch the profile
const { objects: profiles } = await cosmic.objects
  .find({ type: 'profile' })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses four Cosmic object types:

- **profile** — Your name, headline, bio, photo, contact info, and social links
- **projects** — Portfolio projects with screenshots, tech stack, and links
- **skills** — Skills organized by category with proficiency levels
- **work-experience** — Work history with companies, roles, and dates

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your environment variables
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Add your environment variables
4. Deploy

<!-- README_END -->