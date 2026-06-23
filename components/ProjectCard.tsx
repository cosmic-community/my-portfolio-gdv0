import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const title = getMetafieldValue(project.metadata?.title) || project.title
  const description = getMetafieldValue(project.metadata?.short_description)
  const image = project.metadata?.featured_image
  const techStack = project.metadata?.tech_stack || []
  const featured = project.metadata?.featured

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-brand-300 hover:shadow-xl transition-all duration-300"
    >
      {image?.imgix_url && (
        <div className="relative aspect-video overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {featured && (
            <span className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold text-white gradient-bg rounded-full">
              Featured
            </span>
          )}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-gray-500 line-clamp-2">{description}</p>
        )}
        {techStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {techStack.slice(0, 4).map((tech, idx) => (
              <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-brand-50 text-brand-700 rounded-md">
                {tech}
              </span>
            ))}
            {techStack.length > 4 && (
              <span className="px-2.5 py-1 text-xs font-medium text-gray-400">
                +{techStack.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}