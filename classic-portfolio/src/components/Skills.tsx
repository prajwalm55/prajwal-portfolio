import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-[90rem] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeading id="skills-title" index="03 / Skills" title="Technical skills" />
      <dl className="mt-10">
        {skills.map((group) => (
          <div key={group.label} className="grid gap-2 border-t border-line py-5 lg:grid-cols-12 lg:gap-12">
            <dt className="label pt-1.5 text-muted lg:col-span-4">{group.label}</dt>
            <dd className="lg:col-span-8">
              <ul className="flex flex-wrap gap-x-2 text-xl font-semibold tracking-tight sm:text-2xl">
                {group.items.map((item, i) => (
                  <li key={item}>
                    {item}
                    {i < group.items.length - 1 && (
                      <span aria-hidden="true" className="ml-2 text-dim">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
