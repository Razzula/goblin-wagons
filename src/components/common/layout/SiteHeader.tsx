import { ReactNode, useEffect, useState } from 'react'

import { Link, NavItem } from '../../../config'
import ThemeButton from '../theme/ThemeButton'

import './SiteHeader.scss'
import { SVGIcon } from '../SVGIcon'

type HeaderProps = {
    siteName: string,
    siteLogo?: string,
    navItems: NavItem[],
    links: Link[],

    scrollTo: (e: React.MouseEvent<HTMLElement, MouseEvent>, id: string, offset?: number) => void,

    sticky: boolean,
}

export default function SiteHeader({
    siteName, siteLogo, navItems, links,
    scrollTo,
    sticky = true,
}: HeaderProps): ReactNode {

    const [atTop, setAtTop] = useState(true);

    useEffect(() => {
        const onScroll = () => setAtTop(window.scrollY < 4);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`siteHeader ${sticky ? 'sticky' : ''}`} id='navbar'>
            <div className='container siteHeaderInner'>
                <div
                    className='siteHeaderLeft clickable'
                    onClick={(e) => scrollTo(e, 'hero')}
                >
                    <span
                        className={`needle ${atTop ? 'south' : 'north'}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            scrollTo(e, atTop ? 'footer' : 'hero');
                        }}
                        aria-label={atTop ? 'Jump to footer' : 'Back to top'}
                        role='button'
                        tabIndex={0}
                    >
                        {'>'}
                    </span>
                    {
                        siteLogo &&
                        <img
                            className='siteLogo'
                            src={siteLogo}
                            alt={`${siteName} Logo`}
                            // rel='preload'
                            fetchPriority='high'
                            loading='eager'
                        />
                    }
                    <span className='siteBrand' aria-label={siteName}>{siteName}</span>
                    <div className='siteSocials'>
                        {links.map((link) => (
                            <a
                                key={link.href}
                                className='siteSocialLink'
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noreferrer' : undefined}
                                onClick={() => window.open(link.href, '_blank', 'noopener,noreferrer')}
                            >
                                {link.icon && (
                                    <span className='icon'>
                                        <SVGIcon
                                            className='icon'
                                            src={link.icon}
                                        />
                                    </span>
                                )}
                            </a>
                        ))}
                    </div>
                    <span className='right'>|</span>
                </div>

                <div className='siteHeaderCentre left'>
                    <nav className='siteNav' aria-label='Primary'>
                        {navItems.map(item => (
                            <a
                                key={item.id} className='siteNavLink' href='#'
                                onClick={(e) => scrollTo(e, item.id)}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div className='siteHeaderRight'>
                    <ThemeButton />
                </div>
            </div>
        </header>
    )
}
