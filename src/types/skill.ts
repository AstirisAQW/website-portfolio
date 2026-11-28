export type SkillGroup = 'Programming languages' | 'Frameworks and libraries' | 'Tools'

export interface SkillItem {
  name: string
  logo: string
  group: SkillGroup
}
