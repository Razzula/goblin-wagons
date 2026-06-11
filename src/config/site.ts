import { SiteConfig } from '../config';

import { app } from './pages/app';
import { privacyPage } from './pages/privacy';

export const defaultSiteConfig: SiteConfig = {
    siteName: 'Not Travian',
    siteLogo: '/favicon.png',

    pages: {
        '*': app,
        '/privacy': privacyPage,
    },

    links: [
    ],

    meta: {
        url: 'https://gobbos.razzula.uk/',
        site: 'gobbos.razzula.uk',
        image: 'https://gobbos.razzula.uk/hero.png',
        colour: '#f5f7fa',
        locale: 'en_GB',
        robots: 'index, follow',
        email: 'razzula@proton.me',
        // last resort defaults:
        title: 'Not Travian',
        description: 'TODO',
    },

    copyright: {
        '': 'Jack Gillespie',
    },
    accredit: {
        creditee: 'Razzula',
        credit: 'Built and Hosted',
        url: 'https://razzula.uk',
        blurb: 'Freelance software developer with production experience at CERN, delivering backend systems, data-intensive platforms, and full-stack web applications.',
        icon: 'https://razzula.uk/favicon.png',
    },
}
