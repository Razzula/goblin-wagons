import { ReactNode, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Link, NavItem } from '../../../config';
import ThemeButton from '../theme/ThemeButton';
import { Me } from '../../../worker/api';
import { Tooltip, TooltipTrigger } from '../widgets/Tooltip';
import LogoutIcon from '../../../assets/icons/logout.svg?react';

import './SiteHeader.scss';

type HeaderProps = {
    siteName: string;
    siteLogo?: string;
    navItems: NavItem[];
    links: Link[];

    sticky: boolean;
    hideAtTop: boolean;

    me: Me;
    onLogout: () => void;
}

export default function SiteHeader({
    siteName,
    sticky = true,
    hideAtTop = false,

    me,
    onLogout,
}: HeaderProps): ReactNode {

    const [atTop, setAtTop] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setAtTop(window.scrollY < 4);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            id='navbar'
            className={[
                'siteHeader',
                sticky ? 'sticky' : '',
                hideAtTop ? (atTop ? 'phantom isHidden' : 'phantom isVisible') : '',
            ].filter(Boolean).join(' ')}
        >
            <div className='container siteHeaderInner'>
                <div
                    className='siteHeaderLeft'
                >
                    {/* <span
                        className={`needle ${atTop ? 'south' : 'north'}`}
                        aria-label={atTop ? 'Jump to footer' : 'Back to top'}
                        role='button'
                        tabIndex={0}
                    >
                    </span> */}
                    {/* {
                        siteLogo &&
                        <img
                            className='siteLogo'
                            src={siteLogo}
                            alt={`${siteName} Logo`}
                            // rel='preload'
                            fetchPriority='high'
                            loading='eager'
                        />
                    } */}
                    <span
                        className='siteBrand clickable'
                        aria-label={siteName}
                        onClick={() => navigate('/')}
                    >
                        {siteName}
                    </span>
                    {/* <div className='siteSocials'>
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
                    </div> */}
                    {me && me.id &&
                        <>
                            <span className='divider right'>|</span>
                            <Tooltip placement='right'>
                                <TooltipTrigger>
                                    <span className='siteUser'>
                                        Hello, {me.username}!
                                    </span>
                                </TooltipTrigger>
                                {/* <TooltipContent>
                                    <p>Logout</p>
                                </TooltipContent> */}
                            </Tooltip>
                            <span
                                className='iconContainer exit clickable'
                                onClick={onLogout}
                            >
                                <LogoutIcon />
                            </span>
                        </>
                    }
                </div>

                {/* <div className='siteHeaderCentre left'>
                    <nav className='siteNav' aria-label='Primary'>
                        {navItems.map(item => (
                            <a
                                key={item.id} className='siteNavLink' href='#'
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div> */}

                <div className='siteHeaderRight'>
                    <ThemeButton />
                </div>
            </div>
        </header>
    )
}
