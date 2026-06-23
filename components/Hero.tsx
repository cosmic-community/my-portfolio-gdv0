import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Profile } from '@/types'

interface HeroProps {
  profile: Profile | null
}

export default function Hero({ profile }: HeroProps) {
  if (!profile) {
    return (
      <section className="py-24 text-center">
        <h1 className="text-4xl font-bold gradient-text">Welcome to My Portfolio</h1>
        <p className="mt-4 text-gray-500">Add a profile in Cosmic to personalize this page.</p>
      </section>
    )
  }

  const name = getMetafieldValue(profile.metadata?.name) || profile.title
  const headline = getMetafieldValue(profile.metadata?.headline)
  const bio = getMetafieldValue(profile.metadata?.bio)
  const location = getMetafieldValue(profile.metadata?.location)
  const photo = profile.metadata?.profile_photo
  const resume = profile.metadata?.resume

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-purple-50" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            {location && (
              <span className="inline-flex items-center gap-1 text-sm text-gray-500 mb-4">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {location}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Hi, I'm <span className="gradient-text">{name}</span>
            </h1>
            {headline && (
              <p className="mt-4 text-xl md:text-2xl text-gray-600 font-medium">{headline}</p>
            )}
            {bio && (
              <p className="mt-6 text-gray-500 leading-relaxed max-w-lg">{bio}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/projects" className="px-6 py-3 gradient-bg text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                View My Work
              </Link>
              <Link href="/contact" className="px-6 py-3 bg-white text-gray-900 font-medium rounded-lg border border-gray-200 hover:border-brand-300 transition-colors">
                Get In Touch
              </Link>
              {resume?.url && (
                <a href={resume.url} target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-brand-600 font-medium rounded-lg hover:bg-brand-50 transition-colors">
                  Download Resume
                </a>
              )}
            </div>
          </div>

          {photo?.imgix_url && (
            <div className="flex justify-center md:justify-end animate-fade-in">
              <div className="relative">
                <div className="absolute -inset-4 gradient-bg rounded-full blur-2xl opacity-20" />
                <img
                  src={`${photo.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                  alt={name}
                  width={320}
                  height={320}
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover ring-4 ring-white shadow-2xl"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}