import { experienceYears, socialPreview } from './shared';
import type { AboutPageContent, ResumeItem } from '../types/config';

export const aboutPageContent: AboutPageContent = {
    seo: {
        title: 'Experience | Ivan Kranjec',
        description: 'Professional experience, education, and engineering skills of Ivan Kranjec, a software engineer based in Bjelovar, Croatia.',
        image: socialPreview,
    },
    about: {
        description: `Software engineer with ${experienceYears} of experience delivering customer-facing applications and backend services using .NET, React, and TypeScript. My work spans self-service platforms, customer onboarding, background processing, internal tooling, and production support.`,
    },
    subtitle: 'Full-stack product engineering with a focus on maintainable architecture, end-to-end delivery, and operational reliability.',
    work: {
        items: [
            {
                title: 'Software Engineer',
                company: { name: 'Infobip', url: 'https://www.infobip.com/' },
                location: 'Zagreb, Croatia',
                date: 'October 2023 - Present',
                summary: "Own full-stack delivery for Infobip's self-service platform, from technical design and implementation to production rollout across 10+ data centers, operational support, and continuous improvement.",
                achievements: [
                    'Lead the development of a channel prequalification flow that helps business and developer users identify suitable communication channels.',
                    'Delivered a multi-step, persona-aware onboarding experience with channel-specific tutorials and real-time progress tracking to support customer activation.',
                    'Consolidated background jobs from multiple .NET services into centralized Hangfire infrastructure, introducing shared monitoring and reducing operational overhead.',
                    'Developed and continue to maintain an internal coupon management application supporting Infobip Shift.',
                    'Coordinate release readiness, deployment verification, and safe application rollouts across 10+ data centers.',
                    'Improve engineering quality through technical walkthroughs, collaborative code reviews, architectural documentation (C4), and mentoring an engineering intern.',
                    'Participate in a biweekly production on-call rotation, investigating escalations and supporting service reliability.',
                ],
            },
            {
                title: 'Junior Software Engineer',
                company: { name: 'Infobip', url: 'https://www.infobip.com/' },
                location: 'Zagreb, Croatia',
                date: 'September 2022 - October 2023',
                summary: "Developed full-stack features across Infobip's customer acquisition and registration platform, supporting compliance requirements and differentiated experiences for customer segments.",
                achievements: [
                    'Redesigned the customer registration flow and implemented country-level restrictions to support compliance requirements.',
                    'Delivered frontend and backend capabilities supporting distinct registration and onboarding journeys for VIP and non-VIP customers.',
                    'Implemented an internal coupon application supporting the creation and redemption of customer coupons.',
                ],
            },
            {
                title: 'Junior Software Engineer',
                company: { name: 'Combis', url: 'https://www.combis.hr/' },
                location: 'Bjelovar, Croatia',
                date: 'September 2021 - September 2022',
                summary: 'Developed and maintained enterprise software across the aviation and smart-city domains, delivering reporting capabilities and multi-channel notification infrastructure.',
                achievements: [
                    'Enhanced iFlight, an aviation quality and safety platform, by improving Excel and PDF reporting and delivering incident-management and recovery-plan tracking functionality.',
                    'Developed a notification microservice for Smart City Split supporting mobile push, web, and email delivery channels.',
                    'Built an administrative interface for managing notification audiences, including individual users, groups, and query-defined segments.',
                ],
            },
            {
                title: 'Software Engineering Intern',
                company: { name: 'Combis', url: 'https://www.combis.hr/' },
                location: 'Bjelovar, Croatia',
                date: 'August 2020 - September 2021',
                summary: 'Contributed to the development of a government-sector web application, implementing full-stack improvements across document generation, user interfaces, and integration with backend services.',
                achievements: [
                    "Implemented Excel and PDF export functionality and improved application interfaces for Croatia's Ministry of Economy and Sustainable Development.",
                    'Contributed to backend service integrations and application development using .NET Core, React, Angular, and Docker.',
                ],
            },
        ],
    },
    education: {
        degree: 'Bachelor of Computer Science',
        institution: 'Bjelovar University of Applied Sciences',
        location: 'Bjelovar, Croatia',
        date: 'September 2018 - July 2021',
    },
    languages: [
        { name: 'Croatian', level: 'Native' },
        { name: 'English', level: 'B1 - Independent user' },
    ],
    connect: {
        description: 'Connect with me on GitHub and LinkedIn.',
    },
};

export const professionalRecognition = {
    title: 'BipStar',
    period: 'Q3 2026',
    employer: 'Infobip',
};

type EmploymentGroup = {
    company: ResumeItem['company'];
    location: string;
    period: string;
    roles: ResumeItem[];
};

// The CV is ordered newest first. Group consecutive roles at the same employer
// while keeping every role's original dates and responsibilities intact.
export const employmentGroups = aboutPageContent.work.items.reduce<EmploymentGroup[]>((groups, role) => {
    const previous = groups.at(-1);
    if (previous?.company.url === role.company.url && previous.location === role.location) {
        previous.roles.push(role);
        const start = role.date.split(' - ')[0];
        const end = previous.roles[0].date.split(' - ')[1];
        previous.period = `${start} - ${end}`;
    } else {
        groups.push({ company: role.company, location: role.location, period: role.date, roles: [role] });
    }
    return groups;
}, []);
