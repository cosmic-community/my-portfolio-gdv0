import { getMetafieldValue } from '@/lib/cosmic'
import type { Skill } from '@/types'

interface SkillCardProps {
  skill: Skill
}

const proficiencyWidth: Record<string, string> = {
  Beginner: 'w-1/4',
  Intermediate: 'w-2/4',
  Advanced: 'w-3/4',
  Expert: 'w-full',
}

export default function SkillCard({ skill }: SkillCardProps) {
  const name = getMetafieldValue(skill.metadata?.name) || skill.title
  const proficiency = getMetafieldValue(skill.metadata?.proficiency)
  const icon = skill.metadata?.icon
  const widthClass = proficiencyWidth[proficiency] || 'w-1/2'

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        {icon?.imgix_url ? (
          <img
            src={`${icon.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={name}
            width={48}
            height={48}
            className="w-10 h-10 rounded-lg object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center text-white font-bold">
            {name.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <h4 className="font-medium text-gray-900">{name}</h4>
          {proficiency && <p className="text-xs text-gray-400">{proficiency}</p>}
        </div>
      </div>
      {proficiency && (
        <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className={`h-full gradient-bg rounded-full ${widthClass}`} />
        </div>
      )}
    </div>
  )
}