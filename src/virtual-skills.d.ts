declare module 'virtual:mehan-skills' {
  export interface SkillOutlineHeading {
    level: 1 | 2 | 3;
    text: string;
    id: string;
  }

  export interface ParsedSkillRecord {
    slug: string;
    name: string;
    description: string;
    title: string;
    sha256: string;
    lineCount: number;
    headings: SkillOutlineHeading[];
    h2Count: number;
    h3Count: number;
    markdown: string;
  }

  export interface SkillsVaultPayload {
    skills: ParsedSkillRecord[];
    totalSkills: number;
    totalLines: number;
    totalHeadings: number;
  }

  export const SKILLS_VAULT: SkillsVaultPayload;
  export default SKILLS_VAULT;
}
