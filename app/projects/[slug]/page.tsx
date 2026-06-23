// app/projects/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getMetafieldValue } from '@/lib/cosmic'

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const title = getMetafieldValue(project.metadata?.title) || project.title
  const description = getMetafieldValue(project.metadata?.short_description)
  const details = getMetafieldValue(project.metadata?.details)
  const image = project.metadata?.featured_image
  const screenshots = project.metadata?.screenshots || []
  const techStack = project.metadata?.tech_stack || []
  const liveUrl = project.metadata?.live_url
  const githubUrl = project.metadata?.github_url

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to projects
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        {description && <p className="mt-3 text-xl text-gray-500">{description}</p>}

        <div className="mt-6 flex flex-wrap gap-3">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 gradient-bg text-white text-sm font-medium rounded-lg hover:shadow-lg transition-shadow">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Live Demo
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:border-brand-300 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              View Code
            </a>
          )}
        </div>
      </header>

      {image?.imgix_url && (
        <img
          src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={title}
          width={800}
          height={450}
          className="w-full rounded-xl shadow-lg mb-8"
        />
      )}

      {techStack.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400 mb-3">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, idx) => (
              <span key={idx} className="px-3 py-1.5 text-sm font-medium bg-brand-50 text-brand-700 rounded-lg">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {details && (
        <div className="prose prose-lg max-w-none mb-12" dangerouslySetInnerHTML={{ __html: details }} />
      )}

      {screenshots.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Screenshots</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {screenshots.map((shot, idx) => (
              shot?.imgix_url ? (
                <img
                  key={idx}
                  src={`${shot.imgix_url}?w=1200&h=750&fit=crop&auto=format,compress`}
                  alt={`${title} screenshot ${idx + 1}`}
                  width={600}
                  height={375}
                  className="w-full rounded-xl shadow-md border border-gray-200"
                />
              ) : null
            ))}
          </div>
        </div>
      )}
    </article>
  )
}