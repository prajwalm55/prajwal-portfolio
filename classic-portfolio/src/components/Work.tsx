import { projects } from '../data/portfolio'
import ProjectStory from './ProjectStory'
import SectionHeading from './SectionHeading'

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[90rem] px-4 py-16 sm:px-8 lg:px-12">
      <SectionHeading
        id="work-title"
        index="01 / Work"
        title="Selected work"
        note="Two platforms I built in 2025, one for learning and one for assessment. The screens below are interactive recreations with sample data."
      />
      <div className="divide-y divide-line">
        {projects.map((project, i) => (
          <ProjectStory key={project.id} project={project} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}
