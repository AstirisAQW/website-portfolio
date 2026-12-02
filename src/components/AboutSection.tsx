import { CERTIFICATIONS, EDUCATION } from '../content/profile'
import { getSectionLabel } from '../content/sections'
import { SITE } from '../content/site'
import { SKILL_GROUPS, SKILLS } from '../content/skills'
import { CredentialRow } from './CredentialRow'
import { TechIcon } from './TechIcon'

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-line bg-panel py-14 desk:py-20 scroll-mt-16 focus:outline-none"
    >
      <div className="mx-auto max-w-container px-5 desk:px-8">
        <h2 className="reveal text-[2.1rem] mb-4">{getSectionLabel('about')}</h2>
        <p className="text-[1.02rem] leading-[1.68] text-body mb-10">{SITE.aboutLead}</p>

        <div className="grid grid-cols-1 desk:grid-cols-2 gap-10 desk:gap-12 items-start">
          <div>
            <h3 className="text-[1.25rem] mb-3.5">Education</h3>
            <ul>
              {EDUCATION.map((edu) => (
                <CredentialRow key={edu.id} item={edu} />
              ))}
            </ul>

            <div className="border-t border-line pt-7 mt-7">
              <h3 className="text-[1.25rem] mb-3.5">Certificates</h3>
              <ul>
                {CERTIFICATIONS.map((cert) => (
                  <CredentialRow key={cert.id} item={cert} />
                ))}
              </ul>
            </div>
          </div>

          <div>
            {SKILL_GROUPS.map((group) => {
              const items = SKILLS.filter((skill) => skill.group === group)
              return (
                <div
                  key={group}
                  className="border-t border-line pt-7 mt-7 first:border-t-0 first:pt-0 first:mt-0"
                >
                  <h3 className="text-[1.25rem] mb-3.5">{group}</h3>
                  <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
                    {items.map((skill) => (
                      <li key={skill.name} className="flex items-center gap-[0.6rem] py-[0.25rem]">
                        <TechIcon src={skill.logo} name={skill.name} size="sm" />
                        <span className="text-[0.95rem]">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
