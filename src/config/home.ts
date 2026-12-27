import { experienceYears, socialPreview } from './shared';
import type { HomePageContent } from '../types/config';

export const homePageContent: HomePageContent = {
    seo: {
        title: 'Ivan Kranjec | Full-stack Software Engineer',
        description: `Full-stack software engineer with ${experienceYears} of experience designing, delivering, and operating production software with .NET and React.`,
        image: socialPreview,
    },
    role: 'Full-stack Software Engineer',
    description: 'I design and deliver production software with .NET, C#, React, and TypeScript. My work spans technical design, implementation, safe multi-data-center releases, and ongoing operational ownership.',
    links: [
        { title: 'View experience', url: '#experience' },
        { title: 'Technical skills', url: '#stack' },
    ],
};
