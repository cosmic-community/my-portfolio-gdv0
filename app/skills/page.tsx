import SkillCard from '@/components/SkillCard'
import { getSkills, getMetafieldValue } from '@/lib/cosmic'
import type { Skill } from '@/types'

export const metadata = {
  title: 'Skills | My Portfolio',
  description: 'Technologies and tools I work with.',
}

export default async function SkillsPage() {
  const skills = await getSkills()

  // Group skills by category
  const grouped: Record<string, Skill[]> = {}
  for (const skill of skills) {
    const category = getMetafieldValue(skill.metadata?.category) || 'Other'
    if (!grouped[category]) {
      grouped[category] = []
    }
    const arr = grouped[category]
    if (arr) {
      arr.push(skill)
    }
  }

  const categories = Object.keys(grouped).sort()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold gradient-text">Skills</h1>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          The technologies, tools, and frameworks I use to build great products.
        </p>
      </div>

      {skills.length === 0 ? (
        <p className="text-center text-gray-500">No skills available yet.</p>
      ) : (
        <div className="space-y-12">
          {categories.map((category) => {
            const categorySkills = grouped[category]
            if (!categorySkills || categorySkills.length === 0) {
              return null
            }
            return (
              <div key={category}>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">{category}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {categorySkills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}