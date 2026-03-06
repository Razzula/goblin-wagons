import { SiteConfig } from "../config";

export const siteConfig: SiteConfig = {
    siteName: '"Web Page" Demo',
    siteLogo: 'https://razzula.uk/favicon.png',
    copyright: {
        // 'Content': '...',
        // 'Website': 'Jack Gillespie',
        '': 'Jack Gillespie',
    },

    nav: [
        { label: 'Web Page Demo', id: 'hero' },
        { label: 'Want More?', id: 'razzula.uk' },
    ],

    sections: [
        {
            id: 'hero',
            type: 'hero',
            title: 'Jack Gillespie',
            subtitle: 'Software Developer',
            content: [
                'Software developer with production experience at CERN and a strong academic background, delivering backend systems, data-intensive platforms, and full-stack web applications.',
            ],
            ctas: [{
                label: 'Get in touch',
                type: 'button',
                href: 'razzula.uk',
            }],
        },
        {
            id: 'services',
            title: 'Services',
            type: 'text',
            content: [
                'Available for freelance and collaborative work on a wide range of digital projects — from building new websites or apps to improving, fixing, or extending existing systems. Based in the UK and open to short-term projects, longer engagements, and ongoing support.',
            ],
        },
        {
            id: 'skills',
            type: 'skills',
            title: 'How can I help?',
            content: [
                'See related projects and specific examples of work, below.',
            ],
            ctas: [{
                label: 'Have something in mind? Let’s discuss it.',
                type: 'href',
                href: 'razzula.uk',
            }],
        },
        {
            id: 'experience',
            title: 'Experience',
            type: 'envelopes',
            cards: [
                {
                    id: 'cern',
                    title: 'Conseil Européen pour la Recherche Nucléaire',
                    subtitle: 'Software Developer',
                    logo: 'https://razzula.uk/logos/cern.jpeg',
                    period: 'Jul 2023 – Jul 2024 · Contract extended beyond initial term based on performance.',
                    content: [
                        'Worked in an international, multidisciplinary team delivering CERN’s next-generation web-based PLM platform: the core system underpinning accelerator operations and future engineering projects.',
                    ],
                    extra: [
                        'Led development of a Java (Spring Boot) service synchronising the PLM with CERN’s central identity system; delivered from architecture through to containerised production deployment (Docker, GitLab CI, OpenShift) and operational ownership.',
                        'Maintained and refined high-risk legacy data migration pipeline responsible for decades of engineering data; resolved complex transformation and data-integrity issues during initial production user switchover.',
                        'Improved MSSQL Server and Oracle database performance through query optimisation, indexing strategies, and backend informed by end-to-end profiling.',
                        'Built Aras PLM frontend and backend features (C#, JavaScript), and supporting C# libraries, within a large multidisciplinary team.',
                    ],
                    tags: {
                        major: [],
                        minor: ['Java', 'SQL', 'MSSQL', 'Oracle', 'C#', 'TypeScript', 'Docker', 'OpenShift', 'GitLab CI', 'React'],
                    },
                },
                {
                    title: 'The University of Manchester',
                    subtitle: 'BSc (Hons) Computer Science with Industrial Experience',
                    logo: 'https://razzula.uk/logos/uom.jpeg',
                    period: 'Sep 2021 – Jun 2025',
                    content: [
                        'Achieved First Class Honours (76.6%).',
                    ],
                    bullets: [],
                },
            ],
        },
        {
            id: 'portfolio',
            title: 'Portfolio',
            type: 'cards',
            classification: 'showcase',
            maxCards: { isMobile: 2, client: 4, server: Infinity, },
            cards: [
                {
                    title: 'James Gillespie — Author',
                    logo: 'https://razzula.uk/icons/jgillespie-author.jpg',
                    href: 'https://jgillespie.uk/',
                    external: true,
                    content: [
                        'A polished author website presenting James, his books, and work in schools all in the strongest possible light; with clarity and confidence.',
                    ],
                    bullets: [
                        'Complete, fully managed website delivery — from concept to live site.',
                    ],
                    extra: [
                        'Designed a clear, narrative-led landing page with strong calls to action to promote books and school visits.',
                        'Built a mobile-first, accessible layout with simple navigation and readable typography.',
                        'Configured domain, DNS, hosting, and automated deployment for a fully managed, low-maintenance setup.',

                    ],
                    tags: {
                        major: ['Website', 'Commission'],
                        minor: ['React', 'TypeScript', 'GitHub CI', 'DNS'],
                    },
                    preview: {
                        type: 'iframe',
                        src: 'https://www.razzula.uk/jgillespie.uk/',
                    },
                },
                {
                    title: 'Blood on the Taj Mahal',
                    logo: 'https://razzula.uk/icons/red-minaret.svg',
                    href: 'https://www.razzula.uk/red-minaret/',
                    external: true,
                    content: [
                        'A structured digital companion to assist running custom "Blood on the Clocktower" social deduction games smoothly and confidently.',
                    ],
                    bullets: [
                        'A purpose-built application, designed and developed from scratch; used in real-world games.',
                    ],
                    extra: [
                        'Organised game information into a clear, searchable and guided reference during play.',
                        'Optimised for quick scanning under live conditions.',
                        'Lightweight static build for frictionless hosting and sharing.',
                    ],
                    tags: {
                        major: ['Web App', 'Collaboration'],
                        minor: ['React', 'TypeScript', 'Open Source'],
                    },
                    preview: {
                        type: 'iframe',
                        src: 'https://www.razzula.uk/red-minaret/',
                    },
                },
            ],
        },
        {
            id: 'projects',
            title: 'Some Projects',
            type: 'cards',
            classification: 'minor',
            maxCards: { isMobile: 2, client: 6, server: Infinity, },
            cards: [
                {
                    title: 'A Virtual Turntable',
                    logo: 'https://razzula.uk/icons/vtt.svg',
                    href: 'https://github.com/Razzula/virtual-turntable',
                    external: true,
                    subtitle: 'BSc Third Year Project',
                    content: [
                        'Engineered a full-stack “virtual turntable” system bridging physical media with digital streaming, with machine learning powered image recognition.',
                    ],
                    bullets: [
                        'Awarded First Class (86.4%).',
                    ],
                    extra: [
                        'Trained and benchmarked album classification models achieving 91.18% top-1 accuracy.',
                        'Built production-style Python backend for inference and orchestration, paired with a responsive React frontend.',
                    ],
                    tags: {
                        major: ['Python', 'ML', 'React', 'Spotify'],
                        minor: ['PyTorch', 'Raspberry Pi', 'Web App', 'TypeScript', 'Open Source'],
                    },
                    preview: {
                        type: 'youtube',
                        src: 't4fFDltrNjo',
                    },
                },
                {
                    title: 'Master Bagel',
                    logo: 'https://razzula.uk/icons/master-bagel.png',
                    href: 'https://www.razzula.uk/martyn-llewelyn/',
                    external: true,
                    subtitle: 'Personal Finance App',
                    content: [
                        'A cross-platform personal finance tool focused on tracking, categorising, and planning around real-world banking rules.',
                    ],
                    extra: [
                        'Integrated Open Banking account aggregation (TrueLayer).',
                        'Supported multi-format transaction import and categorisation.',
                        'Modelled UK bank offer eligibility as structured rules with per-user tracking.',
                    ],
                    tags: {
                        major: ['React', 'TypeScript', 'Rust', 'SQLite', 'Open Banking'],
                        minor: ['Tauri', 'Windows', 'Linux', 'Android', 'Kotlin', 'Web App', 'Open Source'],
                    },
                    preview: {
                        type: 'iframe',
                        src: 'https://www.razzula.uk/martyn-llewelyn/',
                    },
                },
                {
                    title: 'Keymeleon',
                    logo: 'https://razzula.uk/icons/keymeleon.svg',
                    href: 'https://github.com/Razzula/Keymeleon',
                    external: true,
                    subtitle: 'Context-aware RGB controller',
                    content: [
                        'Desktop RGB controller that dynamically adapts keyboard lighting using custom templates based on the active application, global screen colour, or per-key screen-region colour sampling.',
                    ],
                    extra: [
                        'Built a C# WPF app with C++ device library.',
                        'Reverse-engineered hardware protocol integration.',
                        'Real-time lighting adaptation based on average colour of screen: either global or application-aware templated selections.',
                    ],
                    tags: {
                        major: ['C#', 'C++', 'WPF'],
                        minor: ['Windows', 'Open Source'],
                    },
                    preview: {
                        type: 'youtube',
                        src: 'pEd2PT18uYQ',
                    },
                },
            ],
            ctas: [{
                label: 'View all open source projects',
                type: 'href',
                href: 'https://github.com/Razzula?tab=repositories',
                // icon: faLinkedin,
                external: true,
            }],
        },
        {
            id: 'razzula.uk',
            type: 'cards',
            title: 'Want more?',
            maxCards: { client: Infinity, server: Infinity, },
            content: [
                <span>Take a look at what's possible with a <strong>Bespoke Website</strong>, designed and built by Jack to your specifications.</span>,
            ],
            cards: [
                {
                    title: 'https://razzula.uk/',
                    href: 'https://razzula.uk/',
                    external: true,
                    tags: {
                        major: ['Website'],
                    },
                    colour: '#0f3b2e',
                    preview: {
                        type: 'iframe',
                        src: 'https://razzula.uk/',
                    },
                },
            ],
        },
        // {
        //     id: 'other',
        //     type: 'cards',
        //     title: 'Other Sites',
        //     maxCards: { isMobile: 2, client: 4, server: Infinity, },
        //     content: [
        //         'Other sites made using this template:',
        //     ],
        //     cards: [
        //         {
        //             title: 'jgillespie.uk',
        //             // imageTitle: 'https://jgillespie.uk/favicon.jpg',
        //             logo: 'https://jgillespie.uk/favicon.jpg',
        //             href: 'https://jgillespie.uk/',
        //             external: true,
        //             content: [
        //                 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        //                 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        //             ],
        //             tags: {
        //                 major: ['Built from this template'],
        //             },
        //             ctas: [
        //                 {
        //                     label: 'Live Site',
        //                     icon: { src: 'https://jgillespie.uk/favicon.jpg', placement: 'inner', },
        //                     type: 'button',
        //                     href: 'https://jgillespie.uk/',
        //                     external: true,
        //                 },
        //                 {
        //                     label: 'Repo',
        //                     icon: { src: 'https://github.com/favicon.ico', placement: 'inner', },
        //                     type: 'button',
        //                     href: 'https://github.com/Razzula/jgillespie.uk',
        //                     external: true,
        //                 },
        //             ],
        //             colour: '#5fd941',
        //             preview: {
        //                 type: 'iframe',
        //                 src: 'https://jgillespie.uk/',
        //             },
        //         },
        //     ],
        // },
    ],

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

    accredit: {
        creditee: 'Razzula',
        credit: 'Built',
        url: 'https://razzula.uk',
        // description: 'Freelance Developer',
        icon: 'https://razzula.uk/favicon.png',
    },
}
