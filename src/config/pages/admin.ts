import { PageConfig } from '../../config';

export const adminPage: PageConfig = {
    siteName: 'Admin Panel',
    
    nav: [],
    sections: [
        {
            id: 'admin',
            type: 'admin',
        }
    ],

    links: [
        {
            label: 'Return to Site',
            href: '..',
            icon: '/symbols/home.svg',
            external: false,
        },
    ],

    meta: {
        title: 'Admin',
        description: 'Admin Panel.',
        robots: 'noindex, follow',
    },
};
