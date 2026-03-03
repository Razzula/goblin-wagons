import { SiteConfig } from "../config";

export const siteConfig: SiteConfig = {
    siteName: '/* sitename */',
    siteLogo: '/favicon.png',
    copyright: 'Jack Gillespie',

    nav: [
        { label: 'Example', id: 'example' },
    ],

    sections: [
        {
            id: 'hero',
            type: 'hero',
            title: '/* title */',
            subtitle: '/* subtitle */',
            content: [
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
            ],
        },
        {
            id: 'example',
            type: 'cards',
            title: 'Example Section',
            maxCards: { isMobile: 2, client: 4, server: Infinity, },
            content: [
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            ],
            cards: [
                {
                    title: 'Made by Razzula',
                    logo: 'https://www.razzula.uk/favicon.png',
                    href: 'https://razzula.uk/',
                    external: true,
                    summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                    tags: {
                        major: ['Template for razzula.uk'],
                    },
                    preview: {
                        type: 'iframe',
                        src: 'https://www.razzula.uk/',
                    },
                },
            ],
        },
    ],

    links: [
        {
            label: '/* example email */',
            href: 'mailto:example',
            icon: '/symbols/envelope.svg',
            external: true,
        },
    ],

    accredit: {
        credit: 'Razzula',
        url: 'https://razzula.uk',
        // description: 'Freelance Developer',
        icon: 'https://razzula.uk/favicon.png',
    },
}
