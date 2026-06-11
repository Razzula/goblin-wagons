export type NavItem = {
    label: string;
    id: string;
};

type ContentType = (
    | 'app'
    | 'privacy'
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
