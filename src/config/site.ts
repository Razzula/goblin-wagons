import { SiteConfig } from '../config';

import { defaultPage } from './pages/home';
import { adminPage } from './pages/admin';
import { privacyPage } from './pages/privacy';

export const defaultSiteConfig: SiteConfig = {
    siteName: '~/razzula',
    siteLogo: '/favicon.png',

    pages: {
        '*': defaultPage,
        '/admin': adminPage,
        '/privacy': privacyPage,
    },

    links: [
        {
            label: 'razzula@proton.me',
            href: 'mailto:razzula@proton.me',
            icon: '/symbols/envelope.svg',
            external: true,
        },
        {
            label: 'linkedin.com/in/jack-c-gillespie',
            href: 'https://www.linkedin.com/in/jack-c-gillespie/',
            icon: '/symbols/linkedin.svg',
            external: true,
        },
        {
            label: 'github.com/Razzula',
            href: 'https://github.com/Razzula',
            icon: '/symbols/github.svg',
            external: true,
        },
    ],

    meta: {
        url: 'https://razzula.uk/',
        site: '~/razzula',
        image: 'https://razzula.uk/hero.png',
        colour: '#0f3b2e',
        locale: 'en_GB',
        robots: 'index, follow',
        email: 'razzula@proton.me',
        // last resort defaults:
        title: 'Jack Gillespie',
        description: 'Software developer with production experience at CERN and a strong academic background, delivering backend systems, data-intensive platforms, and full-stack web applications.',
    },

    copyright: {
        '': 'Jack Gillespie',
    },
    // accredit: {
    //     creditee: 'Razzula',
    //     credit: 'Built and Hosted',
    //     url: 'https://razzula.uk',
    //     blurb: 'Freelance software developer with production experience at CERN, delivering backend systems, data-intensive platforms, and full-stack web applications.',
    //     icon: 'https://razzula.uk/favicon.png',
    // },
}
