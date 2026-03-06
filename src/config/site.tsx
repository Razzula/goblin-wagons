import { SiteConfig } from "../config";

import CTA from "../components/common/CTA";

export const siteConfig: SiteConfig = {
    siteName: '/* sitename */',
    siteLogo: '/favicon.png',
    copyright: {
        // 'Content': '...',
        // 'Website': 'Jack Gillespie',
        '': 'Jack Gillespie',
    },

    nav: [
        { label: 'razzula.uk', id: 'razzula' },
        { label: 'Other Sites', id: 'other' },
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
            ctas: [
                {
                    label: 'See example',
                    type: 'href',
                    href: 'footer',
                },
            ],
        },
        {
            id: 'razzula',
            type: 'cards',
            title: 'https://razzula.uk/',
            maxCards: { client: Infinity, server: Infinity, },
            content: [
                <span>Built using <CTA label='this template' type='href' href='https://github.com/Razzula/site-template' external={true} />:</span>,
            ],
            cards: [
                {
                    title: 'Made by Razzula',
                    logo: 'https://www.razzula.uk/favicon.png',
                    href: 'https://razzula.uk/',
                    external: true,
                    content: [
                        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                    ],
                    tags: {
                        major: ['Built from this template'],
                    },
                    ctas: [
                        {
                            label: 'Live Site',
                            icon: { src: 'https://razzula.uk/favicon.png', placement: 'pre', },
                            type: 'button',
                            href: 'https://www.razzula.uk/',
                            external: true,
                        },
                        {
                            label: 'Repo',
                            icon: { src: 'https://github.com/favicon.ico', placement: 'pre', },
                            type: 'button',
                            href: 'https://github.com/Razzula/razzula.github.io',
                            external: true,
                        },
                    ],
                    colour: '#0f3b2e',
                    preview: {
                        type: 'iframe',
                        src: 'https://razzula.uk/',
                    },
                },
            ],
        },
        {
            id: 'other',
            type: 'cards',
            title: 'Other Sites',
            maxCards: { isMobile: 2, client: 4, server: Infinity, },
            content: [
                'Other sites made using this template:',
            ],
            cards: [
                {
                    title: 'jgillespie.uk',
                    // imageTitle: 'https://jgillespie.uk/favicon.jpg',
                    logo: 'https://jgillespie.uk/favicon.jpg',
                    href: 'https://jgillespie.uk/',
                    external: true,
                    content: [
                        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                    ],
                    tags: {
                        major: ['Built from this template'],
                    },
                    ctas: [
                        {
                            label: 'Live Site',
                            icon: { src: 'https://jgillespie.uk/favicon.jpg', placement: 'inner', },
                            type: 'button',
                            href: 'https://jgillespie.uk/',
                            external: true,
                        },
                        {
                            label: 'Repo',
                            icon: { src: 'https://github.com/favicon.ico', placement: 'inner', },
                            type: 'button',
                            href: 'https://github.com/Razzula/jgillespie.uk',
                            external: true,
                        },
                    ],
                    colour: '#5fd941',
                    preview: {
                        type: 'iframe',
                        src: 'https://jgillespie.uk/',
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
        creditee: 'Razzula',
        credit: 'Built',
        url: 'https://razzula.uk',
        // description: 'Freelance Developer',
        icon: 'https://razzula.uk/favicon.png',
    },
}
