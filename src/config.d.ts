export type RichTextPart =
    | string
    | { strong: string }
    | { em: string }
    | { link: { label: string; href: string; external?: boolean } };

export type NavItem = {
    label: string;
    id: string;
};

export type CTAItem = {
    label: string;
    icon?: { src: string; placement: 'pre' | 'inner' };
    type: 'href' | 'button';
    href: string;
    external?: boolean;
};

export type CardItem = {
    id?: string;
    title: string;
    imageTitle?: string;
    subtitle?: string;
    logo?: string;

    content?: RichTextPart[] | RichTextPart[][];
    bullets?: string[];
    extra?: string[];
    tags?: { major: string[]; minor?: string[] };

    colour?: string;
    secondaryImage?: string;

    href?: string;
    external?: boolean;
    ctas?: CTAItem[];
    preview?: { type: 'iframe' | 'img' | 'youtube'; src: string };

    period?: string;
};

export type SectionConfig = {
    id: string;
    title?: string;
    subtitle?: string;
    type: string;
    classification?: string;
    maxCards?: {
        client: number;
        server: number;
        isMobile?: number;
    };
    cards?: CardItem[];
    content?: RichTextPart[] | RichTextPart[][];
    ctas?: CTAItem[];
};

export type Link = {
    label: string;
    href: string;
    icon?: string;
    external?: boolean;
};

export type SiteConfig = {
    siteName: string;
    siteLogo?: string;
    copyright?: Record<string, string>;
    nav: NavItem[];
    sections: SectionConfig[];
    links: Link[];
    accredit?: {
        creditee: string;
        credit: string;
        url: string;
        blurb?: string;
        icon?: string;
    };
};
