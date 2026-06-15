import { z } from 'zod';

const socialAccount = z.object({
  name: z.string(),
  url: z.url(),
  icon: z.string(),
});

const company = z.object({
  name: z.string(),
  webpage: z.url(),
  logo: z.url(),
});

const profileCard = z.object({
  name: z.string(),
  lastname: z.string(),
  avatar: z.url(),
  bio: z.string(),
  curriculum: z.string(),
  social_accounts: z.array(socialAccount),
});

const profileSection = z.object({
  position: z.string(),
  description: z.string(),
  social_accounts: z.array(socialAccount),
});

const profileProject = z.object({
  name: z.string(),
  description: z.string(),
  webpage: z.url(),
  logo: z.url(),
});

const profileExperience = z.object({
  position: z.string(),
  description: z.string(),
  achievements: z.array(z.string()),
  init_date: z.iso.date(),
  end_date: z.iso.date().optional().nullable(),
  company: company,
  technologies: z.array(z.string()).optional(),
});

const profileTechnology = z.object({
  name: z.string(),
  logo: z.url(),
  type: z.string(),
  webpage: z.url(),
  badge: z.string(),
  experience: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']),
  starred: z.boolean(),
});

const profileEducation = z.object({
  name: z.string(),
  description: z.string(),
  init_date: z.iso.date(),
  end_date: z.iso.date().optional().nullable(),
  company: company,
})

export type IProfileCard = z.infer<typeof profileCard>;
export type IProfileSection = z.infer<typeof profileSection>;
export type IProfileProject = z.infer<typeof profileProject>;
export type IProfileExperience = z.infer<typeof profileExperience>;
export type IProfileTechnology = z.infer<typeof profileTechnology>;
export type IProfileEducation = z.infer<typeof profileEducation>;
