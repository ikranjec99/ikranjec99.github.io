import type {
    Details,
    Identity,
    NavBarLink,
    SocialLink,
} from "../types/config";

const details: Details = {
    fullName: "Ivan Kranjec",
    linkedIn: 'https://www.linkedin.com/in/ikranjec99',
    github: 'https://github.com/ikranjec99',
};

export const identity: Identity = {
    name: details.fullName,
    logo: "/profile-picture.webp"
};

// First full-time engineering role (internship is listed separately in the CV).
export const professionalStart = new Date(Date.UTC(2021, 8, 1));
export function getExperienceYears(now = new Date()): number {
    const years = now.getUTCFullYear() - professionalStart.getUTCFullYear();
    return Math.max(0, years - (now.getUTCMonth() < professionalStart.getUTCMonth() ? 1 : 0));
}
export const experienceYears = `${getExperienceYears()}+ years`;
export const socialPreview = '/social-preview.png';

export const navBarLinks: NavBarLink[] = [
    { title: 'Home', url: '/' },
    { title: 'Experience', url: '/#experience' },
    { title: 'Toolkit', url: '/#stack' },
    { title: 'Education', url: '/#education' },
    { title: 'Contact', url: '/#contact' },
];

export const socialLinks: SocialLink[] = [
    {
        title: "GitHub",
        url: details.github,
    },
    {
        title: "LinkedIn",
        url: details.linkedIn,
    }
];
