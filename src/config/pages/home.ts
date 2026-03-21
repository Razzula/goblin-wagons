import { PageConfig } from '../../config';

import { profilePage } from './profile';

export const defaultPage: PageConfig = {
    nav: [],
    sections: [
        {
            id: 'hero',
            type: 'hero',
            title: 'Jack Gillespie',
            subtitle: 'DEVELOPER', // JS script will have this switch between 'SOFTWARE DEVELOPER', 'WEB DEVELOPER', etc.
            content: [
                'Software developer with production experience at CERN and a strong academic background, delivering backend systems, data-intensive platforms, and full-stack web applications.',
            ],
            ctas: [{
                label: 'Get in touch',
                type: 'button',
                href: 'contact',
            }],
        },
        {
            id: 'home',
            type: 'page',
            pages: {
                '*': profilePage,
            },
        }
    ],

    meta: {
        title: 'Jack Gillespie',
        description: 'Software developer with production experience at CERN and a strong academic background, delivering backend systems, data-intensive platforms, and full-stack web applications.',
    },
};
