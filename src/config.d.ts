export type NavItem = {
    label: string,
    id: string,
}

export type CTA = {
    label: string,
    type: string,
    href: string,
    external?: boolean,
}

export type CardItem = {
    id?: string,
    title: string,
    subtitle?: string;
    logo?: string,
    href?: string,
    external?: boolean,
    summary: string,
    bullets?: string[],
    extra?: string[],
    tags?: { major: string[], minor?: string[], },
    preview?: { type: 'iframe' | 'img' | 'youtube', src: string, },

    period?: string,
}

export type SectionConfig = {
    id: string,
    title: string,
    subtitle?: string;
    type: string,
    classification?: string;
    maxCards?: {
        client: number, server: number,
        isMobile?: number,
    },
    cards?: CardItem[],
    content?: string[],
    cta?: CTA,
}

export type Link = {
    label: string,
    href: string,
    icon?: string,
    external?: boolean,
}

export type SiteConfig = {
    siteName: string,
    siteLogo?: string,
    copyright?: string;
    nav: NavItem[],
    sections: SectionConfig[],
    links: Link[],
    accredit?: {
        credit: string,
        url: string,
        description?: string,
        icon?: string,
    },
}
