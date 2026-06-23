import ProjectCard from '@/components/ProjectCard'
import { getProjects } from '@/lib/cosmic'

export const metadata = {
  title: 'Projects | My Portfolio',
  description: 'Browse my portfolio of projects.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold gradient-text">Projects</h1>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          A collection of projects I've built, from web apps to experiments.
        </p>
      </div>

      {projects.length === 0 ? (
        <p className="text-center text-gray-500">No projects available yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}