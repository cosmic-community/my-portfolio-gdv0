import Link from 'next/link'
import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'
import SkillCard from '@/components/SkillCard'
import ExperienceItem from '@/components/ExperienceItem'
import { getProfile, getFeaturedProjects, getProjects, getSkills, getWorkExperience } from '@/lib/cosmic'

export default async function HomePage() {
  const [profile, featured, allProjects, skills, experiences] = await Promise.all([
    getProfile(),
    getFeaturedProjects(),
    getProjects(),
    getSkills(),
    getWorkExperience(),
  ])

  const displayProjects = featured.length > 0 ? featured : allProjects.slice(0, 3)
  const displaySkills = skills.slice(0, 8)
  const displayExperience = experiences.slice(0, 3)

  return (
    <>
      <Hero profile={profile} />

      {displayProjects.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Projects</h2>
              <p className="mt-2 text-gray-500">A selection of my recent work</p>
            </div>
            <Link href="/projects" className="text-sm font-medium text-brand-600 hover:text-brand-700 whitespace-nowrap">
              View all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {displaySkills.length > 0 && (
        <section className="bg-white border-y border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Skills</h2>
                <p className="mt-2 text-gray-500">Technologies I work with</p>
              </div>
              <Link href="/skills" className="text-sm font-medium text-brand-600 hover:text-brand-700 whitespace-nowrap">
                View all →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {displaySkills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        </section>
      )}

      {displayExperience.length > 0 && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Experience</h2>
              <p className="mt-2 text-gray-500">My professional journey</p>
            </div>
            <Link href="/experience" className="text-sm font-medium text-brand-600 hover:text-brand-700 whitespace-nowrap">
              View all →
            </Link>
          </div>
          <div>
            {displayExperience.map((exp) => (
              <ExperienceItem key={exp.id} experience={exp} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}