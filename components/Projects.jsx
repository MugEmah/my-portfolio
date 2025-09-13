javascript
import ProjectCard from './ProjectCard'

export default function Projects(){
  const projects = [
    {
      title: 'Bank Digital Signage',
      description: 'Deployed & maintained advertisement systems across bank branches (Stanbic, Finance Trust, DFCU).',
      link: '#'
    },
    {
      title: 'Livestreaming Solutions',
      description: 'Designed livestream setups and demoed OBS-based solutions for Stanbic Bank.',
      link: '#'
    },
    {
      title: 'Automation Scripts',
      description: 'Python tools for network scanning, backups, and IDS testing.',
      link: '#'
    },
    {
      title: 'Queue Management System',
      description: 'Django + MySQL queue solution for bank branches (in progress).',
      link: '#'
    }
  ]

  return (
    <section id="projects" className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {projects.map(p => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  )
}
