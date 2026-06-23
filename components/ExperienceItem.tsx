import { getMetafieldValue } from '@/lib/cosmic'
import type { WorkExperience } from '@/types'

interface ExperienceItemProps {
  experience: WorkExperience
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function ExperienceItem({ experience }: ExperienceItemProps) {
  const role = getMetafieldValue(experience.metadata?.role) || experience.title
  const company = getMetafieldValue(experience.metadata?.company)
  const location = getMetafieldValue(experience.metadata?.location)
  const startDate = formatDate(experience.metadata?.start_date)
  const isCurrent = experience.metadata?.current === true
  const endDate = isCurrent ? 'Present' : formatDate(experience.metadata?.end_date)
  const description = getMetafieldValue(experience.metadata?.description)

  return (
    <div className="relative pl-8 pb-10 border-l-2 border-gray-200 last:border-l-transparent last:pb-0">
      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full gradient-bg ring-4 ring-white" />
      <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{role}</h3>
            {company && <p className="text-brand-600 font-medium">{company}</p>}
          </div>
          <div className="text-right">
            {(startDate || endDate) && (
              <span className="text-sm text-gray-500">
                {startDate} {endDate && `– ${endDate}`}
              </span>
            )}
            {location && <p className="text-xs text-gray-400 mt-1">{location}</p>}
          </div>
        </div>
        {description && (
          <p className="mt-3 text-sm text-gray-600 leading-relaxed whitespace-pre-line">{description}</p>
        )}
      </div>
    </div>
  )
}