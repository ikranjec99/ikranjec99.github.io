export type AboutPageContent = {
  about: { description: string };
  connect: { description: string };
  seo: SEOInfo;
  subtitle: string;
  work: { items: ResumeItem[] };
  education: { degree: string; institution: string; location: string; date: string };
  languages: { name: string; level: string }[];
};

export type Details = { github: string; linkedIn: string; fullName: string };
export type HomePageContent = {
  description: string;
  links: { title: string; url: string }[];
  role: string;
  seo: SEOInfo;
};
export type Identity = { logo: string; name: string };
export type NavBarLink = { title: string; url: string };
export type ResumeItem = {
  company: { name: string; url: string };
  location: string;
  date: string;
  summary: string;
  achievements: string[];
  title: string;
};
export type SocialLink = { title: string; url: string };
export type SEOInfo = { description: string; image: string; title: string };
