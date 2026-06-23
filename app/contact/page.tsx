import { getProfile, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Contact | My Portfolio',
  description: 'Get in touch with me.',
}

export default async function ContactPage() {
  const profile = await getProfile()

  const email = getMetafieldValue(profile?.metadata?.email)
  const location = getMetafieldValue(profile?.metadata?.location)
  const github = profile?.metadata?.github_url
  const linkedin = profile?.metadata?.linkedin_url
  const twitter = profile?.metadata?.twitter_url

  const contactLinks = [
    email && { label: 'Email', value: email, href: `mailto:${email}`, color: 'bg-red-50 text-red-600' },
    github && { label: 'GitHub', value: github, href: github, color: 'bg-gray-100 text-gray-800' },
    linkedin && { label: 'LinkedIn', value: linkedin, href: linkedin, color: 'bg-blue-50 text-blue-600' },
    twitter && { label: 'Twitter', value: twitter, href: twitter, color: 'bg-sky-50 text-sky-600' },
  ].filter(Boolean) as { label: string; value: string; href: string; color: string }[]

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold gradient-text">Get In Touch</h1>
        <p className="mt-4 text-gray-500">
          Have a project in mind or just want to say hi? Feel free to reach out.
        </p>
        {location && (
          <p className="mt-2 text-sm text-gray-400 inline-flex items-center gap-1 justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {location}
          </p>
        )}
      </div>

      {contactLinks.length === 0 ? (
        <p className="text-center text-gray-500">No contact information available.</p>
      ) : (
        <div className="space-y-4">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-200 hover:border-brand-300 hover:shadow-md transition-all group"
            >
              <span className={`px-3 py-1.5 text-sm font-semibold rounded-lg ${link.color}`}>
                {link.label}
              </span>
              <span className="text-gray-600 group-hover:text-brand-600 transition-colors truncate flex-1">
                {link.value}
              </span>
              <svg className="w-5 h-5 text-gray-300 group-hover:text-brand-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}