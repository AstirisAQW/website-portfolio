import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../../content/profile'
import { SITE } from '../../content/site'
import { SKILL_GROUPS } from '../../content/skills'
import { Section } from '../ui/Section'
import { CredentialRow } from './CredentialRow'
import { ExperienceRow } from './ExperienceRow'
import { SkillList } from './SkillList'
import { Subsection } from './Subsection'

export function AboutSection() {
  return (
    <Section id="about" background="bg-panel">
      <p className="text-[1.02rem] leading-[1.68] text-body mb-10">{SITE.aboutLead}</p>

      <div className="grid grid-cols-1 desk:grid-cols-2 gap-10 desk:gap-12 items-start">
        <div>
          <Subsection title="Experience">
            <ul>
              {EXPERIENCE.map((job) => (
                <ExperienceRow key={job.id} job={job} />
              ))}
            </ul>
          </Subsection>

          <Subsection title="Education">
            <ul>
              {EDUCATION.map((degree) => (
                <CredentialRow key={degree.id} item={degree} />
              ))}
            </ul>
          </Subsection>

          <Subsection title="Certificates">
            <ul>
              {CERTIFICATIONS.map((certificate) => (
                <CredentialRow key={certificate.id} item={certificate} />
              ))}
            </ul>
          </Subsection>
        </div>

        <div>
          {SKILL_GROUPS.map((group) => (
            <Subsection key={group.title} title={group.title}>
              <SkillList group={group} />
            </Subsection>
          ))}
        </div>
      </div>
    </Section>
  )
}
