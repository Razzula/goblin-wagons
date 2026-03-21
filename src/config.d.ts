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
    onClick?: () => void;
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

export type SectionConfig = (
    | ContentSectionConfig
    | SubPageSectionConfig
);

type BaseSection = {
    id: string;
};

export type ContentSectionConfig = BaseSection & {
    type: ContentType;
    title?: string;
    subtitle?: string;
    classification?: string;
    maxCards?: {
        client: number;
        server: number;
        isMobile?: number;
    };
    cards?: CardItem[];
    content?: RichTextPart[] | RichTextPart[][];
    ctas?: CTAItem[];
    form?: FormField[];
};

type ContentType = (
    | 'text'
    | 'hero'
    | 'cards'
    | 'envelopes'
    | 'form'
    | 'admin'
    | 'privacy'
    // ----- CLIENT ----------------------
    // -----------------------------------
);

export type SubPageSectionConfig = BaseSection & {
    type: 'page';
    pages: Record<string, PageConfig>;
};

export type Link = {
    label: string;
    href: string;
    icon?: string;
    external?: boolean;
};

export type PageConfig = {
    siteName?: string;
    nav: NavItem[];
    sections: SectionConfig[];
    links?: Link[];
    meta: PageMeta;
};

export type SiteConfig = {
    siteName: string;
    siteLogo?: string;
    pages: Record<string, PageConfig>;
    copyright?: Record<string, string>;
    links: Link[];
    accredit?: {
        creditee: string;
        credit: string;
        url: string;
        blurb?: string;
        icon?: string;
    };
    meta: Required<PageMeta>
};

type CoreMeta = {
    title: string;
    description: string;
};

export type PageMeta = CoreMeta & {
    url?: string;
    site?: string;
    image?: string;
    colour?: string;
    locale?: string;
    robots?: string;
    email?: string;
};
