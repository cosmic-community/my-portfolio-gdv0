import ExperienceItem from '@/components/ExperienceItem'
import { getWorkExperience } from '@/lib/cosmic'

export const metadata = {
  title: 'Experience | My Portfolio',
  description: 'My professional work experience and journey.',
}

export default async function ExperiencePage() {
  const experiences = await getWorkExperience()

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold gradient-text">Experience</h1>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          A timeline of my professional journey and the companies I've worked with.
        </p>
      </div>

      {experiences.length === 0 ? (
        <p className="text-center text-gray-500">No work experience available yet.</p>
      ) : (
        <div>
          {experiences.map((exp) => (
            <ExperienceItem key={exp.id} experience={exp} />
          ))}
        </div>
      )}
    </div>
  )
}