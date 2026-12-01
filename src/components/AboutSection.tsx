import { CERTIFICATIONS, EDUCATION } from '../content/profile'
import { getSectionLabel } from '../content/sections'
import { SITE } from '../content/site'
import { SKILL_GROUPS, SKILLS } from '../content/skills'
import { CredentialRow } from './CredentialRow'
import { TechIcon } from './TechIcon'

export function AboutSection() {
  return (
    <section id="about" className="pt-8 pb-0 scroll-mt-16 desk:scroll-mt-4 focus:outline-none">
      <h2 className="reveal text-[2.1rem] mb-4">{getSectionLabel('about')}</h2>
      <p className="text-[1.02rem] leading-[1.68] text-body mb-2">{SITE.aboutLead}</p>

      {/* Education */}
      <h3 className="text-[1.25rem] mt-9 mb-3">Education</h3>
      <ul className="border-b border-line pb-6">
        {EDUCATION.map((edu) => (
          <CredentialRow key={edu.id} item={edu} />
        ))}
      </ul>

      {/* Three Skill Groups in a Tabular Grid */}
      {SKILL_GROUPS.map((group) => {
        const items = SKILLS.filter((skill) => skill.group === group)
        return (
          <div key={group} className="border-b border-line pb-6">
            <h3 className="text-[1.25rem] mt-7 mb-3.5">{group}</h3>
            <ul className="grid grid-cols-2 desk:grid-cols-3 gap-y-2.5 gap-x-6">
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

      {/* Certificates */}
      <h3 className="text-[1.25rem] mt-7 mb-3">Certificates</h3>
      <ul>
        {CERTIFICATIONS.map((cert) => (
          <CredentialRow key={cert.id} item={cert} />
        ))}
      </ul>

      {/* Section Divider */}
      <div
        aria-hidden="true"
        className="section-divider mt-[4.5rem] h-[1px] w-full origin-left bg-line"
      />
    </section>
  )
}
